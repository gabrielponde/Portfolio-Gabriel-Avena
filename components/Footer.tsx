import { freelance, site, ui, type Lang } from '../data/content';
import Section from './Section';

export function Contact({ lang }: { lang: Lang }) {
  const rows: [string, string, string][] = [
    ['E-mail', site.email, `mailto:${site.email}`],
    ['LinkedIn', 'linkedin.com/in/gabriel-avena', site.linkedin],
    ['GitHub', 'github.com/gabrielponde', site.github],
    ['Instagram', site.instagramHandle, site.instagram],
    [lang === 'pt' ? 'Portfólio' : 'Portfolio', 'avenacode.vercel.app', site.url],
  ];
  return (
      <Section id="contact" index="05" title={ui.sections.contact[lang]}>
        <div className="freelance">
          <h3>{freelance.heading[lang]}</h3>
          <p>{freelance.text[lang]}</p>
          <a className="btn btn-primary" href={`mailto:${site.email}?subject=${encodeURIComponent(freelance.subject[lang])}`}>
            {freelance.cta[lang]} <span aria-hidden="true">→</span>
          </a>
        </div>
        <dl className="deflist">
          {rows.map(([label, text, href]) => (
            <div key={label} className="deflist-row">
              <dt>{label}</dt>
              <dd className="mono">
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{text}</a>
              </dd>
            </div>
          ))}
        </dl>
      </Section>
  );
}

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="footer">
      <div className="container mono">
        © {new Date().getFullYear()} Gabriel Avena. {ui.labels.rights[lang]}
      </div>
    </footer>
  );
}
