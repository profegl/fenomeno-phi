import React, { useState, useEffect } from 'react';

interface RecursoAdviento {
  dia: number;
  tipo: string;
  icono: string;
  titulo: string;
  descripcion: string;
  url: string;
}

const RECURSOS_ADVIENTO: RecursoAdviento[] = [
  { dia: 1, tipo: 'Simulador', icono: '⚡', titulo: 'Encendé tu primer LED virtual', descripcion: 'Armá un circuito básico sin quemar nada (solo presioná en simular y en iniciar simulación).', url: 'https://www.tinkercad.com/things/hOJqHVSjGyd-encender-y-apagar-un-led-con-arduino' },
  { dia: 2, tipo: 'Juego', icono: '🕹️', titulo: 'Laberinto lógico', descripcion: 'Ayudá a la personita a salir usando bloques.', url: 'https://blockly.games/maze?lang=es' },
  { dia: 3, tipo: 'Desafío', icono: '📄', titulo: 'Pajarito en apuros', descripcion: 'Ayudá al pequeño pajarito a llegar a su nido', url: 'https://blockly.games/bird?lang=es&level=1' },
  { dia: 4, tipo: 'Música', icono: '🎵', titulo: 'Música con Google', descripcion: 'Probá este piano virtual y crea tu música.', url: 'https://musiclab.chromeexperiments.com/Shared-Piano/#NbF37YBG7' },
  { dia: 5, tipo: 'Video', icono: '🎬', titulo: '¿Qué es programar?', descripcion: 'Video corto para entender que es programar (de paso practicas inglés)', url: 'https://youtu.be/8NEzQBGQVzk?si=HzPZb2d6ZwpombeX' },
  { dia: 6, tipo: 'Simulador', icono: '🤖', titulo: 'Tu primer código en Makecode', descripcion: 'Programá un juego retro y divertite con el topo', url: 'https://arcade.makecode.com/--skillmap#mole' },
  { dia: 7, tipo: 'Juego', icono: '🧩', titulo: '¿Un clasico de la hora del código?', descripcion: 'Ayudá a Angry Birds en este laberinto', url: 'https://studio.code.org/es/hoc/1' },
  { dia: 8, tipo: 'Desafío PDF', icono: '📄', titulo: 'Reto de Componentes #1', descripcion: '¿De qué depende la resistencia de un alambre?', url: 'https://phet.colorado.edu/sims/html/resistance-in-a-wire/latest/resistance-in-a-wire_all.html?locale=es' },
  { dia: 9, tipo: 'Juego', icono: '🚀', titulo: 'Divertite en el espacio', descripcion: 'Probá este juego y convertite en el mejor de la galaxia', url: 'https://scratch.mit.edu/projects/96966644/' },
  { dia: 10, tipo: 'IA', icono: '🧠', titulo: 'NO dejes que se caigan las pelotas', descripcion: 'Usá tu cámara y probá este juego', url: 'https://scratch.mit.edu/projects/97874470/' },
  { dia: 11, tipo: 'Juego', icono: '🎬', titulo: 'Se Franco por un ratito', descripcion: 'Juga una carrera para terminar la semana.', url: 'https://librecorsa.org/play' },
  { dia: 12, tipo: 'Juega con Tensor', icono: '📄', titulo: 'Tensor y Papá Noel', descripcion: 'Tensor es el robot de aprendizaje automático que ayuda a Papá Noel con las cartas que recibe de niños de todo el mundo. ', url: 'https://santatracker.google.com/speedsketch.html' },
  { dia: 13, tipo: 'Simulador', icono: '💡', titulo: 'Semáforo con Arduino', descripcion: 'Probá la simulación y fijate en tiempos de luz roja, amarilla y verde, ¿Así funciona un semáforo real?', url: 'https://www.tinkercad.com/things/gVLIrrpcSG2-semaforo' },
  { dia: 14, tipo: 'Juego', icono: '🎨', titulo: 'Dibujá con algoritmos', descripcion: 'Creá figuras geométricas programando.', url: 'https://blockly.games/turtle?lang=es' },
  { dia: 15, tipo: 'Música', icono: '🎧', titulo: 'Beats con código', descripcion: 'Creá tu propia pista musical programando.', url: 'https://earsketch.gatech.edu/' },
  { dia: 16, tipo: 'Desafío navideño', icono: '📄', titulo: 'Reto de envoltorios', descripcion: '¡Se acerca navidad! Armá paquetes al ritmo de la música, te animas?', url: 'https://santatracker.google.com/wrapbattle.html' },
  { dia: 17, tipo: 'Juego', icono: '👾', titulo: 'Creá tu personaje retro', descripcion: 'Diseñá un sprite en pixel art.', url: 'https://www.piskelapp.com/' },
  { dia: 18, tipo: 'Video', icono: '🎬', titulo: 'Aprender de los errores', descripcion: 'Te invitamos a ver este breve video: Beta está en su taller probando y probando. Pero nada funciona. Y la frustración va creciendo. 🛩️', url: 'https://youtu.be/1lSVrx2Misk?si=cn307aGRt7pGiDgq' },
  { dia: 19, tipo: 'Aventura', icono: '🌡️', titulo: 'Programá una aventura', descripcion: 'Programá una aventura paso a paso en makecode Arcade.', url: 'https://arcade.makecode.com/--skillmap#adventure' },
  { dia: 20, tipo: 'Desafío', icono: '📄', titulo: 'Pequeño robot', descripcion: 'Un robot simple, te animas a armarlo?', url: 'https://youtu.be/e4fZhCveKUw?si=rJrZb1DSI5eU8cww' },
  { dia: 21, tipo: 'Juego', icono: '🏆', titulo: 'Trivia Tecnológica', descripcion: 'Poné a prueba cuánto sabés de robótica.', url: 'https://es.educaplay.com/recursos-educativos/26299610-trivia_tecnologica.html' },
  { dia: 22, tipo: 'IA', icono: '🖌️', titulo: 'Arte + Inteligencia Artificial', descripcion: 'Explorá cómo la IA interpreta dibujos.', url: 'https://quickdraw.withgoogle.com/' },
  { dia: 23, tipo: 'Video', icono: '🎬', titulo: 'Ayudá al Pinguino a recolectar regalos', descripcion: '¡No te caigas del hielo!', url: 'https://santatracker.google.com/penguindash.html' },
  { dia: 24, tipo: 'LLegó Navidad!', icono: '🎁', titulo: '¡Felices fiestas!', descripcion: 'Deseamos que pases una fiestas con mucho paz y amor. Te invitamos a conocer los cursos disponibles para 2027', url: 'https://fenomeno-phi.vercel.app/#cursos' },
];

