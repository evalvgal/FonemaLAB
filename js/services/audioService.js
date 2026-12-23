/** Servei: síntesi de veu (Web Speech API) i Web Audio API. */
import { PHONEMES, CLUSTERS } from '../models/phonemeModel.js';
import { state } from '../models/stateModel.js';

let audioCtx = null;
let noiseBufferCache = null;

export function initVoices(onStatus) {
  if (!('speechSynthesis' in window)) {
    onStatus('unsupported');
    return;
  }

  const load = () => {
    const voices = window.speechSynthesis.getVoices();
    const caVoices = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith('ca'));

    // Prioritzem veus naturals / neurals / millorades / online si el navegador les exposa
    const scoreVoice = (v) => {
      const name = (v.name || '').toLowerCase();
      let score = 0;
      if (v.lang.toLowerCase() === 'ca-es') score += 20;
      if (name.includes('natural') || name.includes('neural') || name.includes('online')) score += 40;
      if (name.includes('premium') || name.includes('enhanced') || name.includes('siri')) score += 30;
      if (name.includes('google')) score += 18;
      if (!v.localService) score += 10;
      return score;
    };

    caVoices.sort((a, b) => scoreVoice(b) - scoreVoice(a));
    const ca = caVoices[0] || null;
    state.caVoice = ca;

    if (!ca) onStatus('missing');
    else onStatus(/natural|neural|online|premium|enhanced|google/i.test(ca.name || '') ? 'natural' : 'active');
  };

  load();
  window.speechSynthesis.onvoiceschanged = load;
}

export function getAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  if (audioCtx) getNoiseBuffer(audioCtx);
  return audioCtx;
}

function getNoiseBuffer(ctx) {
  if (noiseBufferCache) return noiseBufferCache;
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * 1.2;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBufferCache = buffer;
  return buffer;
}

function playNaturalVowel(vowelKey, duration = 0.45) {
  const ctx = getAudioContext();
  if (!ctx) return false;
  const now = ctx.currentTime;

  const formants = {
    a: { f1: 720, f2: 1240, f3: 2550, pitch: 196 },
    e: { f1: 520, f2: 1920, f3: 2680, pitch: 208 },
    i: { f1: 310, f2: 2290, f3: 3010, pitch: 220 },
    o: { f1: 480, f2: 920,  f3: 2480, pitch: 188 },
    u: { f1: 340, f2: 820,  f3: 2380, pitch: 182 },
  };
  const cfg = formants[vowelKey] || formants.a;

  // Dos oscil·ladors lleugerament desafinats per donar calidesa humana
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'sawtooth';
  osc2.type = 'triangle';

  osc1.frequency.setValueAtTime(cfg.pitch * 0.96, now);
  osc1.frequency.exponentialRampToValueAtTime(cfg.pitch * 1.06, now + duration * 0.45);
  osc1.frequency.exponentialRampToValueAtTime(cfg.pitch * 0.89, now + duration);

  osc2.frequency.setValueAtTime(cfg.pitch * 0.965, now);
  osc2.frequency.exponentialRampToValueAtTime(cfg.pitch * 1.065, now + duration * 0.45);
  osc2.frequency.exponentialRampToValueAtTime(cfg.pitch * 0.895, now + duration);

  // Vibrato/modulació molt suau d'entonació infantil
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(5.2, now);
  lfoGain.gain.setValueAtTime(3.2, now);
  lfo.connect(lfoGain);
  lfoGain.connect(osc1.frequency);
  lfoGain.connect(osc2.frequency);

  const makeBand = (freq, q, gain) => {
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(freq, now);
    f.Q.setValueAtTime(q, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, now);
    f.connect(g);
    return { input: f, output: g };
  };

  const b1 = makeBand(cfg.f1, 4.2, 0.85);
  const b2 = makeBand(cfg.f2, 5.2, 0.42);
  const b3 = makeBand(cfg.f3, 6.0, 0.14);

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.linearRampToValueAtTime(0.32, now + 0.07);
  master.gain.setValueAtTime(0.26, now + duration - 0.14);
  master.gain.exponentialRampToValueAtTime(0.001, now + duration);

  [osc1, osc2].forEach(o => {
    o.connect(b1.input);
    o.connect(b2.input);
    o.connect(b3.input);
  });

  [b1, b2, b3].forEach(b => b.output.connect(master));
  master.connect(ctx.destination);

  lfo.start(now);
  osc1.start(now);
  osc2.start(now);
  lfo.stop(now + duration + 0.02);
  osc1.stop(now + duration + 0.02);
  osc2.stop(now + duration + 0.02);
  return true;
}

