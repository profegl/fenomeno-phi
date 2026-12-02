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
  { dia: 3, tipo: 'Desafío', icono: '📄', titulo: 'Astronauta a la deriva', descripcion: 'Ayudá al pequeño astronauta a llegar a su base', url: 'https://blockly.games/maze?lang=es&level=10&skin=1' },
  { dia: 4, tipo: 'Música', icono: '🎵', titulo: 'Música con Google', descripcion: 'Probá este piano virtual y crea tu música.', url: 'https://musiclab.chromeexperiments.com/Shared-Piano/#NbF37YBG7' },
  { dia: 5, tipo: 'Video', icono: '🎬', titulo: '¿Qué es programar?', descripcion: 'Video corto para entender que es programar (de paso practicas inglés', url: 'https://youtu.be/8NEzQBGQVzk?si=HzPZb2d6ZwpombeX' },
  { dia: 6, tipo: 'Simulador', icono: '🤖', titulo: 'Tu primer código en Micro:bit', descripcion: 'Programá un corazón latiendo en pantalla.', url: 'https://makecode.microbit.org/' },
  { dia: 7, tipo: 'Juego', icono: '🧩', titulo: 'Acertijo Binario', descripcion: 'Descifrá el mensaje secreto en 0 y 1.', url: 'https://studio.code.org/' },
  { dia: 8, tipo: 'Desafío PDF', icono: '📄', titulo: 'Reto de Circuitos #2', descripcion: 'Desafío nivel 2: resistencias y pulsadores.', url: 'https://drive.google.com/' },
  { dia: 9, tipo: 'Juego', icono: '🚀', titulo: 'Esquivá asteroides con código', descripcion: 'Modificá la velocidad de la nave.', url: 'https://scratch.mit.edu/' },
  { dia: 10, tipo: 'IA', icono: '🧠', titulo: 'Entrená una IA con tu cámara', descripcion: 'Enseñale a la compu a reconocer gestos.', url: 'https://teachablemachine.withgoogle.com/' },
  { dia: 11, tipo: 'Video', icono: '🎬', titulo: 'Robots en la vida real', descripcion: 'Mirá cómo se construye un brazo robótico.', url: 'https://www.youtube.com/' },
  { dia: 12, tipo: 'Desafío PDF', icono: '📄', titulo: 'Guía de Componentes', descripcion: 'Lámina descargable para identificar piezas.', url: 'https://drive.google.com/' },
  { dia: 13, tipo: 'Simulador', icono: '💡', titulo: 'Semáforo con Arduino', descripcion: 'Simulá los tiempos de luz roja, amarilla y verde.', url: 'https://www.tinkercad.com/' },
  { dia: 14, tipo: 'Juego', icono: '🎨', titulo: 'Dibujá con algoritmos', descripcion: 'Creá figuras geométricas programando.', url: 'https://blockly.games/turtle?lang=es' },
  { dia: 15, tipo: 'Música', icono: '🎧', titulo: 'Beats con código', descripcion: 'Creá tu propia pista musical programando.', url: 'https://earsketch.gatech.edu/' },
  { dia: 16, tipo: 'Desafío PDF', icono: '📄', titulo: 'Reto de Circuitos #3', descripcion: '¡El desafío del buzzer y sonidos!', url: 'https://drive.google.com/' },
  { dia: 17, tipo: 'Juego', icono: '👾', titulo: 'Creá tu personaje retro', descripcion: 'Diseñá un sprite en pixel art.', url: 'https://www.piskelapp.com/' },
  { dia: 18, tipo: 'Video', icono: '🎬', titulo: 'Errores famosos en la historia tech', descripcion: 'Por qué equivocarse es clave en ciencia.', url: 'https://www.youtube.com/' },
  { dia: 19, tipo: 'Simulador', icono: '🌡️', titulo: 'Sensor de temperatura virtual', descripcion: 'Programá una alarma si hace mucho calor.', url: 'https://makecode.microbit.org/' },
  { dia: 20, tipo: 'Desafío PDF', icono: '📄', titulo: 'Misión Secreta STEAM', descripcion: 'Un proyecto para armar con materiales de casa.', url: 'https://drive.google.com/' },
  { dia: 21, tipo: 'Juego', icono: '🏆', titulo: 'Trivia Tecnológica', descripcion: 'Poné a prueba cuánto sabés de robótica.', url: 'https://scratch.mit.edu/' },
  { dia: 22, tipo: 'IA', icono: '🖌️', titulo: 'Arte + Inteligencia Artificial', descripcion: 'Explorá cómo la IA interpreta dibujos.', url: 'https://quickdraw.withgoogle.com/' },
  { dia: 23, tipo: 'Video', icono: '🎬', titulo: 'Mensaje especial de Fenómeno Phi', descripcion: '¡Un saludo antes de Nochebuena!', url: 'https://www.youtube.com/' },
  { dia: 24, tipo: 'Sorpresa', icono: '🎁', titulo: 'Diploma + Regalo Navideño', descripcion: 'Descargá tu certificado de Creador Tech.', url: 'https://drive.google.com/' },
];

