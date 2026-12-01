import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

function dibujarRectRedondeado(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Etiqueta tipo píldora 3D nativa (Sprite con CanvasTexture de alta densidad)
 * para las 3 entradas exteriores de la Torre. Inmune a fallos de portales DOM.
 */
export function EtiquetaTorre3D({
  romano,
  nombre,
  colorAcento = '#a94d32',
  activo = false,
  tieneReflexion = false,
  position = [0, 0.88, 0.24],
}) {
  const textura = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padX = 24;
    const padY = 20;
    const w = canvas.width - padX * 2;
    const h = canvas.height - padY * 2;

    dibujarRectRedondeado(ctx, padX, padY, w, h, h / 2);
    ctx.fillStyle = activo ? '#1f1b16' : 'rgba(246, 240, 228, 0.96)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = activo ? colorAcento : 'rgba(31, 27, 22, 0.28)';
    ctx.stroke();

    // Texto centrado: "I · Jennifer"
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const cy = canvas.height / 2 + 2;

    const etiquetaCompleta = `${romano}  ·  ${nombre}`;
    ctx.font = '600 40px "Instrument Sans", system-ui, sans-serif';
    ctx.fillStyle = activo ? '#f6f0e4' : '#1f1b16';
    ctx.fillText(etiquetaCompleta, canvas.width / 2 - (tieneReflexion ? 14 : 0), cy);

    // Punto de acento a la izquierda del texto
    ctx.beginPath();
    ctx.arc(padX + 42, cy - 1, 10, 0, Math.PI * 2);
    ctx.fillStyle = colorAcento;
    ctx.fill();

    // Indicador verde discreto si ya tiene reflexión guardada
    if (tieneReflexion) {
      ctx.beginPath();
      ctx.arc(canvas.width - padX - 40, cy - 1, 9, 0, Math.PI * 2);
      ctx.fillStyle = '#3f6b5e';
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }, [romano, nombre, colorAcento, activo, tieneReflexion]);

  useEffect(() => {
    textura.needsUpdate = true;
    return () => {
      textura.dispose();
    };
  }, [textura]);

  return (
    <sprite position={position} scale={activo ? [1.72, 0.43, 1] : [1.56, 0.39, 1]}>
      <spriteMaterial map={textura} transparent depthTest={true} depthWrite={false} />
    </sprite>
  );
}

/**
 * Cartela museográfica 3D nativa fijada en la cara frontal del pedestal,
 * justo debajo de cada objeto 3D (Sujeto, Compositor, IA).
 * Nunca se superpone ni desaparece.
 */
export function CartelaPedestal3D({
  romano,
  rolCorto,
  tituloObjeto,
  estadoTexto,
  colorRol = '#a94d32',
  activo = false,
  position = [0, -0.44, 0.5],
}) {
  const textura = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const m = 14;
    const w = canvas.width - m * 2;
    const h = canvas.height - m * 2;

    dibujarRectRedondeado(ctx, m, m, w, h, 22);
    ctx.fillStyle = activo ? '#1f1b16' : '#f7f2e8';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = activo ? colorRol : 'rgba(31, 27, 22, 0.24)';
    ctx.stroke();

    // Franja superior intensa del color del rol
    dibujarRectRedondeado(ctx, m + 16, m + 14, w - 32, 12, 6);
    ctx.fillStyle = colorRol;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Versión viva del color cuando la cartela pasa a fondo oscuro activo
    const colorActivoClaro =
      colorRol === '#c81e1e'
        ? '#ff7878'
        : colorRol === '#047857'
          ? '#34d399'
          : '#60a5fa';

    // Línea 1: I · SUJETO (en negrilla intensa)
    ctx.font = '800 28px "JetBrains Mono", monospace';
    ctx.fillStyle = activo ? colorActivoClaro : colorRol;
    ctx.fillText(`${romano} · ${rolCorto.toUpperCase()}`, canvas.width / 2, 76);

    // Línea 2: Nombre del objeto (con ajuste automático si es largo)
    let tam = 38;
    ctx.font = `600 ${tam}px "Fraunces", Georgia, serif`;
    while (ctx.measureText(tituloObjeto).width > w - 46 && tam > 24) {
      tam -= 2;
      ctx.font = `600 ${tam}px "Fraunces", Georgia, serif`;
    }
    ctx.fillStyle = activo ? '#f6f0e4' : '#1f1b16';
    ctx.fillText(tituloObjeto, canvas.width / 2, 140);

    // Línea 3: Estado discreto
    ctx.font = '500 22px "JetBrains Mono", monospace';
    ctx.fillStyle = activo ? 'rgba(246, 240, 228, 0.78)' : '#7d7265';
    ctx.fillText(estadoTexto, canvas.width / 2, 198);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }, [romano, rolCorto, tituloObjeto, estadoTexto, colorRol, activo]);

  useEffect(() => {
    textura.needsUpdate = true;
    return () => {
      textura.dispose();
    };
  }, [textura]);

  return (
    <mesh position={[position[0], position[1], position[2] + 0.015]}>
      <planeGeometry args={[0.92, 0.48]} />
      <meshBasicMaterial map={textura} transparent />
    </mesh>
  );
}