// ---------- Síntesi consonàntica natural ----------
// En comptes de clics de soroll curts i forts (que sonaven a tret de pistola)
// i serrades en brut (que sonaven a instrument), cada consonant es construeix
// com una veu humana: una font sonora (oscil·ladors amb vibrato per als sons
// sonors, soroll suau i filtrat per als sords) passada per formants
// banda-passant (la "resonància de la boca"), amb envolvents lentes i
// nivells continguts (atacs de 40-80 ms, mai de 12 ms).

function makeNoiseSource(ctx, when, dur) {
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);
  src.loop = true;
  src.start(when);
  src.stop(when + dur + 0.05);
  return src;
}

function makeVoicedSource(ctx, when, dur, f0, { start = 1.03, end = 0.97 } = {}) {
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'sawtooth';
  osc2.type = 'triangle';
  osc1.frequency.setValueAtTime(f0 * start, when);
  osc1.frequency.linearRampToValueAtTime(f0 * end, when + dur);
  osc2.frequency.setValueAtTime(f0 * start * 1.004, when);
  osc2.frequency.linearRampToValueAtTime(f0 * end * 1.004, when + dur);
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(5, when);
  lfoGain.gain.setValueAtTime(2.2, when);
  lfo.connect(lfoGain);
  lfoGain.connect(osc1.frequency);
  lfoGain.connect(osc2.frequency);
  const out = ctx.createGain();
  out.gain.value = 1;
  osc1.connect(out);
  osc2.connect(out);
  [osc1, osc2, lfo].forEach(o => { o.start(when); o.stop(when + dur + 0.05); });
  return out;
}

// Banc de formants: filtres banda-passant en paral·lel (la cavitat bucal)
function makeFormantBank(ctx, formants, when) {
  const input = ctx.createGain();
  const output = ctx.createGain();
  formants.forEach(([freq, q, gain]) => {
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(freq, when);
    bp.Q.setValueAtTime(q, when);
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, when);
    input.connect(bp);
    bp.connect(g);
    g.connect(output);
  });
  return { input, output };
}

function applyEnvelope(param, when, { peak, attack, hold, release }) {
  param.setValueAtTime(0.0001, when);
  param.linearRampToValueAtTime(peak, when + attack);
  param.setValueAtTime(peak, when + attack + hold);
  param.linearRampToValueAtTime(0.0001, when + attack + hold + release);
}

// Nasals (m, n, ny): murmurl sonor amb formants nasals, com un "mmm" suau
function playNasalSound(ctx, when, cfg) {
  const bank = makeFormantBank(ctx, cfg.formants, when);
  const env = ctx.createGain();
  applyEnvelope(env.gain, when, { peak: cfg.gain, attack: cfg.dur * 0.18, hold: cfg.dur * 0.5, release: cfg.dur * 0.32 });
  const src = makeVoicedSource(ctx, when, cfg.dur, cfg.f0);
  src.connect(bank.input);
  bank.output.connect(env);
  env.connect(ctx.destination);
}

// Laterals (l, ll): so sonor articulat amb formants de "L"
function playLateralSound(ctx, when, cfg) {
  const bank = makeFormantBank(ctx, cfg.formants, when);
  const env = ctx.createGain();
  applyEnvelope(env.gain, when, { peak: cfg.gain, attack: 0.05, hold: cfg.dur * 0.45, release: 0.16 });
  const src = makeVoicedSource(ctx, when, cfg.dur, cfg.f0);
  src.connect(bank.input);
  bank.output.connect(env);
  env.connect(ctx.destination);
}

