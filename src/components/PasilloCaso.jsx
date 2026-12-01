import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BookMarked,
  Cpu,
  Feather,
  FileText,
  Headphones,
  Layers,
  Move3d,
  Pause,
  Play,
  Quote,
  Radio,
  Sliders,
  VolumeX,
} from 'lucide-react';
import PasilloInterior3D from './three/PasilloInterior3D';
import PanelConfrontacion from './PanelConfrontacion';

const ESTACIONES_META = [
  {
    key: 'sujeto',
    propiedad: 'objetoSujeto',
    posicion: 'Izquierda',
    romano: 'I',
    rolCorto: 'Sujeto',
    tituloRol: 'Objeto del Sujeto',
    subtituloRol: 'Memoria íntima y autodefinición',
    colorHex: '#c81e1e',
    badgeClass: 'border-[#c81e1e]/60 bg-[#c81e1e]/12 text-[#c81e1e] font-bold',
  },
  {
    key: 'compositor',
    propiedad: 'objetoCompositor',
    posicion: 'Centro',
    romano: 'II',
    rolCorto: 'Compositor',
    tituloRol: 'Objeto del Compositor',
    subtituloRol: 'Escucha situada y mediación estética',
    colorHex: '#047857',
    badgeClass: 'border-[#047857]/60 bg-[#047857]/12 text-[#047857] font-bold',
  },
  {
    key: 'ia',
    propiedad: 'objetoIA',
    posicion: 'Derecha',
    romano: 'III',
    rolCorto: 'IA',
    tituloRol: 'Objeto de la IA',
    subtituloRol: 'Síntesis estadística y predicción afectiva',
    colorHex: '#1d4ed8',
    badgeClass: 'border-[#1d4ed8]/60 bg-[#1d4ed8]/12 text-[#1d4ed8] font-bold',
  },
];

function crearEstadoInicialAudios() {
  return {
    sujeto: { estado: 'cargando', isPlaying: false, currentTime: 0, duration: 0 },
    compositor: { estado: 'cargando', isPlaying: false, currentTime: 0, duration: 0 },
    ia: { estado: 'cargando', isPlaying: false, currentTime: 0, duration: 0 },
  };
}

