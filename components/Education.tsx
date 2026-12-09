import { certifications, education, languages, ui, type Lang } from '../data/content';
import Section from './Section';

export default function Education({ lang }: { lang: Lang }) {
  return (
    <Section id="education" index="04" title={ui.sections.education[lang]}>
      {education.map((e) => (
        <article key={e.institution} className="entry entry-compact">
          <div className="entry-side mono">{e.period[lang]}</div>
          <div className="entry-main">
            <h3 className="entry-title">{e.institution}</h3>
            <p className="entry-role">{e.course[lang]}</p>
          </div>
        </article>
      ))}
      <dl className="deflist deflist-spaced">
        <div className="deflist-row">
          <dt>{ui.sections.certifications[lang]}</dt>
          <dd>
            <ul className="plain">
              {certifications.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </dd>
        </div>
        <div className="deflist-row">
          <dt>{ui.sections.languages[lang]}</dt>
          <dd>
            <ul className="plain">
              {languages.map((l) => <li key={l.en}>{l[lang]}</li>)}
            </ul>
          </dd>
        </div>
      </dl>
    </Section>
  );
}