// Fricatives (f, s, x, z, j, v): buf d'aire suau, amb atacs lents i cua llarga
function playFricativeSound(ctx, when, cfg) {
  const bank = makeFormantBank(ctx, cfg.formants, when);
  const env = ctx.createGain();
  applyEnvelope(env.gain, when, { peak: cfg.gain, attack: Math.min(0.06, cfg.dur * 0.25), hold: cfg.dur * 0.5, release: cfg.dur * 0.35 });
  const noise = makeNoiseSource(ctx, when, cfg.dur);
  noise.connect(bank.input);
  bank.output.connect(env);
  env.connect(ctx.destination);
  if (cfg.voiced) {
    // Fricativa sonora (z, j, v): hi afegim un hum de fons, com la gola vibrat
    const vBank = makeFormantBank(ctx, cfg.voiced.formants, when);
    const vEnv = ctx.createGain();
    applyEnvelope(vEnv.gain, when, { peak: cfg.voiced.gain, attack: 0.05, hold: cfg.dur * 0.5, release: cfg.dur * 0.35 });
    const vSrc = makeVoicedSource(ctx, when, cfg.dur, cfg.voiced.f0);
    vSrc.connect(vBank.input);
    vBank.output.connect(vEnv);
    vEnv.connect(ctx.destination);
  }
}

// Oclusives (p, t, c, b, d, g): oclusió silenciosa + petita explosió suau
// + aspiració (només sordes). Mai un tret: l'explosió és breu i poc forta.
function playPlosiveSound(ctx, when, cfg) {
  const closure = cfg.closure || 0.08;
  if (cfg.murmur) {
    // Oclusiva sonora (b, d, g): vibració glotal durant el tancament
    const mb = makeFormantBank(ctx, [[300, 4, 1], [900, 6, 0.25]], when);
    const mEnv = ctx.createGain();
    mEnv.gain.setValueAtTime(0.0001, when);
    mEnv.gain.linearRampToValueAtTime(cfg.murmur.gain, when + closure * 0.5);
    mEnv.gain.linearRampToValueAtTime(0.0001, when + closure + 0.01);
    const mSrc = makeVoicedSource(ctx, when, closure, cfg.murmur.f0, { start: 1.02, end: 0.96 });
    mSrc.connect(mb.input);
    mb.output.connect(mEnv);
    mEnv.connect(ctx.destination);
  }
  // Explosió: ràpida però suau i amb decaïment llarg
  const t = when + closure;
  const burstDur = 0.012 + cfg.burstDecay;
  const bb = makeFormantBank(ctx, cfg.burstFormants, t);
  const bEnv = ctx.createGain();
  bEnv.gain.setValueAtTime(0.0001, t);
  bEnv.gain.linearRampToValueAtTime(cfg.burstGain, t + 0.012);
  bEnv.gain.exponentialRampToValueAtTime(0.0001, t + burstDur);
  const noise = makeNoiseSource(ctx, t, burstDur);
  noise.connect(bb.input);
  bb.output.connect(bEnv);
  bEnv.connect(ctx.destination);
  if (cfg.aspiration) {
    // Cua d'aire (aspiració) per a p, t, c: fa que es senti com un buf, no un clic
    const at = t + 0.02;
    const ab = makeFormantBank(ctx, cfg.aspiration.formants, at);
    const aEnv = ctx.createGain();
    aEnv.gain.setValueAtTime(0.0001, at);
    aEnv.gain.linearRampToValueAtTime(cfg.aspiration.gain, at + 0.03);
    aEnv.gain.linearRampToValueAtTime(0.0001, at + 0.03 + cfg.aspiration.dur);
    const an = makeNoiseSource(ctx, at, 0.03 + cfg.aspiration.dur);
    an.connect(ab.input);
    ab.output.connect(aEnv);
    aEnv.connect(ctx.destination);
  }
}

