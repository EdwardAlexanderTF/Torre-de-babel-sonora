import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  Check,
  CheckCircle2,
  MessageSquareQuote,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';

const CLAVE_TRANSVERSAL = '__transversal__';

const PREGUNTA_TRANSVERSAL =
  'Al reunir las voces de toda la Torre: ¿qué ocurre con la identidad cuando queda en disputa entre la propia voz, la escucha de otro humano y la traducción algorítmica? ¿Qué se pierde —y qué persiste como intraducible— en esa fricción?';

export default function BitacoraFinal({
  abierto,
  onCerrar,
  casos = [],
  reflexiones = {},
  onGuardarReflexion,
  onLimpiarTodo,
  onIrACaso,
}) {
  const [confirmandoBorrado, setConfirmandoBorrado] = useState(false);
  const [borradorTransversal, setBorradorTransversal] = useState(
    reflexiones[CLAVE_TRANSVERSAL] || ''
  );
  const [guardadoTransversal, setGuardadoTransversal] = useState(false);

  useEffect(() => {
    setBorradorTransversal(reflexiones[CLAVE_TRANSVERSAL] || '');
  }, [reflexiones, abierto]);

  useEffect(() => {
    if (!abierto) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCerrar?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  const casosRespondidos = casos.filter((c) => Boolean(reflexiones[c.id]?.trim())).length;
  const hayAlgunaRespuesta =
    casosRespondidos > 0 || Boolean(reflexiones[CLAVE_TRANSVERSAL]?.trim());

  const handleGuardarTransversal = (e) => {
    e.preventDefault();
    onGuardarReflexion?.(CLAVE_TRANSVERSAL, borradorTransversal);
    setGuardadoTransversal(true);
    setTimeout(() => setGuardadoTransversal(false), 2200);
  };

  const handleConfirmarLimpieza = () => {
    onLimpiarTodo?.();
    setBorradorTransversal('');
    setConfirmandoBorrado(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-bitacora-final"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1b16]/55 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar?.();
      }}
    >
      <div className="animate-umbral-enter flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#1f1b16]/25 bg-[#f4eee2] shadow-2xl shadow-[#1f1b16]/25">
        {/* Cabecera fija */}
        <div className="flex items-start justify-between gap-4 border-b border-[#1f1b16]/14 bg-[#ede5d6] px-6 py-5">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#a94d32]">
              <BookMarked className="h-4 w-4" />
              <span>Muro de Síntesis · Bitácora Final de la Torre</span>
            </div>
            <h2
              id="titulo-bitacora-final"
              className="mt-1.5 font-serif text-2xl font-medium text-[#1f1b16] sm:text-3xl"
            >
              Archivo personal de tu recorrido
            </h2>
            <p className="mt-1 text-xs text-[#595045]">
              {casosRespondidos} de {casos.length} umbrales con reflexión registrada en este
              navegador.
            </p>
          </div>

          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar Bitácora Final"
            className="cursor-pointer rounded-lg border border-[#1f1b16]/18 bg-[#f8f4ec] p-2 text-[#595045] transition-colors hover:border-[#1f1b16]/40 hover:text-[#1f1b16]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cuerpo desplazable */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <section aria-label="Reflexiones por umbral" className="space-y-4">
            {casos.map((caso, idx) => {
              const texto = reflexiones[caso.id]?.trim();
              return (
                <article
                  key={caso.id}
                  className={`rounded-xl border p-4 sm:p-5 ${
                    texto
                      ? 'border-[#3f6b5e]/40 bg-[#faf7f0]'
                      : 'border-[#1f1b16]/14 bg-[#f2ece1]/75'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a94d32]">
                        0{idx + 1} · {caso.nivelTorre}
                      </span>
                      <h3 className="mt-0.5 font-serif text-xl font-medium text-[#1f1b16]">
                        Pasillo de {caso.seudonimo}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      {texto ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#3f6b5e]/40 bg-[#3f6b5e]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#294c42]">
                          <CheckCircle2 className="h-3 w-3" />
                          <span>Registrada</span>
                        </span>
                      ) : (
                        <span className="rounded-full border border-[#1f1b16]/15 bg-[#e9e1d2] px-2.5 py-0.5 font-mono text-[10px] text-[#7d7265]">
                          Pendiente
                        </span>
                      )}

                      {onIrACaso && (
                        <button
                          type="button"
                          onClick={() => {
                            onCerrar?.();
                            onIrACaso(caso.id);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#1f1b16]/18 bg-[#f8f4ec] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#3d352c] transition-colors hover:border-[#a94d32]/55 hover:text-[#8b3820]"
                        >
                          <span>Ir al pasillo</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-2 font-mono text-[10.5px] font-bold">
                    <span className="rounded border border-[#c81e1e]/45 bg-[#fdf3f2] px-2 py-0.5 text-[#c81e1e]">
                      Sujeto: {caso.objetoSujeto.nombreObjeto}
                    </span>
                    <span className="rounded border border-[#047857]/45 bg-[#eff9f4] px-2 py-0.5 text-[#047857]">
                      Compositor: {caso.objetoCompositor.nombreObjeto}
                    </span>
                    <span className="rounded border border-[#1d4ed8]/45 bg-[#eff4ff] px-2 py-0.5 text-[#1d4ed8]">
                      IA: {caso.objetoIA.nombreObjeto}
                    </span>
                  </div>

                  <p className="mt-3 font-serif text-base italic text-[#4a4137]">
                    «{caso.preguntaConfrontacion}»
                  </p>

                  {texto ? (
                    <div className="mt-3 rounded-lg border border-[#1f1b16]/12 bg-[#f3ede2] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap text-[#1f1b16]">
                      {texto}
                    </div>
                  ) : (
                    <p className="mt-3 rounded-lg border border-dashed border-[#1f1b16]/18 px-4 py-2.5 text-xs italic text-[#7d7265]">
                      Aún no has escrito una reflexión en este umbral.
                    </p>
                  )}
                </article>
              );
            })}
          </section>

          {/* Pregunta transversal final */}
          <section
            aria-labelledby="pregunta-transversal-titulo"
            className="rounded-xl border border-[#a94d32]/30 bg-[#f8f2e8] p-5 sm:p-6"
          >
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#a94d32]">
              <MessageSquareQuote className="h-4 w-4" />
              <span id="pregunta-transversal-titulo">Pregunta transversal de cierre</span>
            </div>

            <p className="mt-2.5 font-serif text-xl font-medium leading-snug text-[#1f1b16] sm:text-2xl">
              {PREGUNTA_TRANSVERSAL}
            </p>

            <form onSubmit={handleGuardarTransversal} className="mt-4">
              <label
                htmlFor="reflexion-transversal-input"
                className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#595045]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#a94d32]" />
                <span>Síntesis final (opcional, guardada en tu bitácora)</span>
              </label>
              <textarea
                id="reflexion-transversal-input"
                rows={3}
                value={borradorTransversal}
                onChange={(e) => setBorradorTransversal(e.target.value)}
                placeholder="Escribe aquí tu conclusión general tras recorrer la Torre de Babel Sonora..."
                className="w-full rounded-lg border border-[#1f1b16]/18 bg-[#fcfaf5] px-4 py-3 text-sm text-[#1f1b16] placeholder:text-[#9a8f7f] focus:border-[#a94d32]/60 focus:outline-none"
              />
              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#1f1b16]/25 bg-[#1f1b16] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#f5efe4] transition-colors hover:bg-[#3a3128]"
                >
                  {guardadoTransversal ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Síntesis guardada</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      <span>Guardar síntesis</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Pie del modal */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1f1b16]/14 bg-[#ede5d6] px-6 py-4">
          {!confirmandoBorrado ? (
            <button
              type="button"
              onClick={() => setConfirmandoBorrado(true)}
              disabled={!hayAlgunaRespuesta}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#1f1b16]/18 bg-[#f8f4ec] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#595045] transition-colors hover:border-[#a94d32]/60 hover:text-[#8b3820] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Limpiar respuestas y reiniciar recorrido</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] text-[#8b3820]">
                ¿Borrar todas las reflexiones guardadas?
              </span>
              <button
                type="button"
                onClick={handleConfirmarLimpieza}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#a94d32] bg-[#a94d32] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#f8f4ec] hover:bg-[#8b3820]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Sí, limpiar todo</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmandoBorrado(false)}
                className="cursor-pointer rounded-lg border border-[#1f1b16]/20 bg-[#f8f4ec] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#3d352c]"
              >
                Cancelar
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onCerrar}
            className="cursor-pointer rounded-lg border border-[#1f1b16]/25 bg-[#f8f4ec] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#1f1b16] transition-colors hover:bg-[#1f1b16] hover:text-[#f5efe4]"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
