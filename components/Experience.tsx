import { experience, ui, type Lang } from '../data/content';
import Section from './Section';
import Reveal from './Reveal';
import Tags from './Tags';

export default function Experience({ lang }: { lang: Lang }) {
  return (
    <Section id="experience" index="01" title={ui.sections.experience[lang]}>
      {experience.map((item, i) => (
        <article key={item.company} className="xp">
          <div className="xp-side">
            <p className="xp-period mono">{item.period[lang]}</p>
            <h3 className="xp-company">{item.company}</h3>
            {item.companyNote && <p className="xp-note">{item.companyNote[lang]}</p>}
            <p className="xp-role">{item.role[lang]}</p>
            {item.link && (
              <p className="entry-links mono">
                <a href={item.link.href} target="_blank" rel="noopener noreferrer">{item.link.label} ↗</a>
              </p>
            )}
          </div>
          <Reveal delay={i * 40} className="xp-main">
            <ul className="bullets">
              {item.bullets[lang].map((b) => <li key={b}>{b}</li>)}
            </ul>
            <Tags items={item.stack} />
          </Reveal>
        </article>
      ))}
    </Section>
  );
}
