/** Vista: Mode 2 (paraules). */
import { els } from './dom.js';

export function renderWordStrip(tokens, activeIndex, onSelect) {
  els.phonemeStrip.innerHTML = '';
  tokens.forEach((tok, idx) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    const isActive = idx === activeIndex;
    chip.className = `px-3.5 py-2 rounded-2xl font-display font-black text-lg border-2 transition-all ${
      isActive
        ? 'bg-coral text-white border-coral scale-105 shadow-md'
        : 'bg-white text-ink border-slate-200 hover:border-tealSoft'
    }`;
    chip.textContent = tok.text;
    chip.addEventListener('click', () => {
      onSelect(idx);
    });
    els.phonemeStrip.appendChild(chip);
  });
  const total = tokens.length;
  const current = total > 0 && activeIndex >= 0 ? activeIndex + 1 : 0;
  els.wordStepCounter.textContent = `So ${current} / ${total}`;
}

export function renderExamples(words, onSelect) {
  words.forEach(word => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'px-2.5 py-1 rounded-xl text-xs font-extrabold bg-orange-50 hover:bg-orange-100 text-coral border border-orange-200 transition-colors';
    b.textContent = word;
    b.addEventListener('click', () => onSelect(word));
    els.exampleWords.appendChild(b);
  });
}

export function highlightSpeed(btn) {
  document.querySelectorAll('.speed-btn').forEach(b => {
    const active = b === btn;
    b.className = active
              ? 'speed-btn px-3 py-1 rounded-xl text-xs font-extrabold bg-tealSoft text-white border border-tealSoft'
              : 'speed-btn px-3 py-1 rounded-xl text-xs font-extrabold bg-white text-slate-500 border border-slate-200';
  });
}