// Africada (tx): petita oclusió i tot seguit una fricativa encadenada
function playAffricateSound(ctx, when, cfg) {
  playPlosiveSound(ctx, when, {
    closure: 0.05,
    burstFormants: cfg.burstFormants,
    burstGain: cfg.burstGain,
    burstDecay: 0.03,
  });
  const fr = cfg.fricative;
  playFricativeSound(ctx, when + 0.06, { ...fr, dur: cfg.dur });
}

// Vibrant simple (r): un sol toc curt i sonor
function playTapSound(ctx, when, cfg) {
  const dur = 0.1;
  const bank = makeFormantBank(ctx, cfg.formants, when);
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, when);
  env.gain.linearRampToValueAtTime(0.22, when + 0.025);
  env.gain.linearRampToValueAtTime(0.0001, when + dur);
  const src = makeVoicedSource(ctx, when, dur, cfg.f0);
  src.connect(bank.input);
  bank.output.connect(env);
  env.connect(ctx.destination);
}

// Vibrant múltiple (rr): tremolor rítmic d'uns 24 Hz, com el motor d'una moto
function playTrillSound(ctx, when, cfg) {
  const dur = cfg.dur;
  const bank = makeFormantBank(ctx, cfg.formants, when);
  const env = ctx.createGain();
  applyEnvelope(env.gain, when, { peak: 0.26, attack: 0.05, hold: dur * 0.55, release: 0.18 });
  const trem = ctx.createGain();
  trem.gain.value = 0.55;
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(24, when);
  lfoGain.gain.setValueAtTime(0.45, when);
  lfo.connect(lfoGain);
  lfoGain.connect(trem.gain);
  const src = makeVoicedSource(ctx, when, dur, cfg.f0);
  src.connect(bank.input);
  bank.output.connect(trem);
  trem.connect(env);
  env.connect(ctx.destination);
  lfo.start(when);
  lfo.stop(when + dur + 0.05);
}

