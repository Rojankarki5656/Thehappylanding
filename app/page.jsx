import { site } from "../lib/site";
import Scroll from "../components/Scroll";

const Word = ({ t, o = 0 }) =>
  [...t].map((c, i) => <span key={i} data-depth={(((i + o) * 3) % 5 + 2) / 4}>{c}</span>);

export default function Home() {
  return (
    <>
      <Scroll />
      <nav className="nav" aria-label="Main">
        <a className="mark" href="#top">{site.name}</a>
        <a href="#menu">Menu</a>
        <a href="#photos">Photos</a>
        <a href="#whats-on">What’s on</a>
        <a href="#find-us">Find us</a>
      </nav>

      <header id="top" className="hero">
        <h1 aria-label="Happy Landing">
          <span className="w"><Word t="Happy" /></span>
          <span className="w"><Word t="Landing" o={2} /></span>
        </h1>
        <p>{site.tagline}</p>
        <span className="cue">Scroll to start your descent</span>
      </header>

      <section id="menu" className="hwrap" data-h>
        <div className="pin">
          <div className="track">
            <div className="intro">
              <h2>Now boarding</h2>
              <p>Three courses, made fresh and meant for sharing over a pint.</p>
            </div>
            {site.menu.map((c) => (
              <article className="pass" key={c.course}>
                <div className="main">
                  <h3>{c.course}</h3>
                  <ul>
                    {c.items.map(([name, desc, price]) => (
                      <li key={name}>
                        <div className="row"><span className="dish">{name}</span><span className="leader" /><span className="price">£{price}</span></div>
                        <p>{desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="stub"><span>{site.name}</span><i className="bars" /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="photos" className="block">
        <h2 data-reveal>Come on in</h2>
        <div className="cols">
          {[0, 1, 2].map((c) => (
            <div className="col" key={c} data-par={[0.09, -0.07, 0.11][c]}>
              {site.photos.filter((_, i) => i % 3 === c).map((src) => (
                <div className="ph" key={src} style={{ "--img": `url(${src})` }} />
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="whats-on" className="block">
        <h2 data-reveal>Departures</h2>
        <div className="board">
          {site.events.map(([when, what]) => (
            <div className="brow" key={when}>
              <span data-final={when}>{when}</span>
              <span data-final={what}>{what}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="find-us" className="block">
        <h2 data-reveal>Cleared to land</h2>
        <div className="find" data-reveal>
          <div className="panel">
            <address>{site.address.map((l) => <span key={l}>{l}</span>)}</address>
            {site.phone && <p><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>}
            {site.hours.length > 0 && (
              <table><tbody>{site.hours.map(([d, h]) => <tr key={d}><th scope="row">{d}</th><td>{h}</td></tr>)}</tbody></table>
            )}
            <a className="btn" href={site.mapsLink} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
        </div>
        <div className="runway" aria-hidden="true">
          <div className="lights">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ "--i": i }} />)}</div>
        </div>
      </section>

      <div className="bigmap">
        <iframe
          title="Map showing The Happy Landing"
          src={site.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <footer><span>{site.name}, Main Street, Eglinton</span><span>© {new Date().getFullYear()}</span></footer>
    </>
  );
}