function formatearTiempo(segundos) {
  if (!Number.isFinite(segundos) || segundos < 0) return '0:00';
  const m = Math.floor(segundos / 60);
  const s = Math.floor(segundos % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function PasilloCaso({
  caso,
  indiceActual = 0,
  totalCasos = 3,
  casoAnterior = null,
  casoSiguiente = null,
  reflexionGuardada = '',
  onGuardarReflexion,
  onVolverTorre,
  onCambiarCaso,
  onAbrirBitacora,
}) {
  const audioRefs = useRef({
    sujeto: null,
    compositor: null,
    ia: null,
  });

  const [estacionSeleccionada, setEstacionSeleccionada] = useState(null);
  const [modoBabel, setModoBabel] = useState(false); // Desactivado por defecto (exclusivo)
  const [avisoPendienteKey, setAvisoPendienteKey] = useState(null);
  const [exploradas, setExploradas] = useState({});
  const [audios, setAudios] = useState(crearEstadoInicialAudios);

  const pausarEstacion = (key, reiniciar = false) => {
    const el = audioRefs.current[key];
    if (el) {
      el.pause();
      if (reiniciar) el.currentTime = 0;
    }
    setAudios((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        isPlaying: false,
        currentTime: reiniciar ? 0 : prev[key].currentTime,
      },
    }));
  };

  const silenciarTodo = () => {
    ESTACIONES_META.forEach(({ key }) => {
      const el = audioRefs.current[key];
      if (el) el.pause();
    });
    setAudios((prev) => ({
      sujeto: { ...prev.sujeto, isPlaying: false },
      compositor: { ...prev.compositor, isPlaying: false },
      ia: { ...prev.ia, isPlaying: false },
    }));
  };

  useEffect(() => {
    ESTACIONES_META.forEach(({ key }) => {
      const el = audioRefs.current[key];
      if (el) {
        el.pause();
        el.currentTime = 0;
      }
    });
    setAudios(crearEstadoInicialAudios());
    setEstacionSeleccionada(null);
    setAvisoPendienteKey(null);
    setExploradas({});
  }, [caso.id]);

  useEffect(() => {
    const refsSnapshot = audioRefs.current;
    return () => {
      Object.values(refsSnapshot).forEach((el) => {
        if (el) el.pause();
      });
    };
  }, []);

  const handleLoadedMetadata = (key, event) => {
    const dur = event.currentTarget.duration;
    setAudios((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        estado: 'disponible',
        duration: Number.isFinite(dur) ? dur : 0,
      },
    }));
  };

  const handleAudioError = (key) => {
    setAudios((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        estado: 'pendiente',
        isPlaying: false,
        currentTime: 0,
        duration: 0,
      },
    }));
  };

  const handleTimeUpdate = (key, event) => {
    const t = event.currentTarget.currentTime;
    setAudios((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        currentTime: t,
      },
    }));
  };

  const handleEnded = (key) => {
    setAudios((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        isPlaying: false,
        currentTime: 0,
      },
    }));
  };

  const handleToggleModoBabel = () => {
    const next = !modoBabel;
    setModoBabel(next);

    if (!next) {
      const activas = ESTACIONES_META.map((m) => m.key).filter((k) => audios[k].isPlaying);
      if (activas.length > 1) {
        const conservar =
          estacionSeleccionada && audios[estacionSeleccionada]?.isPlaying
            ? estacionSeleccionada
            : activas[0];
        activas.forEach((k) => {
          if (k !== conservar) pausarEstacion(k, false);
        });
      }
    }
  };

  const activarObjeto = async (meta) => {
    const { key } = meta;
    const estadoEstacion = audios[key];
    const audioEl = audioRefs.current[key];

    setEstacionSeleccionada(key);
    setExploradas((prev) => ({ ...prev, [key]: true }));

    if (estadoEstacion.estado === 'pendiente' || !audioEl) {
      setAvisoPendienteKey(key);
      return;
    }

    setAvisoPendienteKey(null);

    if (estadoEstacion.isPlaying) {
      pausarEstacion(key, false);
      return;
    }

    if (!modoBabel) {
      ESTACIONES_META.forEach((otra) => {
        if (otra.key !== key) pausarEstacion(otra.key, false);
      });
    }

    try {
      await audioEl.play();
      setAudios((prev) => ({
        ...prev,
        [key]: {
          ...prev[key],
          estado: 'disponible',
          isPlaying: true,
        },
      }));
    } catch {
      handleAudioError(key);
      setAvisoPendienteKey(key);
    }
  };

  const handleSeek = (key, nuevoTiempo) => {
    const el = audioRefs.current[key];
    if (!el || audios[key].estado !== 'disponible') return;
    const tiempoSeguro = Math.min(Math.max(Number(nuevoTiempo), 0), audios[key].duration || 0);
    el.currentTime = tiempoSeguro;
    setAudios((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        currentTime: tiempoSeguro,
      },
    }));
  };

  const handleSalir = () => {
    silenciarTodo();
    onVolverTorre?.();
  };

  const pistasActivas = ESTACIONES_META.filter((m) => audios[m.key].isPlaying);
  const metaActiva = ESTACIONES_META.find((m) => m.key === estacionSeleccionada) || null;
  const objetoActivo = metaActiva ? caso[metaActiva.propiedad] : null;
  const audioActivo = metaActiva ? audios[metaActiva.key] : null;
  const exploradasCount = Object.keys(exploradas).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Elementos <audio> independientes por estación */}
      {ESTACIONES_META.map((meta) => {
        const objeto = caso[meta.propiedad];
        return (
          <audio
            key={`${caso.id}-${meta.key}`}
            ref={(el) => {
              audioRefs.current[meta.key] = el;
            }}
            src={objeto.rutaAudio}
            preload="metadata"
            onLoadedMetadata={(e) => handleLoadedMetadata(meta.key, e)}
            onError={() => handleAudioError(meta.key)}
            onTimeUpdate={(e) => handleTimeUpdate(meta.key, e)}
            onEnded={() => handleEnded(meta.key)}
          />
        );
      })}

      {/* ================================================================
          ENCABEZADO EDITORIAL DEL PASILLO
         ================================================================ */}
      <section className="archivo-card mb-6 flex flex-col gap-4 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSalir}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#a94d32]/40 bg-[#a94d32]/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#8b3820] transition-colors hover:bg-[#a94d32]/18"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al exterior de la Torre</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#595045]">
            <span className="rounded-full border border-[#1f1b16]/15 bg-[#f2ece1] px-3 py-1">
              {caso.nivelTorre}
            </span>
            <span className="rounded-full border border-[#1f1b16]/15 bg-[#f2ece1] px-3 py-1">
              Explorados: {exploradasCount}/3 pedestales
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#1f1b16]/12 pt-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7d7265]">
              Interior 3D · Umbral 0{indiceActual + 1} / 0{totalCasos}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium text-[#1f1b16] sm:text-4xl">
              Pasillo de {caso.seudonimo}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#595045]">
              {caso.descripcionUmbral}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-[#595045]">
            <Headphones className="h-4 w-4 text-[#a94d32]" />
            <span>Haz clic sobre cualquier objeto 3D para escuchar</span>
          </div>
        </div>
      </section>

      {/* ================================================================
          ESCENA 3D DE LOS 3 PEDESTALES + MURAL DE LECTURA LATERAL
         ================================================================ */}
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(350px,0.9fr)]">
        {/* COLUMNA IZQUIERDA: SALA 3D + CONTROLES POR PEDESTAL */}
        <section
          aria-label="Galería interior 3D con tres pedestales"
          className="archivo-card flex flex-col justify-between overflow-hidden rounded-xl p-4 sm:p-5"
        >
          {/* Barra superior: Modo Babel (Escucha superpuesta) + Silenciar todo */}
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-[#1f1b16]/12 pb-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                role="switch"
                aria-checked={modoBabel}
                onClick={handleToggleModoBabel}
                className={`inline-flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-1.5 text-left transition-all ${
                  modoBabel
                    ? 'border-[#a94d32]/50 bg-[#a94d32]/10 text-[#8b3820]'
                    : 'border-[#1f1b16]/16 bg-[#f2ece1] text-[#3f372e] hover:border-[#1f1b16]/30'
                }`}
              >
                <Layers className="h-3.5 w-3.5 shrink-0" />
                <span className="font-mono text-[11px]">Modo Babel (Escucha superpuesta)</span>
                <span
                  className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${
                    modoBabel ? 'bg-[#a94d32]' : 'bg-[#bfb29d]'
                  }`}
                >
                  <span
                    className={`inline-block h-3 w-3 rounded-full bg-[#f8f4ec] transition-transform ${
                      modoBabel ? 'translate-x-3.5' : 'translate-x-0.5'
                    }`}
                  />
                </span>
              </button>

              {modoBabel && (
                <span className="font-mono text-[10px] text-[#7d7265]">
                  {pistasActivas.length}/3 voces sonando
                </span>
              )}
            </div>

            {pistasActivas.length > 0 && (
              <button
                type="button"
                onClick={silenciarTodo}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#1f1b16]/25 bg-[#1f1b16] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f5efe4] transition-colors hover:bg-[#383028]"
              >
                <VolumeX className="h-3.5 w-3.5" />
                <span>Silenciar todo ({pistasActivas.length})</span>
              </button>
            )}
          </div>

          {/* Escena WebGL / Three.js de los 3 pedestales físicos */}
          <div className="relative overflow-hidden rounded-lg border border-[#1f1b16]/15 bg-[#e5ddd0]">
            <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-[#1f1b16]/15 bg-[#f7f3ea]/90 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#595045]">
              <Move3d className="h-3 w-3 text-[#a94d32]" />
              <span>Clic en cada objeto 3D · Arrastra para observar</span>
            </div>

            <PasilloInterior3D
              caso={caso}
              estacionesMeta={ESTACIONES_META}
              estacionSeleccionada={estacionSeleccionada}
              audios={audios}
              onActivarEstacion={activarObjeto}
            />
          </div>

          {/* Franja alineada debajo de los 3 pedestales: selector accesible + barra de progreso minimalista */}
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {ESTACIONES_META.map((meta) => {
              const objeto = caso[meta.propiedad];
              const audioInfo = audios[meta.key];
              const esSeleccionada = estacionSeleccionada === meta.key;
              const estaSonando = audioInfo.isPlaying;
              const esPendiente = audioInfo.estado === 'pendiente';
              const mostrarBarra = estaSonando || esSeleccionada;

              return (
                <div
                  key={meta.key}
                  className={`flex flex-col rounded-lg border p-3 transition-all ${
                    esSeleccionada || estaSonando
                      ? 'border-[#1f1b16]/40 bg-[#fbf8f2]'
                      : 'border-[#1f1b16]/14 bg-[#f4efe5]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => activarObjeto(meta)}
                    className="flex cursor-pointer items-start justify-between gap-2 text-left"
                  >
                    <div className="min-w-0">
                      <span
                        className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                        style={{ color: meta.colorHex }}
                      >
                        {meta.romano} · {meta.rolCorto} ({meta.posicion})
                      </span>
                      <p className="mt-0.5 truncate font-serif text-base font-medium text-[#1f1b16]">
                        {objeto.nombreObjeto}
                      </p>
                    </div>
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border"
                      style={{
                        borderColor: esPendiente ? '#9a8f7f' : meta.colorHex,
                        backgroundColor: estaSonando ? meta.colorHex : 'transparent',
                        color: estaSonando ? '#f8f4ec' : esPendiente ? '#7d7265' : meta.colorHex,
                      }}
                    >
                      {esPendiente ? (
                        <AlertTriangle className="h-3.5 w-3.5" />
                      ) : estaSonando ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="ml-0.5 h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  {esPendiente && !mostrarBarra && (
                    <span className="mt-2 inline-flex items-center gap-1 font-mono text-[9.5px] text-[#8b5a2b]">
                      <AlertTriangle className="h-2.5 w-2.5" />
                      <span>Archivo pendiente por cargar</span>
                    </span>
                  )}

                  {/* Barra de progreso minimalista solo cuando está reproduciéndose o seleccionado */}
                  {mostrarBarra && (
                    <div className="mt-2.5 border-t border-[#1f1b16]/12 pt-2.5">
                      {esPendiente ? (
                        <div className="space-y-0.5">
                          <p className="font-mono text-[10px] text-[#8b5a2b]">
                            Archivo pendiente por cargar
                          </p>
                          <p className="truncate font-mono text-[9.5px] text-[#7d7265]">
                            {objeto.rutaAudio}
                          </p>
                        </div>
                      ) : (
                        <>
                          <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-[#595045]">
                            <span>{formatearTiempo(audioInfo.currentTime)}</span>
                            <span>{formatearTiempo(audioInfo.duration)}</span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={audioInfo.duration || 0}
                            step={0.1}
                            value={Math.min(audioInfo.currentTime, audioInfo.duration || 0)}
                            onChange={(e) => handleSeek(meta.key, e.target.value)}
                            disabled={!audioInfo.duration}
                            aria-label={`Adelantar o retroceder ${objeto.nombreObjeto}`}
                            className="babel-range w-full"
                            style={{ '--thumb-color': meta.colorHex }}
                          />
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-[#1f1b16]/12 pt-3 font-mono text-[11px] text-[#7d7265]">
            <Radio
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: pistasActivas.length > 0 ? '#a94d32' : '#9a8f7f' }}
            />
            <span>
              {pistasActivas.length === 0
                ? 'Modo normal: una pista a la vez · Activa Modo Babel para escuchar en simultáneo'
                : pistasActivas.length === 1
                  ? `Escuchando: ${pistasActivas[0].tituloRol}`
                  : `Escucha superpuesta: ${pistasActivas.map((p) => p.romano).join(' + ')}`}
            </span>
          </div>
        </section>

        {/* ================================================================
            MURAL DEL PASILLO (PANEL LATERAL DE ARCHIVO Y LECTURA CRÍTICA)
           ================================================================ */}
        <aside
          aria-label="Mural de lectura del pasillo"
          className="archivo-card flex flex-col rounded-xl p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#1f1b16]/12 pb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7d7265]">
              Mural del Pasillo
            </span>
            <div className="flex gap-1.5">
              {ESTACIONES_META.map((m) => {
                const activo = estacionSeleccionada === m.key;
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => activarObjeto(m)}
                    title={`Abrir y escuchar: ${m.tituloRol}`}
                    className={`cursor-pointer rounded border px-2 py-0.5 font-mono text-[10px] uppercase transition-colors ${
                      activo
                        ? m.badgeClass
                        : 'border-[#1f1b16]/15 bg-[#f2ece1] text-[#595045] hover:border-[#1f1b16]/35'
                    }`}
                  >
                    {m.romano}
                  </button>
                );
              })}
            </div>
          </div>

          {!metaActiva || !objetoActivo || !audioActivo ? (
            <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#1f1b16]/18 bg-[#f2ece1]">
                <Headphones className="h-5 w-5 text-[#a94d32]" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#1f1b16]">
                El mural aguarda tu escucha
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#595045]">
                Haz clic sobre cualquiera de los tres objetos 3D en sus pedestales para reproducir
                su audio y desplegar aquí sus textos críticos.
              </p>

              <div className="mt-6 grid w-full max-w-sm gap-2">
                {ESTACIONES_META.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => activarObjeto(m)}
                    className="flex cursor-pointer items-center justify-between rounded-lg border border-[#1f1b16]/14 bg-[#f3ede2] px-3.5 py-2.5 text-left text-xs text-[#3d352c] transition-colors hover:border-[#1f1b16]/35 hover:bg-[#fbf8f2]"
                  >
                    <span>
                      <strong
                        className="font-mono text-[10.5px] font-bold uppercase tracking-wider"
                        style={{ color: m.colorHex }}
                      >
                        {m.romano} · {m.tituloRol}
                      </strong>
                      <span className="block text-[#595045]">{caso[m.propiedad].nombreObjeto}</span>
                    </span>
                    <Play className="h-3.5 w-3.5 shrink-0 text-[#7d7265]" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div key={metaActiva.key} className="animate-mural-reveal flex flex-1 flex-col">
              <div>
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${metaActiva.badgeClass}`}
                >
                  {metaActiva.romano} · {metaActiva.tituloRol}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#1f1b16]">
                  {objetoActivo.nombreObjeto}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#595045]">
                  {objetoActivo.descripcionSimbolica}
                </p>
              </div>

              {/* Ficha sonora */}
              <div className="mt-4 rounded-lg border border-[#1f1b16]/14 bg-[#f3ede2] p-3.5">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => activarObjeto(metaActiva)}
                    disabled={audioActivo.estado === 'pendiente'}
                    aria-label={
                      audioActivo.estado === 'pendiente'
                        ? 'Archivo de audio pendiente por cargar'
                        : audioActivo.isPlaying
                          ? 'Pausar'
                          : 'Reproducir'
                    }
                    className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-45"
                    style={{
                      borderColor:
                        audioActivo.estado === 'pendiente' ? '#9a8f7f' : metaActiva.colorHex,
                      backgroundColor:
                        audioActivo.isPlaying && audioActivo.estado === 'disponible'
                          ? metaActiva.colorHex
                          : 'transparent',
                      color:
                        audioActivo.isPlaying && audioActivo.estado === 'disponible'
                          ? '#f8f4ec'
                          : metaActiva.colorHex,
                    }}
                  >
                    {audioActivo.estado === 'pendiente' ? (
                      <AlertTriangle className="h-4 w-4 text-[#8b5a2b]" />
                    ) : audioActivo.isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#1f1b16]">
                      {metaActiva.key === 'sujeto'
                        ? objetoActivo.tituloCancion
                        : metaActiva.key === 'compositor'
                          ? objetoActivo.tituloPieza
                          : objetoActivo.tituloPiezaIA}
                    </p>
                    <p className="truncate text-xs text-[#595045]">
                      {metaActiva.key === 'sujeto'
                        ? objetoActivo.artista
                        : metaActiva.key === 'compositor'
                          ? objetoActivo.compositor
                            ? `Compositor: ${objetoActivo.compositor}`
                            : metaActiva.subtituloRol
                          : objetoActivo.modeloIA
                            ? `Compuesta por: ${objetoActivo.modeloIA}`
                            : metaActiva.subtituloRol}
                    </p>
                  </div>
                </div>

                {audioActivo.estado === 'pendiente' ? (
                  <div
                    role="status"
                    className={`mt-3 rounded-md border px-3 py-2 text-xs ${
                      avisoPendienteKey === metaActiva.key
                        ? 'border-[#a94d32]/40 bg-[#a94d32]/8 text-[#593324]'
                        : 'border-[#1f1b16]/12 bg-[#ece4d6] text-[#595045]'
                    }`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8b3820]">
                      Archivo pendiente por cargar
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed">
                      Coloca el audio en <code className="font-mono">{objetoActivo.rutaAudio}</code>{' '}
                      (carpeta <code className="font-mono">public/audios/</code>). Mientras tanto
                      puedes leer todos sus textos críticos abajo.
                    </p>
                  </div>
                ) : (
                  <div className="mt-2.5 flex items-center justify-between border-t border-[#1f1b16]/10 pt-2 font-mono text-[10px] text-[#7d7265]">
                    <span className="truncate">{objetoActivo.rutaAudio}</span>
                    <span className="shrink-0 text-[#595045]">
                      {formatearTiempo(audioActivo.currentTime)} /{' '}
                      {formatearTiempo(audioActivo.duration)}
                    </span>
                  </div>
                )}
              </div>

              {/* Textos curatoriales preservados íntegros */}
              <div className="mt-4 flex-1 space-y-3.5">
                {metaActiva.key === 'sujeto' && (
                  <>
                    <div className="rounded-lg border border-[#c81e1e]/40 bg-[#fdf3f2] p-4">
                      <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#c81e1e]">
                        <Quote className="h-3.5 w-3.5" />
                        <span>Cita de la canción</span>
                      </div>
                      <blockquote className="whitespace-pre-line font-serif text-base italic leading-relaxed text-[#1f1b16]">
                        {objetoActivo.citaAutodefinicion}
                      </blockquote>
                    </div>

                    <div className="rounded-lg border border-[#1f1b16]/14 bg-[#f3ede2]/80 p-4">
                      <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#c81e1e]">
                        <FileText className="h-3.5 w-3.5" />
                        <span>Nota crítica</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#2d2720]">
                        {objetoActivo.notaCritica}
                      </p>
                    </div>
                  </>
                )}

                {metaActiva.key === 'compositor' && (
                  <>
                    <div className="rounded-lg border border-[#047857]/40 bg-[#eff9f4] p-4">
                      <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#047857]">
                        <Sliders className="h-3.5 w-3.5" />
                        <span>Decisiones compositivas</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#242c28]">
                        {objetoActivo.decisionesCompositivas}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[#1f1b16]/14 bg-[#f3ede2]/80 p-4">
                      <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#047857]">
                        <Feather className="h-3.5 w-3.5" />
                        <span>Tensión interpretativa</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#2d2720]">
                        {objetoActivo.tensionInterpretativa}
                      </p>
                    </div>
                  </>
                )}

                {metaActiva.key === 'ia' && (
                  <>
                    <div className="rounded-lg border border-[#1d4ed8]/40 bg-[#eff4ff] p-4">
                      <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">
                        <Cpu className="h-3.5 w-3.5" />
                        <span>Texto generado por IA</span>
                      </div>
                      <p className="font-mono text-xs leading-relaxed text-[#24303a]">
                        {objetoActivo.textoGeneradoIA}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[#1f1b16]/14 bg-[#f3ede2]/80 p-4">
                      <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>Crítica algorítmica</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#2d2720]">
                        {objetoActivo.criticaAlgoritmica}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* ================================================================
          FONDO DEL PASILLO: PREGUNTA PARA QUIEN ESCUCHA
         ================================================================ */}
      <div className="mt-8">
        <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#7d7265]">
          <span className="h-px flex-1 bg-[#1f1b16]/15" />
          <span>Fondo del Pasillo · Ábside de Confrontación</span>
          <span className="h-px flex-1 bg-[#1f1b16]/15" />
        </div>

        <PanelConfrontacion
          caso={caso}
          reflexionGuardada={reflexionGuardada}
          onGuardarReflexion={onGuardarReflexion}
        />
      </div>

      {/* ================================================================
          NAVEGACIÓN FINAL ENTRE UMBRALES, BITÁCORA Y EXTERIOR
         ================================================================ */}
      <nav
        aria-label="Navegación desde el pasillo"
        className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1f1b16]/15 pt-5"
      >
        <button
          type="button"
          onClick={() => {
            if (casoAnterior) {
              silenciarTodo();
              onCambiarCaso?.(casoAnterior.id);
            }
          }}
          disabled={!casoAnterior}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#1f1b16]/18 bg-[#f8f4ec] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#3d352c] transition-colors hover:border-[#1f1b16]/40 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowDown className="h-4 w-4" />
          <span>{casoAnterior ? `Descender · ${casoAnterior.nivelTorre}` : 'Base de la Torre'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSalir}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#1f1b16]/22 bg-[#f2ece1] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#1f1b16] transition-colors hover:border-[#a94d32]/60 hover:text-[#8b3820]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Exterior de la Torre</span>
          </button>

          {onAbrirBitacora && (
            <button
              type="button"
              onClick={() => {
                silenciarTodo();
                onAbrirBitacora();
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#3f6b5e]/45 bg-[#3f6b5e]/10 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#294c42] transition-colors hover:bg-[#3f6b5e]/18"
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>Bitácora Final</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            if (casoSiguiente) {
              silenciarTodo();
              onCambiarCaso?.(casoSiguiente.id);
            }
          }}
          disabled={!casoSiguiente}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#a94d32]/45 bg-[#a94d32]/10 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#8b3820] transition-colors hover:bg-[#a94d32]/18 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>{casoSiguiente ? `Ascender · ${casoSiguiente.nivelTorre}` : 'Cúspide alcanzada'}</span>
          <ArrowUp className="h-4 w-4" />
        </button>
      </nav>
    </div>
  );
}