// Configuració acústica de cada consonant (ajustada per sonar natural)
const CONSONANT_SOUNDS = {
  // --- Nasals ---
  m:  { kind: 'nasal',    f0: 150, gain: 0.24, dur: 0.42, formants: [[260, 5, 1], [1000, 8, 0.12], [2400, 10, 0.04]] },
  n:  { kind: 'nasal',    f0: 164, gain: 0.24, dur: 0.42, formants: [[280, 5, 1], [1700, 8, 0.18], [2900, 10, 0.05]] },
  ny: { kind: 'nasal',    f0: 178, gain: 0.24, dur: 0.45, formants: [[300, 5, 1], [2150, 8, 0.25], [3300, 10, 0.07]] },
  // --- Laterals ---
  l:  { kind: 'lateral',  f0: 158, gain: 0.26, dur: 0.36, formants: [[360, 6, 1], [1250, 7, 0.3], [2800, 9, 0.12]] },
  ll: { kind: 'lateral',  f0: 172, gain: 0.26, dur: 0.4,  formants: [[380, 6, 1], [2200, 7, 0.35], [3100, 9, 0.14]] },
  // --- Vibrants ---
  r:  { kind: 'tap',      f0: 160, formants: [[420, 6, 1], [1400, 8, 0.4], [2600, 10, 0.15]] },
  rr: { kind: 'trill',    f0: 155, dur: 0.52, formants: [[400, 6, 1], [1350, 8, 0.4], [2500, 10, 0.14]] },
  // --- Fricatives sordes ---
  f:  { kind: 'fricative', dur: 0.42, gain: 0.17, formants: [[1600, 0.7, 1], [4200, 1.3, 0.35], [7000, 1.5, 0.1]] },
  s:  { kind: 'fricative', dur: 0.44, gain: 0.15, formants: [[6200, 1.8, 1], [4800, 2.2, 0.45], [7600, 2, 0.3]] },
  ss: { kind: 'fricative', dur: 0.5,  gain: 0.15, formants: [[6200, 1.8, 1], [4800, 2.2, 0.45], [7600, 2, 0.3]] },
  x:  { kind: 'fricative', dur: 0.46, gain: 0.17, formants: [[2800, 1.2, 1], [5000, 1.6, 0.3], [1800, 1.5, 0.25]] },
  ix: { kind: 'fricative', dur: 0.46, gain: 0.17, formants: [[2800, 1.2, 1], [5000, 1.6, 0.3], [1800, 1.5, 0.25]] },
  // --- Fricatives sonores (soroll + hum de la gola) ---
  z:  { kind: 'fricative', dur: 0.44, gain: 0.12, formants: [[6000, 1.8, 1], [4500, 2.2, 0.4]],
        voiced: { f0: 150, gain: 0.13, formants: [[320, 5, 1], [5500, 2, 0.5]] } },
  j:  { kind: 'fricative', dur: 0.46, gain: 0.12, formants: [[2600, 1.2, 1], [4500, 1.6, 0.25]],
        voiced: { f0: 150, gain: 0.14, formants: [[340, 5, 1], [2400, 1.6, 0.6]] } },
  v:  { kind: 'fricative', dur: 0.4, gain: 0.08, formants: [[1200, 1, 1], [2400, 1.5, 0.3]],
        voiced: { f0: 140, gain: 0.18, formants: [[350, 5, 1], [1100, 7, 0.25]] } },
  // --- Oclusives sordes (oclusió + explosió suau + aspiració) ---
  p:  { kind: 'plosive', closure: 0.09, burstFormants: [[800, 0.9, 1], [1500, 1.5, 0.3]], burstGain: 0.09, burstDecay: 0.075,
        aspiration: { gain: 0.045, dur: 0.07, formants: [[1000, 0.7, 1], [2200, 1.2, 0.4]] } },
  t:  { kind: 'plosive', closure: 0.08, burstFormants: [[3600, 1.3, 1], [2200, 1.5, 0.4]], burstGain: 0.09, burstDecay: 0.065,
        aspiration: { gain: 0.045, dur: 0.06, formants: [[1800, 0.8, 1], [3200, 1.2, 0.4]] } },
  c:  { kind: 'plosive', closure: 0.1, burstFormants: [[1900, 1.1, 1], [2800, 1.5, 0.35]], burstGain: 0.1, burstDecay: 0.085,
        aspiration: { gain: 0.05, dur: 0.08, formants: [[1500, 0.8, 1], [2400, 1.2, 0.4]] } },
  qu: { kind: 'plosive', closure: 0.1, burstFormants: [[1900, 1.1, 1], [2800, 1.5, 0.35]], burstGain: 0.1, burstDecay: 0.085,
        aspiration: { gain: 0.05, dur: 0.08, formants: [[1500, 0.8, 1], [2400, 1.2, 0.4]] } },
  // --- Oclusives sonores (murmur durant l'oclusió + explosió molt suau) ---
  b:  { kind: 'plosive', closure: 0.08, murmur: { f0: 118, gain: 0.11 }, burstFormants: [[700, 1, 1], [1300, 1.5, 0.3]], burstGain: 0.055, burstDecay: 0.055 },
  d:  { kind: 'plosive', closure: 0.08, murmur: { f0: 128, gain: 0.11 }, burstFormants: [[2800, 1.3, 1], [1800, 1.5, 0.35]], burstGain: 0.06, burstDecay: 0.05 },
  g:  { kind: 'plosive', closure: 0.09, murmur: { f0: 112, gain: 0.11 }, burstFormants: [[1600, 1.1, 1], [2200, 1.5, 0.3]], burstGain: 0.06, burstDecay: 0.07 },
  gu: { kind: 'plosive', closure: 0.09, murmur: { f0: 112, gain: 0.11 }, burstFormants: [[1600, 1.1, 1], [2200, 1.5, 0.3]], burstGain: 0.06, burstDecay: 0.07 },
  // --- Africada ---
  tx: { kind: 'affricate',
        burstFormants: [[2400, 1.3, 1], [3200, 1.6, 0.4]], burstGain: 0.08,
        fricative: { gain: 0.15, formants: [[2700, 1.3, 1], [4800, 1.7, 0.3], [1700, 1.6, 0.3]] }, dur: 0.36 },
};

