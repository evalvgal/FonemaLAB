/** Controlador: teclat global. */
import { PHONEMES, CLUSTERS, ALIAS_MAP, DIGRAPH_LIST } from '../models/phonemeModel.js';
import { state } from '../models/stateModel.js';
import { playPhonemeAudio, getAudioContext } from '../services/audioService.js';
import { els } from '../views/dom.js';
import { showBuffer, hideBuffer } from '../views/uiView.js';
import { triggerPhoneme } from './phonemeController.js';
import { prepareWord, stepNext } from './wordController.js';

export function handleGlobalKeydown(e) {
  // No interceptar mentre el docent escriu dins del camp de text de Mode 2
  if (document.activeElement === els.wordInput) {
    if (e.key === 'Enter') {
      e.preventDefault();
      prepareWord(els.wordInput.value);
      els.wordInput.blur();
    }
    return;
  }

  // Desbloquejar i escalfar Web Audio API a l'instant en el gest de tecla
  if (state.audioEnabled) {
    getAudioContext();
  }

  // En Mode 2, la barra espaiadora avança pas a pas
  if (state.mode === 2 && e.code === 'Space') {
    e.preventDefault();
    stepNext();
    return;
  }

  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const ch = (e.key || '').toLowerCase();
  if (!/^[a-zàèéíïòóúüç]$/.test(ch)) return;

  if (state.bufferTimer) {
    clearTimeout(state.bufferTimer);
    state.bufferTimer = null;
  }

  const candidate = state.keyBuffer + ch;
  if (state.keyBuffer && (PHONEMES[candidate] || CLUSTERS[candidate])) {
    // Combinació de 2 tecles detectada!
    state.keyBuffer = '';
    hideBuffer();
    if (state.audioEnabled) playPhonemeAudio(candidate, false);
    triggerPhoneme(candidate, { speak: false });
    return;
  }

  // Guardem la primera tecla al buffer i mostrem feedback instantani
  state.keyBuffer = ch;
  const hasComboStart = DIGRAPH_LIST.some(d => d.startsWith(ch)) || Object.keys(CLUSTERS).some(c => c.startsWith(ch));

  if (state.audioEnabled) {
    const mapped = ALIAS_MAP[ch] || ch;
    if (PHONEMES[mapped]) playPhonemeAudio(mapped, false);
  }

  if (hasComboStart) {
    showBuffer(ch);
    triggerPhoneme(ch, { speak: false });
    state.bufferTimer = setTimeout(() => {
      state.keyBuffer = '';
      hideBuffer();
    }, 500);
  } else {
    state.keyBuffer = '';
    hideBuffer();
    triggerPhoneme(ch, { speak: false });
  }
}
