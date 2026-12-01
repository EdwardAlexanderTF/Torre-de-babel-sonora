import { useEffect, useState } from 'react';
import { ArrowLeft, BookMarked, BookOpen, X } from 'lucide-react';
import { CASOS } from './data/casos';
import TorreBabel from './components/TorreBabel';
import PasilloCaso from './components/PasilloCaso';
import BitacoraFinal from './components/BitacoraFinal';

const STORAGE_KEY = 'babel_sonora_reflexiones_v1';

export default function App() {
  const [vista, setVista] = useState('torre'); // 'torre' (exterior 3D) | 'pasillo' (interior 3D)
  const [saliendoPasillo, setSaliendoPasillo] = useState(false);
  const [casoActivoId, setCasoActivoId] = useState(CASOS[0].id);
  const [mostrarManifiesto, setMostrarManifiesto] = useState(false);
  const [mostrarBitacora, setMostrarBitacora] = useState(false);

  const [reflexiones, setReflexiones] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reflexiones));
    } catch {
      // ignorar errores de cuota en storage
    }
  }, [reflexiones]);

  const indiceActual = CASOS.findIndex((c) => c.id === casoActivoId);
  const casoActual = CASOS[indiceActual] || CASOS[0];
  const casoAnterior = indiceActual > 0 ? CASOS[indiceActual - 1] : null;
  const casoSiguiente = indiceActual < CASOS.length - 1 ? CASOS[indiceActual + 1] : null;

  const handleEntrarDesdeTorre = (id) => {
    setCasoActivoId(id);
    setSaliendoPasillo(false);
    setVista('pasillo');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleVolverATorre = () => {
    if (vista === 'torre' || saliendoPasillo) return;
    setSaliendoPasillo(true);
    setTimeout(() => {
      setVista('torre');
      setSaliendoPasillo(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 300);
  };

  const handleSeleccionarCaso = (id) => {
    setCasoActivoId(id);
    setVista('pasillo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGuardarReflexion = (clave, texto) => {
    setReflexiones((prev) => ({ ...prev, [clave]: texto }));
  };

  const handleLimpiarReflexiones = () => {
    setReflexiones({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignorar errores de storage
    }
  };

  const totalReflexiones = CASOS.filter((c) => Boolean(reflexiones[c.id]?.trim())).length;

  return (
    <div className="babel-paper-grid min-h-screen text-[#1f1b16]">
      {/* Cabecera editorial sobria de archivo físico */}
      <header className="sticky top-0 z-30 border-b border-[#1f1b16]/15 bg-[#f2ece1]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5">
            {/* Emblema geométrico de la Torre con pentagrama */}
            <button
              type="button"
              onClick={handleVolverATorre}
              title="Ir a la vista exterior 3D de la Torre"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#1f1b16]/20 bg-[#f8f4ec] transition-colors hover:border-[#a94d32]"
            >
              <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                <rect x="7" y="28" width="26" height="5" rx="0.8" stroke="#1f1b16" strokeWidth="1.3" />
                <rect x="10" y="21" width="20" height="5" rx="0.8" stroke="#3f6b5e" strokeWidth="1.3" />
                <rect x="13" y="14" width="14" height="5" rx="0.8" stroke="#a94d32" strokeWidth="1.3" />
                <line x1="6" y1="24" x2="34" y2="22" stroke="#1f1b16" strokeWidth="0.8" strokeOpacity="0.45" />
                <line x1="8" y1="18" x2="32" y2="16" stroke="#1f1b16" strokeWidth="0.8" strokeOpacity="0.45" />
              </svg>
            </button>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7d7265]">
                Archivo Interactivo 3D · Identidad y Música
              </p>
              <h1 className="font-serif text-2xl font-medium tracking-tight text-[#1f1b16] sm:text-[26px]">
                La Torre de Babel Sonora
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {vista === 'pasillo' && (
              <button
                type="button"
                onClick={handleVolverATorre}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#a94d32]/40 bg-[#a94d32]/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8b3820] transition-colors hover:bg-[#a94d32]/18"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Exterior 3D</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMostrarBitacora(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#3f6b5e]/40 bg-[#3f6b5e]/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#294c42] transition-colors hover:bg-[#3f6b5e]/18"
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>
                Bitácora ({totalReflexiones}/{CASOS.length})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMostrarManifiesto((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#1f1b16]/20 bg-[#f8f4ec] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#3d352c] transition-colors hover:border-[#a94d32]/60 hover:text-[#8b3820]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>La Metáfora</span>
            </button>
          </div>
        </div>

        {/* Panel desplegable de contexto curatorial y referentes bibliográficos */}
        {mostrarManifiesto && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-[#1f1b16]/14 bg-[#f7f2e8]">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
              <div className="max-w-4xl space-y-5">
                <div className="space-y-2.5 text-sm leading-relaxed text-[#4a4137]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#a94d32]">
                    Nota Curatorial · La Metáfora de Babel
                  </p>
                  <p className="font-serif text-xl italic text-[#1f1b16]">
                    «Una misma biografía escuchada en tres lenguas que nunca coinciden por completo.»
                  </p>
                  <p>
                    En cada umbral de esta torre habita un sujeto representado a través de tres
                    objetos simbólicos y tres piezas sonoras: su propia elección musical y memoria
                    íntima (<span className="font-bold text-[#c81e1e]">Sujeto</span>), la
                    traducción estética de un compositor humano (
                    <span className="font-bold text-[#047857]">Compositor</span>) y la síntesis
                    estadística generada por inteligencia artificial (
                    <span className="font-bold text-[#1d4ed8]">IA</span>).
                  </p>
                  <p className="text-[#595045]">
                    El propósito no es decidir cuál versión es «correcta», sino habitar la fricción
                    entre ellas: aquello que se gana, se desplaza o se pierde cuando traducimos una
                    identidad a sonido.
                  </p>
                </div>

                {/* Referentes conceptuales y bibliografía (APA 7.ª ed.) */}
                <div className="rounded-lg border border-[#1f1b16]/14 bg-[#efe8da] p-4 sm:p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8b3820]">
                    Referentes conceptuales y bibliografía
                  </p>
                  <p className="mt-1 text-xs text-[#595045]">
                    Las interpretaciones, tensiones críticas y preguntas de cada pasillo dialogan
                    con los siguientes referentes:
                  </p>

                  <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-[#3d352c] sm:text-[13px]">
                    <li className="pl-5 -indent-5">
                      Larrosa, J. (2001). Dar la palabra. Notas para una dialógica de la
                      transmisión. En J. Larrosa y C. Skliar (Eds.),{' '}
                      <em className="text-[#1f1b16]">
                        Habitantes de Babel: Políticas y poéticas de la diferencia
                      </em>{' '}
                      (pp. 411–432). Laertes.
                    </li>
                    <li className="pl-5 -indent-5">
                      Larrosa, J., y Skliar, C. (2001). Babilonios somos. A modo de presentación. En
                      J. Larrosa y C. Skliar (Eds.),{' '}
                      <em className="text-[#1f1b16]">
                        Habitantes de Babel: Políticas y poéticas de la diferencia
                      </em>{' '}
                      (pp. 11–43). Laertes.
                    </li>
                    <li className="pl-5 -indent-5">
                      Nussbaum, M. C. (2005). La imaginación narrativa. En{' '}
                      <em className="text-[#1f1b16]">
                        El cultivo de la humanidad: Una defensa clásica de la reforma en la
                        educación liberal
                      </em>
                      . Paidós.
                    </li>
                    <li className="pl-5 -indent-5">
                      Sigman, M., y Bilinkis, S. (2023).{' '}
                      <em className="text-[#1f1b16]">
                        Artificial: La nueva inteligencia y el contorno de lo humano
                      </em>
                      . Debate.
                    </li>
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMostrarManifiesto(false)}
                aria-label="Cerrar explicación"
                className="self-start cursor-pointer rounded-lg border border-[#1f1b16]/18 bg-[#f8f4ec] p-2 text-[#595045] hover:border-[#1f1b16]/40 hover:text-[#1f1b16]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Pantalla principal: Exterior 3D de la Torre de Babel */}
      {vista === 'torre' ? (
        <main className="animate-umbral-enter">
          <TorreBabel
            casos={CASOS}
            reflexiones={reflexiones}
            onEntrarCaso={handleEntrarDesdeTorre}
            onAbrirManifiesto={() => setMostrarManifiesto(true)}
            onAbrirBitacora={() => setMostrarBitacora(true)}
          />
        </main>
      ) : (
        /* Vista interior 3D: Pasillo del caso con 3 pedestales físicos y mural */
        <main
          className={`transition-all duration-300 ${
            saliendoPasillo ? 'scale-[0.985] opacity-0' : 'animate-umbral-enter'
          }`}
        >
          <PasilloCaso
            key={casoActual.id}
            caso={casoActual}
            indiceActual={indiceActual}
            totalCasos={CASOS.length}
            casoAnterior={casoAnterior}
            casoSiguiente={casoSiguiente}
            reflexionGuardada={reflexiones[casoActual.id] || ''}
            onGuardarReflexion={handleGuardarReflexion}
            onVolverTorre={handleVolverATorre}
            onCambiarCaso={handleSeleccionarCaso}
            onAbrirBitacora={() => setMostrarBitacora(true)}
          />
        </main>
      )}

      {/* Modal: Muro de Síntesis / Bitácora Final de la Torre */}
      <BitacoraFinal
        abierto={mostrarBitacora}
        onCerrar={() => setMostrarBitacora(false)}
        casos={CASOS}
        reflexiones={reflexiones}
        onGuardarReflexion={handleGuardarReflexion}
        onLimpiarTodo={handleLimpiarReflexiones}
        onIrACaso={handleSeleccionarCaso}
      />
    </div>
  );
}
