import { useState } from 'react';
import { ArrowUpRight, BookMarked, CheckCircle2, Compass, Move3d } from 'lucide-react';
import TorreExterior3D from './three/TorreExterior3D';

const ROMANOS = ['I', 'II', 'III'];

export default function TorreBabel({
  casos = [],
  reflexiones = {},
  onEntrarCaso,
  onAbrirManifiesto,
  onAbrirBitacora,
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const [casoEntrando, setCasoEntrando] = useState(null);

  const casoHover = casos.find((c) => c.id === hoveredId) || null;
  const totalReflexiones = casos.filter((c) => Boolean(reflexiones[c.id]?.trim())).length;

  const iniciarIngreso = (caso) => {
    if (casoEntrando) return;
    setHoveredId(caso.id);
    setCasoEntrando(caso);

    setTimeout(() => {
      onEntrarCaso(caso.id);
    }, 680);
  };

  return (
    <div className="relative flex min-h-[calc(100vh-80px)] flex-col justify-between overflow-hidden">
      {/* Velo de papel cálido durante la transición 3D hacia el interior */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-[#f2ece1]/95 backdrop-blur-sm transition-opacity duration-500 ${
          casoEntrando ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {casoEntrando && (
          <div className="px-6 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#a94d32]">
              Cruzando {casoEntrando.nivelTorre}
            </p>
            <p className="mt-2 font-serif text-3xl italic text-[#1f1b16] sm:text-4xl">
              Pasillo de {casoEntrando.seudonimo}
            </p>
          </div>
        )}
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        {/* Encabezado editorial de lámina de archivo */}
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-[#1f1b16]/15 pb-4">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#a94d32]">
              Archivo Físico · Elevación Exterior 3D
            </p>
            <h2 className="mt-1 font-serif text-3xl font-medium leading-tight text-[#1f1b16] sm:text-4xl">
              Elige un umbral para ingresar a la Torre
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#595045]">
              Cada arco en el yeso rodea el pentagrama y abre hacia una biografía sonora disputada
              entre la voz del <span className="font-bold text-[#c81e1e]">Sujeto</span>, la
              escucha del <span className="font-bold text-[#047857]">Compositor</span> y la
              síntesis de la <span className="font-bold text-[#1d4ed8]">IA</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[#595045]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1f1b16]/15 bg-[#f8f4ec] px-3 py-1.5">
              <Compass className="h-3.5 w-3.5 text-[#a94d32]" />
              <span>{casos.length} umbrales accesibles</span>
            </span>
            <button
              type="button"
              onClick={onAbrirBitacora}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#3f6b5e]/40 bg-[#3f6b5e]/10 px-3.5 py-1.5 text-[#2d5247] transition-colors hover:bg-[#3f6b5e]/18"
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>
                Muro de Síntesis ({totalReflexiones}/{casos.length})
              </span>
            </button>
          </div>
        </div>

        {/* Lienzo 3D de la Torre de Babel */}
        <div className="relative overflow-hidden rounded-xl border border-[#1f1b16]/18 bg-[#e9e1d3]">
          {/* Filete interior tipo lámina impresa */}
          <div className="pointer-events-none absolute inset-2.5 z-10 rounded-lg border border-[#1f1b16]/10" />

          {/* Indicador discreto de navegación 3D */}
          <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-[#1f1b16]/15 bg-[#f7f3ea]/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#595045]">
            <Move3d className="h-3.5 w-3.5 text-[#a94d32]" />
            <span>Arrastra para rotar · Pasa el cursor por un arco</span>
          </div>

          {/* Referencia de archivo superior derecha */}
          <div className="pointer-events-none absolute right-5 top-5 z-10 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#7d7265] sm:block">
            REF. ARCHIVO // BABEL-03
          </div>

          <TorreExterior3D
            casos={casos}
            hoveredId={hoveredId}
            casoEntrando={casoEntrando}
            reflexiones={reflexiones}
            onHover={setHoveredId}
            onLeave={(id) => setHoveredId((prev) => (prev === id ? null : prev))}
            onEntrar={iniciarIngreso}
          />

          {/* Ficha flotante sobria cuando un umbral está en hover o enfoque */}
          {casoHover && !casoEntrando && (
            <div className="pointer-events-none absolute bottom-5 left-5 right-5 z-20 mx-auto max-w-xl rounded-xl border border-[#1f1b16]/20 bg-[#f8f4ec]/95 p-4 shadow-lg shadow-[#1f1b16]/10 backdrop-blur-sm sm:left-6 sm:right-auto">
              <div className="flex items-center justify-between gap-3">
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.18em]"
                  style={{ color: casoHover.colorAcento }}
                >
                  {casoHover.nivelTorre} · Objeto revelado al fondo
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#595045]" />
              </div>

              <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <p className="font-serif text-2xl font-medium text-[#1f1b16]">
                  Pasillo de {casoHover.seudonimo}
                </p>
                <span className="font-mono text-[11px] text-[#595045]">
                  Sujeto: {casoHover.objetoSujeto.nombreObjeto}
                </span>
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-[#595045]">
                {casoHover.posicionEntrada3D?.pistaExterior || casoHover.descripcionUmbral}
              </p>
            </div>
          )}
        </div>

        {/* Índice de las 3 entradas sincronizado con el hover y la revelación 3D */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {casos.map((caso, idx) => {
            const esHover = hoveredId === caso.id;
            const tieneReflexion = Boolean(reflexiones[caso.id]?.trim());

            return (
              <button
                key={caso.id}
                type="button"
                onMouseEnter={() => setHoveredId(caso.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === caso.id ? null : prev))}
                onFocus={() => setHoveredId(caso.id)}
                onBlur={() => setHoveredId((prev) => (prev === caso.id ? null : prev))}
                onClick={() => iniciarIngreso(caso)}
                className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                  esHover
                    ? 'border-[#1f1b16]/45 bg-[#fbf8f2] shadow-sm'
                    : 'border-[#1f1b16]/14 bg-[#f6f1e7]/80 hover:border-[#1f1b16]/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: esHover ? caso.colorAcento : '#7d7265' }}
                    >
                      Arco {ROMANOS[idx]} · {caso.nivelTorre}
                    </span>
                    {tieneReflexion ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#3f6b5e]" />
                    ) : (
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 transition-transform ${
                          esHover ? 'translate-x-0.5 -translate-y-0.5 text-[#1f1b16]' : 'text-[#8c8070]'
                        }`}
                      />
                    )}
                  </div>

                  <p className="mt-1.5 font-serif text-xl font-medium text-[#1f1b16]">
                    {caso.seudonimo}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#7d7265]">
                    Objeto del sujeto: {caso.objetoSujeto.nombreObjeto}
                  </p>
                </div>

                <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#595045]">
                  {caso.posicionEntrada3D?.pistaExterior || caso.descripcionUmbral}
                </p>
              </button>
            );
          })}
        </div>

        {onAbrirManifiesto && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onAbrirManifiesto}
              className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.2em] text-[#595045] underline decoration-[#1f1b16]/25 underline-offset-4 transition-colors hover:text-[#a94d32] hover:decoration-[#a94d32]"
            >
              Leer nota curatorial y referentes bibliográficos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