function EstrellaFugaz({ espejo = false }: { espejo?: boolean }) {
  return (
    <svg
      viewBox="0 0 140 60"
      width="115"
      height="50"
      style={{
        transform: espejo ? 'scaleX(-1) rotate(-6deg)' : 'rotate(-6deg)',
        filter: 'drop-shadow(0 0 8px rgba(251, 191, 36, 0.55))',
      }}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 48 C48 34, 82 20, 118 10"
        stroke="#fcd34d"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="3 6"
      />
      <path
        d="M42 40 C70 28, 96 18, 122 10"
        stroke="#fde68a"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M122 3 L124.5 8 L130 10 L124.5 12 L122 17 L119.5 12 L114 10 L119.5 8 Z"
        fill="#fef08a"
      />
    </svg>
  );
}

function RenoDecorativo({ espejo = false }: { espejo?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 130"
      width="96"
      height="106"
      style={{
        transform: espejo ? 'scaleX(-1)' : 'none',
        filter: 'drop-shadow(0 0 10px rgba(253, 230, 138, 0.3))',
      }}
      fill="none"
      stroke="#fde68a"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Cuernos */}
      <path d="M40 36 C34 22, 24 18, 20 22" />
      <path d="M32 26 C32 16, 38 11, 42 12" />
      <path d="M80 36 C86 22, 96 18, 100 22" />
      <path d="M88 26 C88 16, 82 11, 78 12" />
      {/* Orejas */}
      <ellipse cx="42" cy="44" rx="9" ry="4.5" transform="rotate(-20 42 44)" />
      <ellipse cx="78" cy="44" rx="9" ry="4.5" transform="rotate(20 78 44)" />
      {/* Cabeza */}
      <path d="M44 40 C48 32, 72 32, 76 40 C80 54, 72 72, 60 72 C48 72, 40 54, 44 40 Z" />
      {/* Ojos y nariz roja */}
      <circle cx="53" cy="50" r="2.2" fill="#fde68a" />
      <circle cx="67" cy="50" r="2.2" fill="#fde68a" />
      <circle cx="60" cy="58" r="4" fill="#fb7185" stroke="#fb7185" />
      {/* Bufanda */}
      <path d="M47 72 Q60 79 73 72" stroke="#34d399" strokeWidth="4" />
      {/* Cuerpo y patitas */}
      <path d="M43 76 L37 112 M77 76 L83 112 M50 112 L50 124 M70 112 L70 124" />
      <path d="M42 78 C38 94, 42 108, 52 112 L68 112 C78 108, 82 94, 78 78" />
    </svg>
  );
}

