import cover from './assets/teolana-cover.png'
import './App.css'

const amazonUrl =
  'https://www.amazon.com/dp/B0GF2D65NZ?lv=shuf&language=es&channelId=500&plpRedirect=mhFallback'

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Teolana, inicio">
          <span className="wordmark-icon" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M16 28V15m0 4-7-6m7 3 7-7m-7 12 7-2M16 16l-1-8" />
              <path d="M11 11c-2-1-3-3-2-5 3 0 5 2 5 5m4 1c0-3 2-5 5-6 1 3 0 6-3 8m0 8c3-1 5 0 7 2-2 2-5 2-8 0M12 20c-3 0-5 1-6 4 2 1 5 1 7-1" />
            </svg>
          </span>
          <span>TEOLANA</span>
        </a>
        <nav className="site-nav" aria-label="Navegación principal">
          <a href="#historia">La historia</a>
          <a href="#autora">La autora</a>
          <a className="nav-buy" href={amazonUrl} target="_blank" rel="noreferrer">
            Consigue el libro <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Una novela de fantasía</p>
            <h1 id="hero-title">Dos mundos.<br />Un destino.</h1>
            <p className="hero-description">
              Hay historias que comienzan donde termina la realidad. La de Emma
              te espera al otro lado.
            </p>
            <a className="primary-button" href="#historia">
              Descubre Teolana <span aria-hidden="true">↓</span>
            </a>
            <div className="hero-author">
              <span className="author-rule" />
              <span>Una historia de <strong>Clara Expósito Lucerga</strong></span>
            </div>
          </div>

          <div className="cover-scene">
            <span className="cover-orbit cover-orbit-one" aria-hidden="true" />
            <span className="cover-orbit cover-orbit-two" aria-hidden="true" />
            <span className="cover-glow" aria-hidden="true" />
            <figure className="book-cover">
              <img
                src={cover}
                alt="Portada de Teolana, con un árbol entre un cielo violeta y otro dorado"
              />
              <figcaption>Una historia para perderse y encontrarse.</figcaption>
            </figure>
            <span className="cover-caption" aria-hidden="true">FANTASÍA · AUTENTICIDAD · AVENTURA</span>
          </div>
          <a className="scroll-cue" href="#historia" aria-label="Desplazarse a la historia">
            <span />
          </a>
        </section>

        <section className="story-section" id="historia" aria-labelledby="story-title">
          <div className="story-heading">
            <p className="eyebrow"><span /> El comienzo de todo</p>
            <h2 id="story-title">Cuando el día y la noche<br /><em>se encuentran.</em></h2>
          </div>
          <div className="story-copy">
            <p className="story-lead">
              Solo rey y reina, nacidos del mismo seno materno, separados al alba
              y unidos por el ocaso, lograrán restablecer el vínculo armonioso
              entre dos pueblos enfrentados, para dar lugar a una nueva vida.
            </p>
            <p>
              Rodeada de personajes entrañables y aventuras que nunca imaginó,
              entre la verdadera fantasía y la ilusoria realidad, Emma deberá
              elegir entre uno de los dos caminos y enfrentarse a sí misma para
              encontrar su autenticidad.
            </p>
            <p>¿Te atreves a descubrir sus pasos junto a ella?</p>
            <a className="text-link" href={amazonUrl} target="_blank" rel="noreferrer">
              Empieza a leer <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="story-notes" aria-label="Temas de la novela">
            <div><span>01</span><p>Dos pueblos<br />enfrentados</p></div>
            <div><span>02</span><p>Una aventura<br />inesperada</p></div>
            <div><span>03</span><p>El camino hacia<br />la autenticidad</p></div>
          </div>
        </section>

        <section className="author-section" id="autora" aria-labelledby="author-title">
          <span className="author-spark" aria-hidden="true">✳</span>
          <p className="eyebrow"><span /> Entre mundos y palabras</p>
          <h2 id="author-title">Una historia de <em>Clara Expósito Lucerga</em></h2>
          <a className="primary-button" href={amazonUrl} target="_blank" rel="noreferrer">
            Encuentra Teolana en Amazon <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-wordmark" href="#inicio">TEOLANA</a>
        <span>Algunas historias unen lo que el mundo separa.</span>
        <a href="#inicio" aria-label="Volver al inicio">Volver arriba ↑</a>
      </footer>
    </div>
  )
}

export default App
