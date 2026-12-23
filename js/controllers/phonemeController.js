/** Controlador: selecció de fonemes i grups consonàntics. */
import { PHONEMES, CLUSTERS, ALIAS_MAP, REST_SVG } from '../models/phonemeModel.js';
import { state } from '../models/stateModel.js';
import { playPhonemeAudio, getAudioContext } from '../services/audioService.js';
import { animateToPose, updateVisualIndicators } from '../views/mouthView.js';
import { renderCluster, renderPhoneme, renderRest, highlightButton, buildButtons } from '../views/phonemeView.js';

function clearClusterTimers() {
  if (state.clusterTimer) {
    clearTimeout(state.clusterTimer);
    state.clusterTimer = null;
  }
}

export function triggerPhoneme(rawKey, { speak = true } = {}) {
  clearClusterTimers();
  const key = (ALIAS_MAP[rawKey] && !PHONEMES[rawKey] && !CLUSTERS[rawKey]) ? ALIAS_MAP[rawKey] : rawKey;

  if (CLUSTERS[key]) {
    const cluster = CLUSTERS[key];
    const [first, second] = cluster.seq.map(k => PHONEMES[k]);
    if (!first || !second) return;

    state.currentKey = key;
    highlightButton(key);
    const transition = `${first.place} → ${second.place}`;
    renderCluster({
      glyph: cluster.label, displayIPA: cluster.ipa, displayModeTag: 'Grup encadenat',
      displayShortName: transition, kidTipText: cluster.tip, metaPlace: transition,
      metaManner: 'Transició', metaVoice: second.voiced ? 'Sonor' : 'Sord', metaResonance: 'Oral',
    });
    animateToPose(first.svg, 130);
    updateVisualIndicators(first);
    if (speak && state.audioEnabled) playPhonemeAudio(key, false);

    state.clusterTimer = setTimeout(() => {
      animateToPose(second.svg, 170);
      updateVisualIndicators(second);
    }, 160);
    return;
  }

  const meta = PHONEMES[key];
  if (!meta) return;

  state.currentKey = key;
  highlightButton(key);
  renderPhoneme({
    glyph: meta.label, displayIPA: meta.ipa,
    displayModeTag: meta.cat === 'vocal' ? 'Vocal' : meta.cat === 'digraph' ? 'Dígraf' : 'Consonant',
    displayShortName: `${meta.manner} · ${meta.place}`, kidTipText: meta.tip,
    metaPlace: meta.place, metaManner: meta.manner,
    metaVoice: meta.voiced ? 'Sonora' : 'Sorda', metaResonance: meta.nasal ? 'Nasal' : 'Oral',
  }, meta.cat);
  animateToPose(meta.svg, 220);
  updateVisualIndicators(meta);
  if (speak && state.audioEnabled) playPhonemeAudio(key, false);
}

export function showRestPose() {
  clearClusterTimers();
  state.currentKey = null;
  renderRest();
  updateVisualIndicators(null);
  animateToPose(REST_SVG, 300);
}

export function initPhonemeController() {
  buildButtons(key => {
    getAudioContext();
    triggerPhoneme(key, { speak: true });
  });
}
