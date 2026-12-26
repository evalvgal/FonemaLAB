/** Punt d'entrada: inicialitza i connecta els controladors. */
import { REST_SVG } from './models/phonemeModel.js';
import { state } from './models/stateModel.js';
import { initVoices, getAudioContext, playPhonemeAudio } from './services/audioService.js';
import { APP_VERSION, APP_AUTHOR } from './config/versio.js';
import { renderAppInfo, renderResolution } from './views/footerView.js';
import { initFit, fitToScreen } from './views/fitView.js';
import { els } from './views/dom.js';
import { applySvgPose, updateVisualIndicators } from './views/mouthView.js';
import { init3D } from './views/mouth3D.js';
import { renderMode, renderAudioState, renderVoiceStatus } from './views/uiView.js';
import { initPhonemeController, showRestPose } from './controllers/phonemeController.js';
import { initWordController, stopWordPlayback, playFullWordSequence } from './controllers/wordController.js';
import { handleGlobalKeydown } from './controllers/keyboardController.js';

function switchMode(mode) {
  state.mode = mode;
  renderMode(mode);
  fitToScreen();
}

function toggleAudio() {
  state.audioEnabled = !state.audioEnabled;
  renderAudioState(state.audioEnabled);
  if (state.audioEnabled) getAudioContext();
}

function toggleView() {
  const to3D = document.getElementById('view3dSide').classList.contains('hidden');
  ['headSvg', 'frontSvg'].forEach(id => document.getElementById(id).classList.toggle('hidden', to3D));
  ['view3dSide', 'view3dFront'].forEach(id => document.getElementById(id).classList.toggle('hidden', !to3D));
  document.getElementById('viewToggleBtn').textContent = to3D ? 'Vista 2D' : 'Vista 3D';
  fitToScreen();
}

function repeatSound() {
  if (!state.currentKey) return;
  getAudioContext();
  if (state.mode === 2 && state.wordTokens.length) playFullWordSequence();
  else playPhonemeAudio(state.currentKey, false);
}

// Els mòduls s'executen quan el DOM ja està analitzat
initVoices(renderVoiceStatus);
getAudioContext();
init3D();
initPhonemeController();
applySvgPose(REST_SVG);
updateVisualIndicators(null);
initWordController();

els.tabMode1.addEventListener('click', () => switchMode(1));
els.tabMode2.addEventListener('click', () => switchMode(2));
els.audioToggleBtn.addEventListener('click', toggleAudio);
els.audioToggleMobile.addEventListener('click', toggleAudio);
els.restBtn.addEventListener('click', () => { stopWordPlayback(); showRestPose(); });
document.getElementById('viewToggleBtn').addEventListener('click', toggleView);
els.repeatSoundBtn.addEventListener('click', repeatSound);
document.addEventListener('keydown', handleGlobalKeydown);

renderAppInfo(APP_VERSION, APP_AUTHOR);
renderResolution();
window.addEventListener('resize', renderResolution);
initFit();