export default function Calendario() {
  const [abiertas, setAbiertas] = useState<number[]>([]);
  const [modoPrueba, setModoPrueba] = useState<boolean>(false);

  const hoy = new Date();
  const mesActual = hoy.getMonth(); // 11 = Diciembre
  const diaActual = hoy.getDate();

  const estaHabilitado = (dia: number): boolean => {
    if (modoPrueba) return true;
    return mesActual === 11 && dia <= diaActual;
  };

  const toggleTarjeta = (dia: number) => {
    if (!estaHabilitado(dia)) return;

    setAbiertas((prev) =>
      prev.includes(dia) ? prev.filter((d) => d !== dia) : [...prev, dia]
    );
  };

  return (
    <section
      style={{
        background: 'radial-gradient(circle at top, #0f4c3a 0%, #072920 55%, #041913 100%)',
        paddingTop: '124px',
        paddingBottom: '88px',
        position: 'relative',
        minHeight: '100vh',
        color: '#ffffff',
      }}
      className="px-4 sm:px-8"
    >
      {/* Decorativo izquierdo */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '14px',
          top: '130px',
          bottom: '36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          pointerEvents: 'none',
          zIndex: 30,
        }}
      >
        <EstrellaFugaz />
        <RenoDecorativo />
      </div>

      {/* Decorativo derecho */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          right: '14px',
          top: '130px',
          bottom: '36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          pointerEvents: 'none',
          zIndex: 30,
        }}
      >
        <EstrellaFugaz espejo />
        <RenoDecorativo espejo />
      </div>

      <div style={{ position: 'relative', zIndex: 10 }} className="max-w-5xl mx-auto">
        {/* Encabezado */}
        <div className="text-center mb-16 space-y-5">
          <span className="inline-block py-1.5 px-4 rounded-full bg-emerald-400/15 border border-emerald-300/35 text-emerald-200 text-sm font-medium tracking-wide">
            🎄 Edición Especial Diciembre • Fenómeno Phi
          </span>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Calendario de Adviento{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-emerald-300 to-cyan-300">
              Tech
            </span>
          </h1>

          <p className="text-emerald-100/85 max-w-2xl mx-auto text-lg leading-relaxed">
            Cada día de diciembre se desbloquea una sorpresa nueva: simuladores, desafíos de circuitos, juegos de lógica y recursos para crear sin parar.
          </p>

          {/*<div className="pt-2">
            <button
              type="button"
              onClick={() => setModoPrueba(!modoPrueba)}
              style={{
                backgroundColor: '#064e3b',
                color: '#fef08a',
                border: '1px solid rgba(251, 191, 36, 0.5)',
              }}
              className="text-xs px-4 py-2 rounded-lg hover:brightness-110 transition cursor-pointer"
            >
              {modoPrueba
                ? '🔒 Volver a bloqueo por fecha real'
                : '👁️ Modo vista previa (probar todas las tarjetas)'}
            </button>
          </div>*/}
        </div>

        {/* Grilla de 24 días */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {RECURSOS_ADVIENTO.map((item) => {
            const habilitado = estaHabilitado(item.dia);
            const girada = abiertas.includes(item.dia);

            return (
              <div
                key={item.dia}
                onClick={() => toggleTarjeta(item.dia)}
                className={`relative h-64 w-full [perspective:1000px] ${
                  habilitado ? 'cursor-pointer' : 'cursor-not-allowed opacity-75'
                }`}
              >
                <div
                  className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                    girada ? '[transform:rotateY(180deg)]' : ''
                  }`}
                >
                  {/* FRENTE */}
                  <div
                    className={`absolute inset-0 h-full w-full rounded-2xl p-5 flex flex-col items-center justify-between border [backface-visibility:hidden] shadow-lg ${
                      habilitado
                        ? 'bg-gradient-to-br from-emerald-800/80 to-teal-950/90 border-amber-300/50 hover:border-amber-300 hover:shadow-amber-300/15'
                        : 'bg-emerald-950/55 border-emerald-800/60'
                    }`}
                  >
                    <div className="w-full flex justify-between items-center text-xs font-semibold">
                      <span className={habilitado ? 'text-amber-300' : 'text-emerald-400/60'}>
                        {habilitado ? 'DISPONIBLE' : 'BLOQUEADO'}
                      </span>
                      <span>{habilitado ? '✨' : '🔒'}</span>
                    </div>

                    <div className="text-5xl font-black tracking-tighter text-white">
                      {item.dia}
                    </div>

                    <div className="text-xs text-center text-emerald-100/80 leading-relaxed">
                      {habilitado ? 'Tocá para girar' : `Abre el ${item.dia}/12`}
                    </div>
                  </div>

                  {/* DORSO */}
                  <div className="absolute inset-0 h-full w-full rounded-2xl p-4 bg-gradient-to-br from-teal-900 to-emerald-950 border border-amber-300/70 flex flex-col justify-between text-center [transform:rotateY(180deg)] [backface-visibility:hidden] shadow-xl">
                    <div className="space-y-2">
                      <span className="inline-block text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-amber-300/20 text-amber-200">
                        Día {item.dia} • {item.tipo}
                      </span>
                      <div className="text-2xl">{item.icono}</div>
                      <h3 className="text-sm font-bold text-white leading-snug">
                        {item.titulo}
                      </h3>
                      <p className="text-xs text-emerald-100/85 leading-relaxed line-clamp-3">
                        {item.descripcion}
                      </p>
                    </div>

                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e: React.MouseEvent<HTMLAnchorElement>) => e.stopPropagation()}
                      className="w-full py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs transition shadow-md"
                    >
                      Abrir recurso ↗
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pie */}
        <div className="mt-20 p-8 rounded-2xl bg-emerald-950/75 border border-emerald-700/50 text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold leading-snug">¿Te gustaron los desafíos?</h2>
          <p className="text-emerald-100/85 text-sm sm:text-base leading-relaxed">
            En Fenómeno Phi acompañamos a chicos y adolescentes de 7 a 17 años a pasar de usar tecnología a crearla.
          </p>
          <div className="pt-2">
            <a
              href="/#cursos"
              className="inline-block py-3 px-6 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 text-emerald-950 font-bold text-sm hover:opacity-90 transition"
            >
              Conocer nuestros talleres
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}