function playPureConsonant(key, offset = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + offset;
  const cfg = CONSONANT_SOUNDS[key];

  if (!cfg) {
    // Sovinenc per a claus desconegudes: fricativa suau, no un clic
    playFricativeSound(ctx, now, { dur: 0.25, gain: 0.12, formants: [[2400, 1.2, 1], [4200, 1.6, 0.3]] });
    return;
  }

  switch (cfg.kind) {
    case 'nasal':     playNasalSound(ctx, now, cfg); break;
    case 'lateral':   playLateralSound(ctx, now, cfg); break;
    case 'fricative': playFricativeSound(ctx, now, cfg); break;
    case 'plosive':   playPlosiveSound(ctx, now, cfg); break;
    case 'affricate': playAffricateSound(ctx, now, cfg); break;
    case 'tap':       playTapSound(ctx, now, cfg); break;
    case 'trill':     playTrillSound(ctx, now, cfg); break;
  }
}

function speakCatalanWord(word) {
  if (!state.audioEnabled || !('speechSynthesis' in window) || !word) return;
  try {
    window.speechSynthesis.cancel();
    const normalized = word.trim();
    const lower = normalized.toLowerCase();

    // Si el navegador no té veu catalana (ca/ca-ES), evitem que una veu en castellà
    // llegeixi "xocolata" amb una /x/ velar o distorsionada que pugui semblar "jugar".
    const hasCatalanVoice = !!state.caVoice;
    const spokenText = (!hasCatalanVoice && lower === 'xocolata')
      ? 'xo-co-la-ta'
      : normalized;

    const utter = new SpeechSynthesisUtterance(spokenText);
    utter.lang = hasCatalanVoice ? state.caVoice.lang : 'ca-ES';
    if (state.caVoice) utter.voice = state.caVoice;
    utter.rate = lower === 'xocolata' ? 0.86 : 0.92;
    utter.pitch = 1.04;
    window.speechSynthesis.speak(utter);
  } catch (_) {}
}

export function playPhonemeAudio(textOrKey, isWord = false) {
  if (!state.audioEnabled) return;

  if (isWord) {
    speakCatalanWord(textOrKey);
    return;
  }

  // En Mode 1 o so a so: comprovem si és un grup consonàntic (pl, bl, pr, br, tr, dr, cl, gl)
  if (!isWord && CLUSTERS[textOrKey]) {
    const ctx = getAudioContext();
    const t = ctx ? ctx.currentTime : 0;
    const [c1, c2] = CLUSTERS[textOrKey].seq;
    playPureConsonant(c1, 0);
    // La segona consonant entra just després de l'explosió suau de la primera
    // (~90 ms d'oclusió), amb una mica de solapament per sonar fluid i natural
    playPureConsonant(c2, 0.11);
    return;
  }

  const pureConsonants = [
    'm','n','ny','p','b','t','d','l','s','f','c','g','r','v','z','x','j',
    'll','rr','ss','tx','ix','qu','gu'
  ];
  if (!isWord && pureConsonants.includes(textOrKey)) {
    playPureConsonant(textOrKey, 0);
    return;
  }

  // Per a vocals aïllades, si no hi ha veu natural/neural instalada, usem el formàntic suau
  const hasNaturalCaVoice = !!(state.caVoice && /natural|neural|online|premium|enhanced|google/i.test(state.caVoice.name || ''));
  if (!isWord && PHONEMES[textOrKey]?.cat === 'vocal' && !hasNaturalCaVoice) {
    playNaturalVowel(textOrKey, 0.48);
    return;
  }

  if (!('speechSynthesis' in window)) return;
  try {
    const meta = PHONEMES[textOrKey];
    const utter = new SpeechSynthesisUtterance(meta ? meta.speech : textOrKey);
    utter.lang = 'ca-ES';
    if (state.caVoice) utter.voice = state.caVoice;
    utter.rate = 0.95;
    utter.pitch = 1.05;
    window.speechSynthesis.speak(utter);
  } catch (_) {}
}
