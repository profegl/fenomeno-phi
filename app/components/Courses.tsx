export default function Courses() {
  return (
    <section className="courses" id="cursos">
      <p className="courses-label">PROGRAMAS</p>

      <h2 className="courses-title">
        Nuestros <span>Cursos</span>
      </h2>

      <p className="courses-description">
        Programas diseñados especialmente para cada etapa de desarrollo,
        desde los más pequeños hasta adolescentes preparándose para el futuro.
      </p>

      <div className="courses-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* CARD DESTACADA A LO LARGO (ESCUELITA DE VERANO) */}
<div
  style={{ maxWidth: '100%', width: '100%' }}
  className="course-card col-span-full flex flex-col md:flex-row overflow-hidden mb-2"
>
  <div
    style={{ width: '100%' }}
    className="course-top blue md:w-1/3 md:shrink-0 flex flex-col justify-between"
  >
    <div className="flex items-center justify-between">
      <div className="course-icon">🤖</div>
      <span className="age-badge">7-15 años</span>
    </div>
    {/* Título agrandado */}
    <h3 className="mt-4 text-2xl sm:text-3xl font-bold leading-snug text-center">
      Escuelita de robótica de verano
    </h3>
  </div>

  <div
    style={{ width: '100%' }}
    className="course-body md:w-2/3 flex flex-col md:flex-row items-center justify-center gap-6"
  >
    {/* Columna izquierda: bajada grande + resto del texto centrado */}
    <div className="flex-1 flex flex-col items-center text-center justify-center w-full space-y-4">
      {/* Bajada agrandada */}
      <p className="text-lg sm:text-xl font-medium leading-relaxed max-w-xl">
        Vení a divertirte aprendiendo programación, robótica e IA.
      </p>

      <div className="tags justify-center">
        <span>Robótica</span>
        <span>Programación</span>
        <span>STEAM</span>
      </div>

      <div className="course-info justify-center">
        <span>⏱ ENERO - FEBRERO, comenzamos el 9/1. Sábados de 17 a 19hs</span>
        <span>🌐 Presencial - Casa Suiza - David Luque 42, Barrio General Paz</span>
      </div>

      <img id="escuela" src="/assets/img/banner-whatsapp-escuelita.png"></img>

      <a
        href="https://wa.me/5493517583697"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-gradient blue-btn text-center inline-block mt-2"
      >
        Más información
      </a>
    </div>

    {/* Columna derecha: video */}
    <div className="w-full md:w-64 lg:w-80 shrink-0">
      {/*<video
        src="/assets/img/escuelita.mp4"
        controls
        autoPlay
        muted
        loop
        playsInline
        className="w-full rounded-xl object-cover max-h-64"
      />*/}
      
    </div>
  </div>
</div>

        {/* CARD 1: TALLER DE ROBÓTICA ONLINE */}
        <div className="course-card">
          <div className="course-top pink-btn">
            <div className="course-icon">🤖 🦾</div>
            <span className="age-badge">6-17 años</span>
            <h3>Taller de Robótica Online</h3>
          </div>

          <div className="course-body">
            <p>
              Introducción al mundo de la robótica con Arduino. Programación y videojuegos con Scratch y Python básico.
              Electrónica básica, armado de circuitos y su programación.
            </p>

            <div className="tags">
              <span>Robótica</span>
              <span>Pensamiento lógico</span>
              <span>Arduino</span>
            </div>

            <div className="course-info">
              <img src="/assets/img/online.jpg" alt="Taller de Robótica Online" />
            </div>

            <a
              href="https://wa.me/5493517583697"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient pink-btn text-center block"
            >
              Más información
            </a>
          </div>
        </div>

        {/* CARD 2: PROGRAMACIÓN WEB */}
        <div className="course-card">
          <div className="course-top purple">
            <div className="course-icon">💻 👩🏻‍💻</div>
            <span className="age-badge">12-17 años</span>
            <h3>Programación Web para principiantes</h3>
          </div>

          <div className="course-body">
            <p>
              Programación de páginas web con HTML, CSS y JS. Páginas estáticas y animaciones. GitHub y deploy. Práctica con ejemplos.
            </p>

            <div className="tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JAVASCRIPT</span>
            </div>

            <div className="course-info">
              <img src="/assets/img/web.jpg" alt="Programación Web para principiantes" />
            </div>

            <a
              href="https://wa.me/5493517583697"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient purple-btn text-center block"
            >
              Más información
            </a>
          </div>
        </div>

        {/* CARD 3: CHARLA DOCENTES */}
        <div className="course-card">
          <div className="course-top blue">
            <div className="course-icon">🧠</div>
            <span className="age-badge">Docentes</span>
            <h3>Charla: Robótica en el aula</h3>
          </div>

          <div className="course-body">
            <p>
              Exposición y charla sobre el uso de la robótica en el aula. Implementación de un proyecto interdisciplinas:
              Lengua y Tecnología.
            </p>

            <div className="tags">
              <span>Robótica</span>
              <span>Interdisciplinas</span>
              <span>Tecnología</span>
            </div>

            <div className="course-info">
              <img src="/assets/img/phi_6.jpg" alt="Charla Robótica en el aula" />
            </div>

            <a
              href="https://wa.me/5493517583697"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient blue text-center block"
            >
              PRÓXIMAMENTE
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}