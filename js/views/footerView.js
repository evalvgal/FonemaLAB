/** Vista: peu de pàgina (versió i resolució detectada). */
export function renderAppInfo(version, author) {
  document.getElementById('appInfo').textContent = `${version} · ${author}`;
}

export function renderResolution() {
  const ratio = window.devicePixelRatio || 1;
  const width = Math.round(window.screen.width * ratio);
  const height = Math.round(window.screen.height * ratio);
  document.getElementById('screenResolution').textContent = `Resolució: ${width} × ${height} px`;
}