export default function Calendario() {
  const [abiertas, setAbiertas] = useState<number[]>([]);
  const [modoPrueba, setModoPrueba] = useState<boolean>(false);

  const hoy = new Date();
  const mesActual = hoy.getMonth(); // 11 = Diciembre
  const diaActual = hoy.getDate();

  useEffect(() => {
    const guardadas = JSON.parse(localStorage.getItem('phi_adviento_abiertas') || '[]') as number[];
    setAbiertas(guardadas);
  }, []);

  const estaHabilitado = (dia: number): boolean => {
    if (modoPrueba) return true;
    return mesActual === 11 && dia <= diaActual;
  };

  const toggleTarjeta = (dia: number) => {
    if (!estaHabilitado(dia)) return;

    if (!abiertas.includes(dia)) {
      const nuevas = [...abiertas, dia];
      setAbiertas(nuevas);
      localStorage.setItem('phi_adviento_abiertas', JSON.stringify(nuevas));
    }
  };

  return (
    <section className="min-h-screen bg-[#0b0f19] text-white pt-28 sm:pt-32 pb-20 px-4 sm:px-8">
     
      <div className="max-w-6xl mx-auto " >
        
        {/* Encabezado con mayor espaciado entre líneas */}
        <div className="text-center mb-16 space-y-5 pb-18">
          <span className="inline-block py-1.5 px-4 rounded-full bg-emerald-500/10  border border-emerald-500/30 text-emerald-400 text-sm font-medium tracking-wide">
            🎄 Edición Especial Diciembre • Fenómeno Phi
          </span>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight pt-8">
            Calendario de Adviento{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Tech
            </span>
          </h1>

          <p className="text-slate-300 max-w-2xl mx-auto text-lg leading-relaxed pt-8">
            Cada día de diciembre se desbloquea una sorpresa nueva: simuladores, desafíos de circuitos, juegos de lógica y recursos para crear sin parar.
          </p>

          {/*<div className="pt-2">
            <button
              type="button"
              onClick={() => setModoPrueba(!modoPrueba)}
              className="text-xs px-4 py-2 rounded-lg bg-slate-800 border border-slate-600 text-slate-200 hover:bg-slate-700 hover:border-emerald-400 transition"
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
                  habilitado ? 'cursor-pointer' : 'cursor-not-allowed opacity-70'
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
                        ? 'bg-gradient-to-br from-slate-800/90 to-slate-900 border-emerald-500/40 hover:border-emerald-400'
                        : 'bg-slate-900/60 border-slate-800'
                    }`}
                  >
                    <div className="w-full flex justify-between items-center text-xs font-semibold">
                      <span className={habilitado ? 'text-emerald-400' : 'text-slate-500'}>
                        {habilitado ? 'DISPONIBLE' : 'BLOQUEADO'}
                      </span>
                      <span>{habilitado ? '✨' : '🔒'}</span>
                    </div>

                    <div className="text-5xl font-black tracking-tighter text-white">
                      {item.dia}
                    </div>

                    <div className="text-xs text-center text-slate-300 leading-relaxed">
                      {habilitado ? 'Tocá para abrir' : `Abre el ${item.dia}/12`}
                    </div>
                  </div>

                  {/* DORSO */}
                  <div className="absolute inset-0 h-full w-full rounded-2xl p-4 bg-gradient-to-br from-emerald-950 to-slate-900 border border-emerald-400/60 flex flex-col justify-between text-center [transform:rotateY(180deg)] [backface-visibility:hidden] shadow-xl">
                    <div className="space-y-2">
                      <span className="inline-block text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                        Día {item.dia} • {item.tipo}
                      </span>
                      <div className="text-2xl">{item.icono}</div>
                      <h3 className="text-sm font-bold text-white leading-snug">
                        {item.titulo}
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                        {item.descripcion}
                      </p>
                    </div>

                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e: React.MouseEvent<HTMLAnchorElement>) => e.stopPropagation()}
                      className="w-full py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition shadow-md"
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
        <div className="mt-20 p-8 mt-18 rounded-2xl bg-slate-900/80 border border-slate-800 text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold leading-snug">¿Te gustaron los desafíos?</h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            En Fenómeno Phi acompañamos a chicos y adolescentes de 7 a 17 años a pasar de usar tecnología a crearla.
          </p>
          <div className="pt-2">
            <a
              href="/#cursos"
              className="inline-block py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold text-sm hover:opacity-90 transition"
            >
              Conocer nuestros talleres
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}