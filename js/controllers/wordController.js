/** Controlador: Mode 2 (paraules completes). */
import { PHONEMES, CLUSTERS, EXAMPLE_WORDS } from '../models/phonemeModel.js';
import { state } from '../models/stateModel.js';
import { tokenizeCatalanWord } from '../models/tokenizerModel.js';
import { playPhonemeAudio, getAudioContext } from '../services/audioService.js';
import { els } from '../views/dom.js';
import { renderWordStrip, renderExamples, highlightSpeed } from '../views/wordView.js';
import { triggerPhoneme } from './phonemeController.js';

function refreshStrip() {
  renderWordStrip(state.wordTokens, state.wordIndex, idx => {
    stopWordPlayback();
    stepToWordIndex(idx, true);
  });
}

export function prepareWord(raw) {
  stopWordPlayback();
  const tokens = tokenizeCatalanWord(raw);
  state.wordTokens = tokens;
  state.wordIndex = -1;
  refreshStrip();
  els.wordTipText.innerHTML = tokens.length
    ? 'Prem <strong>Reproduir tot</strong> o la tecla <strong>Espai</strong> per avançar pas a pas.'
    : 'Escriu una paraula en català per començar.';
}

function stepToWordIndex(idx, playSound = true) {
  if (!state.wordTokens.length) return;
  state.wordIndex = Math.max(0, Math.min(idx, state.wordTokens.length - 1));
  const tok = state.wordTokens[state.wordIndex];
  refreshStrip();
  triggerPhoneme(tok.key, { speak: false });
  if (playSound && state.audioEnabled) {
    playPhonemeAudio(tok.key, false);
  }
  const info = PHONEMES[tok.key] || CLUSTERS[tok.key];
  if (info) {
    els.wordTipText.textContent = `${tok.text}: ${info.tip}`;
  }
}

export function stopWordPlayback() {
  state.isPlayingWord = false;
  if (state.wordTimer) {
    clearTimeout(state.wordTimer);
    state.wordTimer = null;
  }
}

export function playFullWordSequence() {
  if (!state.wordTokens.length) return;
  stopWordPlayback();
  state.isPlayingWord = true;

  const fullWord = (els.wordInput.value || state.wordTokens.map(t => t.text).join('')).trim();
  if (state.audioEnabled && fullWord) {
    playPhonemeAudio(fullWord, true);
  }

  let i = 0;
  const runStep = () => {
    if (!state.isPlayingWord) return;
    if (i >= state.wordTokens.length) {
      stopWordPlayback();
      return;
    }
    stepToWordIndex(i, false);
    i += 1;
    state.wordTimer = setTimeout(runStep, state.wordSpeed);
  };
  runStep();
}

export function stepNext() {
  stopWordPlayback();
  const next = state.wordIndex < 0 ? 0 : (state.wordIndex + 1) % Math.max(1, state.wordTokens.length);
  stepToWordIndex(next, true);
}

export function initWordController() {
  renderExamples(EXAMPLE_WORDS, word => {
    els.wordInput.value = word;
    prepareWord(word);
    playFullWordSequence();
  });
  prepareWord(els.wordInput.value);

  const prepare = () => prepareWord(els.wordInput.value);
  els.tokenizeBtn.addEventListener('click', prepare);
  els.resetWordBtn.addEventListener('click', prepare);
  els.playWordBtn.addEventListener('click', () => { getAudioContext(); playFullWordSequence(); });
  els.nextStepBtn.addEventListener('click', () => { getAudioContext(); stepNext(); });

  document.querySelectorAll('.speed-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.wordSpeed = Number(btn.dataset.speed) || 950;
      highlightSpeed(btn);
    });
  });
}
