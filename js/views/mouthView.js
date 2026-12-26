/** Vista: animació de la boca (perfil i frontal) i indicadors. */
import { els } from './dom.js';
import { render3D, setAir } from './mouth3D.js';
import { REST_SVG } from '../models/phonemeModel.js';

const anim = { rafId: null, pose: { ...REST_SVG } };

function buildTonguePath(pts) {
  return `M${pts[0]},${pts[1]} ` +
         `C${pts[2]},${pts[3]} ${pts[4]},${pts[5]} ${pts[6]},${pts[7]} ` +
         `C${pts[8]},${pts[9]} ${pts[10]},${pts[11]} ${pts[12]},${pts[13]} ` +
         `C${pts[14]},${pts[15]} ${pts[16]},${pts[17]} ${pts[18]},${pts[19]} ` +
         `C${pts[20]},${pts[21]} ${pts[22]},${pts[23]} ${pts[24]},${pts[25]} Z`;
}

export function applySvgPose(pose) {
  render3D(pose);
  // 1. Llengua (perfil)
  els.tonguePath.setAttribute('d', buildTonguePath(pose.tongue));

  // 2. Mandíbula / dents inferiors (perfil)
  els.lowerJawGroup.setAttribute('transform', `translate(0, ${pose.jawY.toFixed(1)})`);

  // 3. Llavis (perfil)
  const round = pose.lipRound;
  els.upperLip.setAttribute('transform', `translate(${-round.toFixed(1)}, ${pose.lipUpperY.toFixed(1)})`);
  els.lowerLip.setAttribute('transform', `translate(${-round.toFixed(1)}, ${pose.lipLowerY.toFixed(1)})`);

  // 4. Paladar tou / úvula (baixa quan velumDown -> 1)
  const vd = pose.velumDown;
  els.velumPath.setAttribute('transform', `rotate(${(vd * 20).toFixed(1)}, 192, 185)`);

  // 5. Coloració cavitat nasal
  els.nasalPath.setAttribute('fill', vd > 0.4 ? 'url(#nasalGrad)' : '#F3C5A8');
  els.nasalPath.setAttribute('opacity', (0.65 + vd * 0.3).toFixed(2));

  // 6. VISTA FRONTAL DELS LLAVIS (sincronitzada amb la pose de perfil)
  const cx = 110;
  const cy = 162;
  // Com més arrodoniment (lipRound > 0), més estreta i rodona és la boca (O, U); si és negatiu (I, E, S), s'estira més!
  const halfW = Math.max(13, Math.min(48, 34 - round * 2.5));
  // Obertura vertical ampliada per diferenciar clarament A, E, O, I, U
  const openH = Math.max(0.5, pose.jawY * 2.25 + (pose.lipLowerY - pose.lipUpperY) * 0.7);
  const topY = cy - openH * 0.38;
  const botY = cy + openH * 0.76;

  const innerPath = `M${(cx - halfW).toFixed(1)},${cy} ` +
                    `Q${cx},${topY.toFixed(1)} ${(cx + halfW).toFixed(1)},${cy} ` +
                    `Q${cx},${botY.toFixed(1)} ${(cx - halfW).toFixed(1)},${cy} Z`;

  els.frontMouthInner.setAttribute('d', innerPath);
  els.frontMouthClipPath.setAttribute('d', innerPath);

  const lipTopOuter = topY - 7 - (round > 4 ? 2.5 : 0);
  const lipBotOuter = botY + 9 + (round > 4 ? 2.5 : 0);

  els.frontUpperLip.setAttribute(
    'd',
    `M${(cx - halfW - 5).toFixed(1)},${cy} ` +
    `Q${(cx - halfW * 0.4).toFixed(1)},${lipTopOuter.toFixed(1)} ${cx},${(lipTopOuter + 3).toFixed(1)} ` +
    `Q${(cx + halfW * 0.4).toFixed(1)},${lipTopOuter.toFixed(1)} ${(cx + halfW + 5).toFixed(1)},${cy} ` +
    `Q${cx},${topY.toFixed(1)} ${(cx - halfW - 5).toFixed(1)},${cy} Z`
  );
  els.frontLowerLip.setAttribute(
    'd',
    `M${(cx - halfW - 5).toFixed(1)},${cy} ` +
    `Q${cx},${botY.toFixed(1)} ${(cx + halfW + 5).toFixed(1)},${cy} ` +
    `Q${cx},${lipBotOuter.toFixed(1)} ${(cx - halfW - 5).toFixed(1)},${cy} Z`
  );

  // Llengua i dents inferiors frontals adaptades a la nova obertura
  els.frontTongue.setAttribute('cy', (cy + openH * 0.5).toFixed(1));
  els.frontLowerTeeth.setAttribute('y', (cy + openH * 0.4 + 4).toFixed(1));
}

