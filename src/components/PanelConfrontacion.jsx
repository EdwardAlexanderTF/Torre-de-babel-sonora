import { useState } from 'react';
import { MessageSquareQuote, Sparkles, Save, Check } from 'lucide-react';

export default function PanelConfrontacion({
  caso,
  reflexionGuardada = '',
  onGuardarReflexion,
}) {
  const [borrador, setBorrador] = useState(reflexionGuardada);
  const [recienGuardado, setRecienGuardado] = useState(false);

  const [ultimoCasoId, setUltimoCasoId] = useState(caso.id);
  if (caso.id !== ultimoCasoId) {
    setUltimoCasoId(caso.id);
    setBorrador(reflexionGuardada);
    setRecienGuardado(false);
  }

  const handleGuardar = (e) => {
    e.preventDefault();
    onGuardarReflexion(caso.id, borrador);
    setRecienGuardado(true);
    setTimeout(() => setRecienGuardado(false), 2200);
  };

  return (
    <section
      aria-labelledby="titulo-confrontacion"
      className="archivo-card rounded-xl p-6 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#a94d32]">
          <MessageSquareQuote className="h-4 w-4" />
          <span id="titulo-confrontacion">Pregunta para quien escucha</span>
        </div>
        <span className="font-mono text-[11px] text-[#7d7265]">
          {caso.nivelTorre} · {caso.seudonimo}
        </span>
      </div>

      <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#1f1b16] sm:text-3xl">
        {caso.preguntaConfrontacion}
      </h3>

      {/* Síntesis de los 3 objetos en disputa */}
      <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-lg border border-[#c81e1e]/45 bg-[#fdf3f2] px-3.5 py-2.5">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#c81e1e]">
            Sujeto
          </p>
          <p className="mt-0.5 text-xs font-semibold text-[#1f1b16]">
            {caso.objetoSujeto.nombreObjeto}
          </p>
        </div>
        <div className="rounded-lg border border-[#047857]/45 bg-[#eff9f4] px-3.5 py-2.5">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#047857]">
            Compositor
          </p>
          <p className="mt-0.5 text-xs font-semibold text-[#1f1b16]">
            {caso.objetoCompositor.nombreObjeto}
          </p>
        </div>
        <div className="rounded-lg border border-[#1d4ed8]/45 bg-[#eff4ff] px-3.5 py-2.5">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#1d4ed8]">
            IA
          </p>
          <p className="mt-0.5 text-xs font-semibold text-[#1f1b16]">
            {caso.objetoIA.nombreObjeto}
          </p>
        </div>
      </div>

      {/* Bitácora del visitante */}
      <form onSubmit={handleGuardar} className="mt-5">
        <label
          htmlFor={`reflexion-${caso.id}`}
          className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#595045]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#a94d32]" />
          <span>Deja tu nota en la bitácora del umbral (se guarda localmente)</span>
        </label>
        <textarea
          id={`reflexion-${caso.id}`}
          rows={3}
          value={borrador}
          onChange={(e) => setBorrador(e.target.value)}
          placeholder="¿Qué escuchas que las otras dos visiones omiten o transforman? Escribe aquí tu lectura..."
          className="w-full rounded-lg border border-[#1f1b16]/18 bg-[#fcfaf5] px-4 py-3 text-sm text-[#1f1b16] placeholder:text-[#9a8f7f] focus:border-[#a94d32]/65 focus:outline-none"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#7d7265]">
            Tus anotaciones te acompañan mientras asciendes por los tres umbrales.
          </p>
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#1f1b16]/25 bg-[#1f1b16] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-[#f5efe4] transition-colors hover:bg-[#3a3128]"
          >
            {recienGuardado ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Nota guardada</span>
              </>
            ) : (
              <>
                <Save className="h-3.5 w-3.5" />
                <span>Registrar nota</span>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
