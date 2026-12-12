import { freelance, heroSummary, site, ui, type Lang } from '../data/content';

export default function Hero({ lang }: { lang: Lang }) {
  return (
    <section id="top" className="hero">
      <p className="mono hero-meta">
        <span>{lang === 'pt' ? 'Desenvolvedor Full Stack' : 'Full Stack Developer'}</span>
        <span>{ui.labels.location[lang]}</span>
      </p>
      <h1 className="hero-name" aria-label={site.name}>
        <span className="mask"><span className="line" style={{ animationDelay: '60ms' }}>Gabriel</span></span>
        <span className="mask"><span className="line outline" style={{ animationDelay: '180ms' }}>Avena<i className="dot">.</i></span></span>
      </h1>
      <div className="hero-foot">
        <p className="hero-summary">{heroSummary[lang]}</p>
        <div className="cta">
          <a className="btn btn-primary" href={`mailto:${site.email}?subject=${encodeURIComponent(freelance.subject[lang])}`}>
            {freelance.cta[lang]} <span aria-hidden="true">→</span>
          </a>
          <a className="btn" href={site.resume[lang].href} download={site.resume[lang].filename}>
            {ui.cta.resume[lang]} <span aria-hidden="true">↓</span>
          </a>
          <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">{ui.cta.linkedin[lang]} <span aria-hidden="true">↗</span></a>
          <a className="btn" href={site.github} target="_blank" rel="noopener noreferrer">{ui.cta.github[lang]} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}
