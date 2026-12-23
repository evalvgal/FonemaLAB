/** Model: estat compartit de l'aplicació. */
export const state = {
  mode: 1,            // 1 = So/Combinació, 2 = Paraules completes
  audioEnabled: true,
  currentKey: null,
  clusterTimer: null,
  keyBuffer: '',      // memòria per a combinacions de 2 tecles
  bufferTimer: null,
  wordTokens: [],
  wordIndex: -1,
  wordTimer: null,
  wordSpeed: 950,
  isPlayingWord: false,
  caVoice: null,
};
