/** Vista: pestanyes, àudio, estat de la veu i avís de tecles. */
import { els } from './dom.js';

export function renderMode(modeNum) {
  const isM1 = modeNum === 1;
  els.panelMode1.classList.toggle('hidden', !isM1);
  els.panelMode1.classList.toggle('flex', isM1);
  els.panelMode2.classList.toggle('hidden', isM1);
  els.panelMode2.classList.toggle('flex', !isM1);

  els.tabMode1.setAttribute('aria-selected', String(isM1));
  els.tabMode2.setAttribute('aria-selected', String(!isM1));
  els.tabMode1.className = isM1
    ? 'flex-1 xl:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all bg-white text-tealSoft shadow-sm flex items-center justify-center gap-2'
    : 'flex-1 xl:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all text-slate-500 hover:text-ink flex items-center justify-center gap-2';
  els.tabMode2.className = !isM1
    ? 'flex-1 xl:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all bg-white text-tealSoft shadow-sm flex items-center justify-center gap-2'
    : 'flex-1 xl:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all text-slate-500 hover:text-ink flex items-center justify-center gap-2';
}

export function renderAudioState(enabled) {
  const icon = enabled ? '🔊' : '🔇';
  els.audioIcon.textContent = icon;
  els.audioLabel.textContent = enabled ? 'So activat' : 'So desactivat';
  document.querySelectorAll('.audio-icon').forEach(el => { el.textContent = icon; });
}

const VOICE_STATUS = {
  natural: ['bg-teal-50 text-tealSoft border-teal-200', 'bg-tealSoft', 'Veu natural ca-ES'],
  active: ['bg-teal-50 text-tealSoft border-teal-200', 'bg-tealSoft', 'Veu catalana activa'],
  missing: ['bg-amber-50 text-amber-700 border-amber-200', 'bg-amber-400', 'Veu sintètica (ca-ES no detectada)'],
  unsupported: ['bg-rose-50 text-rose-700 border-rose-200', 'bg-rose-400', 'Sense síntesi de veu'],
};

export function renderVoiceStatus(status) {
  const [badge, dot, text] = VOICE_STATUS[status];
  els.voiceBadge.className = `px-3 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 ${badge}`;
  els.voiceBadge.innerHTML = `<span class="w-2 h-2 rounded-full ${dot}"></span><span>${text}</span>`;
}

export function showBuffer(char) {
  els.bufferText.textContent = char.toUpperCase();
  els.bufferToast.classList.remove('hidden');
}

export function hideBuffer() {
  els.bufferToast.classList.add('hidden');
}
