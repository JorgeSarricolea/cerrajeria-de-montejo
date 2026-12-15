import './App.css'

const WHATSAPP = "https://wa.me/529991356986?text=Hola%20CERRAJER%C3%8DA%20DE%20MONTEJO%2C%20vi%20su%20p%C3%A1gina%20y%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n."
const MAPS = "https://www.google.com/maps/place/CERRAJER%C3%8DA+DE+MONTEJO/data=!4m7!3m6!1s0x8f5674489c032d61:0xb9cb24933460091b!8m2!3d21.034137!4d-89.6471523"
const CALL = "tel:+529991356986"
const BRAND = "CERRAJER\u00cdA DE MONTEJO"
const CITY = "M\u00e9rida"
const PHONE = "999 135 6986"
const INITIALS = "CM"
const HEADLINE = "Aperturas y llaves \u2014 cuando no puedes esperar."
const LEDE = "Cerrajer\u00eda en M\u00e9rida. Llegamos, abrimos y te dejamos entrando."
const SERVICES = [
  { title: "Apertura de puertas", blurb: "Servicio profesional en Mérida." },
  { title: "Duplicados", blurb: "Servicio profesional en Mérida." },
  { title: "Cerraduras", blurb: "Servicio profesional en Mérida." },
  { title: "Autos", blurb: "Servicio profesional en Mérida." }
]

export default function App() {
  return (
    <div className="page">
      <div className="atmosphere" aria-hidden="true" />
      <header className="top">
        <a className="brand" href="#inicio">
          <span className="mark">{INITIALS}</span>
          <span>{BRAND}</span>
        </a>
        <a className="btn btn-accent" href={WHATSAPP} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </header>
      <main>
        <section className="hero" id="inicio">
          <p className="brand-hero">{BRAND}</p>
          <h1 className="headline">{HEADLINE}</h1>
          <p className="lede">{LEDE}</p>
          <div className="cta-row">
            <a className="btn btn-accent" href={WHATSAPP} target="_blank" rel="noreferrer">
              Escribir por WhatsApp
            </a>
            <a className="btn btn-ghost" href={CALL}>
              Llamar {PHONE}
            </a>
            <a className="btn btn-ghost" href={MAPS} target="_blank" rel="noreferrer">
              Ver en Maps
            </a>
          </div>
        </section>
        <section className="services" id="servicios">
          <h2>Servicios</h2>
          <div className="grid">
            {SERVICES.map((s) => (
              <article className="card-ish" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.blurb}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="contact" id="contacto">
          <h2>Contacto</h2>
          <p>
            {BRAND} · {CITY}. Respuesta por llamada o WhatsApp al {PHONE}.
          </p>
          <div className="cta-row" style={{ marginTop: '1.25rem' }}>
            <a className="btn btn-accent" href={WHATSAPP} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a className="btn btn-ghost" href={CALL}>
              Llamar
            </a>
          </div>
        </section>
      </main>
      <footer className="foot">
        <div>
          <strong style={{ color: 'var(--fg)' }}>{BRAND}</strong>
          <div>{CITY}</div>
        </div>
        <div>{PHONE}</div>
      </footer>
    </div>
  )
}