export function animateToPose(targetPose, duration = 260) {
  if (anim.rafId) cancelAnimationFrame(anim.rafId);

  const startPose = {
    ...anim.pose,
    tongue: [...anim.pose.tongue],
  };
  const startTime = performance.now();

  function step(now) {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / duration, 1);
    // Easing suau cubic-out
    const e = 1 - Math.pow(1 - t, 3);

    const nextPose = {
      tongue: startPose.tongue.map((v, i) => v + (targetPose.tongue[i] - v) * e),
      jawY: startPose.jawY + (targetPose.jawY - startPose.jawY) * e,
      lipUpperY: startPose.lipUpperY + (targetPose.lipUpperY - startPose.lipUpperY) * e,
      lipLowerY: startPose.lipLowerY + (targetPose.lipLowerY - startPose.lipLowerY) * e,
      lipRound: startPose.lipRound + (targetPose.lipRound - startPose.lipRound) * e,
      velumDown: startPose.velumDown + (targetPose.velumDown - startPose.velumDown) * e,
    };

    anim.pose = nextPose;
    applySvgPose(nextPose);

    if (t < 1) {
      anim.rafId = requestAnimationFrame(step);
    } else {
      anim.rafId = null;
    }
  }

  anim.rafId = requestAnimationFrame(step);
}

export function updateVisualIndicators(meta) {
  setAir(meta);
  if (!meta) {
    els.oralAirGroup.setAttribute('opacity', '0');
    els.nasalAirGroup.setAttribute('opacity', '0');
    els.vocalCordsGroup.setAttribute('opacity', '0.25');
    els.vocalGlowCircle.setAttribute('opacity', '0');
    els.vocalGlowCircle.classList.remove('vocal-pulse');
    els.vocalLine1.setAttribute('stroke', '#94A3B8');
    els.vocalLine2.setAttribute('stroke', '#94A3B8');
    els.vocalText.textContent = 'Repòs';

    els.badgeOral.className = 'rounded-2xl py-2 px-2 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-400 transition-all';
    els.badgeNasal.className = 'rounded-2xl py-2 px-2 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-400 transition-all';
    els.badgeVoiced.className = 'rounded-2xl py-2 px-2 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-400 transition-all';
    els.badgeVoicedText.textContent = 'Veu / Sord';
    return;
  }

  // Aire oral
  els.oralAirGroup.setAttribute('opacity', meta.oralAir ? '1' : '0');
  els.badgeOral.className = meta.oralAir
    ? 'rounded-2xl py-2 px-2 bg-teal-50 border-2 border-tealSoft flex items-center justify-center gap-1.5 text-xs font-extrabold text-tealSoft transition-all shadow-sm'
    : 'rounded-2xl py-2 px-2 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-400 transition-all';

  // Aire nasal
  els.nasalAirGroup.setAttribute('opacity', meta.nasal ? '1' : '0');
  els.badgeNasal.className = meta.nasal
    ? 'rounded-2xl py-2 px-2 bg-sky-50 border-2 border-skySoft flex items-center justify-center gap-1.5 text-xs font-extrabold text-skySoft transition-all shadow-sm'
    : 'rounded-2xl py-2 px-2 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-400 transition-all';

  // Vibració cordes vocals
  els.vocalCordsGroup.setAttribute('opacity', '1');
  if (meta.voiced) {
    els.vocalGlowCircle.setAttribute('opacity', '0.9');
    els.vocalGlowCircle.classList.add('vocal-pulse');
    els.vocalLine1.setAttribute('stroke', '#FF7B6B');
    els.vocalLine2.setAttribute('stroke', '#FF7B6B');
    els.vocalText.textContent = 'Sonor';
    els.vocalText.setAttribute('fill', '#E05242');
    els.badgeVoiced.className = 'rounded-2xl py-2 px-2 bg-orange-50 border-2 border-coral flex items-center justify-center gap-1.5 text-xs font-extrabold text-coral transition-all shadow-sm';
    els.badgeVoicedText.textContent = 'Sonor (vibra)';
  } else {
    els.vocalGlowCircle.setAttribute('opacity', '0');
    els.vocalGlowCircle.classList.remove('vocal-pulse');
    els.vocalLine1.setAttribute('stroke', '#94A3B8');
    els.vocalLine2.setAttribute('stroke', '#94A3B8');
    els.vocalText.textContent = 'Sord';
    els.vocalText.setAttribute('fill', '#64748B');
    els.badgeVoiced.className = 'rounded-2xl py-2 px-2 bg-slate-100 border border-slate-300 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-600 transition-all';
    els.badgeVoicedText.textContent = 'Sord (no vibra)';
  }
}
