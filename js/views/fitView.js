/** Vista: escala tota l'aplicació perquè hi càpiga sense barres de desplaçament. */
const app = document.getElementById('app');
let scale = 1;

function apply(value) {
  scale = value;
  app.style.width = `${window.innerWidth / value}px`;
  app.style.minHeight = '0';
  app.style.transform = `scale(${value})`;
}

function fits() {
  return app.scrollHeight * scale <= window.innerHeight + 0.5
    && app.scrollWidth * scale <= window.innerWidth + 0.5;
}

/** Busca l'escala més gran que hi cap. */
export function fitToScreen() {
  // Amplada mínima de disseny: dues columnes en horitzontal, una en pantalles estretes
  const designWidth = window.innerWidth >= 1024 ? 1180 : 600;
  let low = 0.1;
  let high = window.innerWidth / designWidth;
  apply(high);
  if (!fits()) {
    for (let i = 0; i < 12; i++) {
      const middle = (low + high) / 2;
      apply(middle);
      if (fits()) low = middle;
      else high = middle;
    }
    apply(low);
  }
  app.style.minHeight = `${window.innerHeight / scale}px`;
}

/** Només reajusta si el contingut ha crescut (evita salts a cada so). */
function refitIfOverflowing() {
  if (app.scrollHeight * scale > window.innerHeight + 1) fitToScreen();
}

export function initFit() {
  fitToScreen();
  window.addEventListener('resize', fitToScreen);
  window.addEventListener('load', fitToScreen);
  document.fonts?.ready.then(fitToScreen);
  const observer = new ResizeObserver(refitIfOverflowing);
  [app, ...app.children].forEach(element => observer.observe(element));
}
