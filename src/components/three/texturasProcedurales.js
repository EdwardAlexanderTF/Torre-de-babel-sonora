import * as THREE from 'three';

/**
 * Generador pseudoaleatorio determinista para mantener consistencia
 * en el desgaste, grietas y veta de piedra en cada recarga.
 */
function crearRng(semilla = 1337) {
  let s = semilla % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

let cacheYesoPentagrama = null;
let cachePiedraInterior = null;

/**
 * Crea texturas procedurales (color, bump y roughness) de yeso/piedra blanca
 * desgastada por el tiempo, con micro-grietas, manchas minerales y un pentagrama
 * arquitectónico de 5 líneas pintado alrededor de la circunferencia de la torre.
 */
export function obtenerTexturaYesoPentagrama() {
  if (cacheYesoPentagrama) return cacheYesoPentagrama;

  const w = 1024;
  const h = 512;
  const rng = crearRng(4071);

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d');

  // 1. Base tono hueso / yeso envejecido
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#efeae0');
  grad.addColorStop(0.52, '#e6dfd1');
  grad.addColorStop(1, '#d7cebc');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  bCtx.fillStyle = '#868686';
  bCtx.fillRect(0, 0, w, h);

  // 2. Variaciones de envejecimiento, manchas de lluvia y pátina cálida
  for (let i = 0; i < 420; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const rx = 14 + rng() * 95;
    const ry = 8 + rng() * 44;
    const tono = rng();
    ctx.fillStyle =
      tono > 0.6
        ? `rgba(176, 162, 140, ${0.03 + rng() * 0.065})`
        : tono > 0.25
          ? `rgba(250, 246, 238, ${0.04 + rng() * 0.06})`
          : `rgba(130, 118, 100, ${0.025 + rng() * 0.05})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();

    bCtx.fillStyle =
      tono > 0.5
        ? `rgba(165, 165, 165, ${0.05 + rng() * 0.08})`
        : `rgba(92, 92, 92, ${0.05 + rng() * 0.08})`;
    bCtx.beginPath();
    bCtx.ellipse(x, y, rx * 0.8, ry * 0.8, 0, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Escurrimientos verticales sutiles de humedad
  for (let i = 0; i < 55; i++) {
    const x = rng() * w;
    const y0 = rng() * h * 0.6;
    const len = 60 + rng() * 220;
    const dripGrad = ctx.createLinearGradient(x, y0, x, y0 + len);
    dripGrad.addColorStop(0, 'rgba(128, 114, 96, 0.08)');
    dripGrad.addColorStop(1, 'rgba(128, 114, 96, 0)');
    ctx.fillStyle = dripGrad;
    ctx.fillRect(x, y0, 2 + rng() * 8, len);
  }

  // 3. Hiladas sutiles de sillares / juntas arquitectónicas
  ctx.strokeStyle = 'rgba(116, 104, 88, 0.14)';
  ctx.lineWidth = 1;
  bCtx.strokeStyle = 'rgba(40, 40, 40, 0.35)';
  bCtx.lineWidth = 1.4;

  const filas = 8;
  const altoFila = h / filas;
  for (let r = 1; r < filas; r++) {
    const y = Math.round(r * altoFila) + 0.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(w, y);
    bCtx.stroke();

    const offset = (r % 2) * 64;
    for (let x = offset; x < w; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, (r - 1) * altoFila);
      ctx.lineTo(x, r * altoFila);
      ctx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(x, (r - 1) * altoFila);
      bCtx.lineTo(x, r * altoFila);
      bCtx.stroke();
    }
  }

  // 4. Micro-grietas ramificadas de desgaste
  for (let c = 0; c < 46; c++) {
    let cx = rng() * w;
    let cy = rng() * h;
    const pasos = 6 + Math.floor(rng() * 14);
    ctx.strokeStyle = `rgba(74, 66, 56, ${0.14 + rng() * 0.2})`;
    ctx.lineWidth = 0.6 + rng() * 0.9;
    bCtx.strokeStyle = 'rgba(20, 20, 20, 0.55)';
    bCtx.lineWidth = 1.1;

    ctx.beginPath();
    bCtx.beginPath();
    ctx.moveTo(cx, cy);
    bCtx.moveTo(cx, cy);
    for (let s = 0; s < pasos; s++) {
      cx += (rng() - 0.48) * 18;
      cy += (rng() - 0.35) * 16;
      ctx.lineTo(cx, cy);
      bCtx.lineTo(cx, cy);
    }
    ctx.stroke();
    bCtx.stroke();
  }

  // 5. Pentagrama arquitectónico pintado alrededor del volumen (5 líneas paralelas con trazo manual)
  const centroPentagrama = h * 0.54;
  const separacion = 20;
  for (let linea = -2; linea <= 2; linea++) {
    const yBase = centroPentagrama + linea * separacion;
    // Trazo base pigmento carbón/sepia envejecido con ligeras irregularidades de desgaste
    ctx.beginPath();
    for (let x = 0; x <= w; x += 12) {
      const desgaste = Math.sin(x * 0.025 + linea) * 0.9 + (rng() - 0.5) * 0.8;
      if (x === 0) ctx.moveTo(x, yBase + desgaste);
      else ctx.lineTo(x, yBase + desgaste);
    }
    ctx.strokeStyle = 'rgba(44, 38, 32, 0.66)';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Segunda pasada ocre tenue para efecto de pintura mineral desgastada
    ctx.strokeStyle = 'rgba(138, 92, 56, 0.24)';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Ligero relieve grabado en el bump map
    bCtx.strokeStyle = 'rgba(55, 55, 55, 0.32)';
    bCtx.lineWidth = 2.4;
    bCtx.beginPath();
    bCtx.moveTo(0, yBase);
    bCtx.lineTo(w, yBase);
    bCtx.stroke();

    // Parches de erosión que interrumpen ligeramente la pintura del pentagrama
    for (let e = 0; e < 7; e++) {
      const ex = rng() * w;
      ctx.fillStyle = `rgba(232, 224, 210, ${0.35 + rng() * 0.35})`;
      ctx.fillRect(ex, yBase - 3, 6 + rng() * 16, 6);
    }
  }

  // Líneas divisorias de compás verticales y marcas sutiles de notación arquitectónica
  for (let bar = 1; bar < 6; bar++) {
    const bx = Math.round((w / 6) * bar);
    ctx.strokeStyle = 'rgba(48, 42, 36, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(bx, centroPentagrama - separacion * 2 - 2);
    ctx.lineTo(bx, centroPentagrama + separacion * 2 + 2);
    ctx.stroke();

    // Pequeños óvalos desgastados sugiriendo marcas musicales en el muro
    const noteY = centroPentagrama + (Math.floor(rng() * 5) - 2) * separacion;
    ctx.fillStyle = 'rgba(52, 44, 36, 0.48)';
    ctx.beginPath();
    ctx.ellipse(bx - 36, noteY, 7, 4.5, -0.35, 0, Math.PI * 2);
    ctx.fill();
  }

  // 6. Grano fino de estuco
  for (let g = 0; g < 3800; g++) {
    const x = rng() * w;
    const y = rng() * h;
    const alpha = 0.03 + rng() * 0.06;
    ctx.fillStyle = rng() > 0.5 ? `rgba(60, 52, 44, ${alpha})` : `rgba(255, 252, 245, ${alpha})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.anisotropy = 4;

  cacheYesoPentagrama = { map, bumpMap };
  return cacheYesoPentagrama;
}

/**
 * Textura procedural de piedra travertino/caliza envejecida para el interior
 * del pasillo y los pedestales físicos.
 */
export function obtenerTexturaPiedraInterior() {
  if (cachePiedraInterior) return cachePiedraInterior;

  const w = 512;
  const h = 512;
  const rng = crearRng(9123);

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ddd4c4';
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 240; i++) {
    const x = rng() * w;
    const y = rng() * h;
    ctx.fillStyle =
      rng() > 0.5
        ? `rgba(155, 142, 122, ${0.04 + rng() * 0.06})`
        : `rgba(248, 243, 234, ${0.05 + rng() * 0.07})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 16 + rng() * 68, 6 + rng() * 24, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Líneas horizontales finas de veta sedimentaria
  for (let y = 0; y < h; y += 64) {
    ctx.strokeStyle = 'rgba(105, 94, 80, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
    ctx.stroke();
  }

  for (let g = 0; g < 1800; g++) {
    ctx.fillStyle = `rgba(70, 62, 52, ${0.02 + rng() * 0.05})`;
    ctx.fillRect(rng() * w, rng() * h, 1.5, 1.5);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  cachePiedraInterior = { map };
  return cachePiedraInterior;
}
