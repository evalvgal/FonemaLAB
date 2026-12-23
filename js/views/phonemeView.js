/** Vista: fitxa del so actiu i botons de fonemes. */
import { els } from './dom.js';
import { PHONEMES, CLUSTERS } from '../models/phonemeModel.js';

const FIELDS = ['displayIPA', 'displayModeTag', 'displayShortName', 'kidTipText',
  'metaPlace', 'metaManner', 'metaVoice', 'metaResonance'];

function fill(data) {
  els.displayGlyph.textContent = data.glyph;
  FIELDS.forEach(id => { els[id].textContent = data[id]; });
}

export function renderCluster(data) {
  fill(data);
  els.displayGlyph.className = 'min-w-[4.25rem] h-[4.25rem] px-3 rounded-2xl bg-sky-50 border-2 border-skySoft flex items-center justify-center font-display font-black text-3xl sm:text-4xl text-skySoft shadow-inner transition-all';
}

export function renderPhoneme(data, category) {
  fill(data);
  const palette = category === 'vocal'
    ? 'bg-orange-50 border-coral text-coral'
    : category === 'digraph'
      ? 'bg-purple-50 border-berry text-berry'
      : 'bg-teal-50 border-tealSoft text-tealSoft';
  els.displayGlyph.className = `min-w-[4.25rem] h-[4.25rem] px-3 rounded-2xl ${palette} border-2 flex items-center justify-center font-display font-black text-3xl sm:text-4xl shadow-inner transition-all`;
}

export function renderRest() {
  fill({
    glyph: '—', displayIPA: '[ repòs ]', displayModeTag: 'Boca relaxada',
    displayShortName: 'Prem una tecla o tria un so',
    kidTipText: 'Prem una lletra al teclat o toca un botó de sota per veure com es mou la llengua!',
    metaPlace: '—', metaManner: '—', metaVoice: '—', metaResonance: '—',
  });
  els.displayGlyph.className = 'min-w-[4.25rem] h-[4.25rem] px-3 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 border-2 border-slate-200 flex items-center justify-center font-display font-black text-3xl sm:text-4xl text-slate-400 shadow-inner transition-all';
}

export function highlightButton(key) {
  document.querySelectorAll('[data-phoneme-btn]').forEach(btn => {
    btn.classList.toggle('key-active', btn.dataset.phonemeBtn === key);
  });
  setTimeout(() => {
    document.querySelectorAll('[data-phoneme-btn]').forEach(btn => btn.classList.remove('key-active'));
  }, 240);
}

export function makePhonemeButton(key, label, styleClasses, onSelect) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.dataset.phonemeBtn = key;
  btn.className = `tactile-btn py-2.5 px-2 rounded-2xl font-display font-black text-sm sm:text-base border shadow-btn ${styleClasses}`;
  btn.textContent = label;
  btn.addEventListener('click', () => {
    onSelect(key);
  });
  return btn;
}

export function buildButtons(onSelect) {
  Object.entries(PHONEMES).forEach(([key, meta]) => {
    if (meta.cat === 'vocal') {
      els.gridVocals.appendChild(makePhonemeButton(key, meta.label, 'bg-orange-50 hover:bg-orange-100 text-coral border-orange-200', onSelect));
    } else if (meta.cat === 'consonant') {
      els.gridConsonants.appendChild(makePhonemeButton(key, meta.label, 'bg-teal-50 hover:bg-teal-100 text-tealSoft border-teal-200', onSelect));
    } else if (meta.cat === 'digraph') {
      els.gridDigraphs.appendChild(makePhonemeButton(key, meta.label, 'bg-purple-50 hover:bg-purple-100 text-berry border-purple-200', onSelect));
    }
  });

  Object.entries(CLUSTERS).forEach(([key, cluster]) => {
    els.gridClusters.appendChild(makePhonemeButton(key, cluster.label, 'bg-sky-50 hover:bg-sky-100 text-skySoft border-sky-200', onSelect));
  });
}
