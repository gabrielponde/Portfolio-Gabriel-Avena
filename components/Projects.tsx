'use client';

import { useRef, useState } from 'react';
import { featuredProject, otherProjects, ui, type Lang } from '../data/content';
import Section from './Section';
import Reveal from './Reveal';
import Tags from './Tags';

export default function Projects({ lang }: { lang: Lang }) {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = preview.current;
    if (el) el.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 120}px, 0)`;
  };

  return (
    <Section id="projects" index="02" title={ui.sections.projects[lang]}>
      <Reveal>
        <article className="featured">
          <div className="featured-text">
            <p className="mono featured-meta">{featuredProject.year} · {lang === 'pt' ? 'Projeto em destaque' : 'Featured project'}</p>
            <h3 className="featured-title">{featuredProject.title[lang]}</h3>
            <p className="featured-desc">{featuredProject.description?.[lang]}</p>
            <ul className="bullets">
              {featuredProject.bullets?.[lang].map((b) => <li key={b}>{b}</li>)}
            </ul>
            <Tags items={featuredProject.stack} />
            {featuredProject.deploy && (
              <p className="entry-links mono">
                <a href={featuredProject.deploy} target="_blank" rel="noopener noreferrer">{ui.labels.deploy[lang]} usehexos.com.br ↗</a>
              </p>
            )}
          </div>
          {featuredProject.image && (
            <a className="featured-shot" href={featuredProject.deploy} target="_blank" rel="noopener noreferrer" aria-label={`${featuredProject.title[lang]} — ${ui.labels.deploy[lang]}`} data-cursor>
              <img src={featuredProject.image} alt={`Preview ${featuredProject.title[lang]}`} />
            </a>
          )}
        </article>
      </Reveal>

      <h3 className="subtitle mono">{ui.sections.otherProjects[lang]}</h3>
      <ul className="plist" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
        {otherProjects.map((p, i) => {
          const href = p.deploy ?? p.repo;
          return (
            <li
              key={p.title.en}
              className="prow"
              data-active={active === i}
              onMouseEnter={() => setActive(i)}
            >
              <span className="prow-n mono">{String(i + 1).padStart(2, '0')}</span>
              <div className="prow-main">
                <h4 className="prow-title">
                  {href ? <a href={href} target="_blank" rel="noopener noreferrer">{p.title[lang]}</a> : p.title[lang]}
                </h4>
                <p className="prow-desc">{p.description?.[lang]}</p>
                <p className="prow-stack mono">{p.stack.join(' · ')}</p>
                {p.image && <img className="prow-thumb" src={p.image} alt="" loading="lazy" />}
              </div>
              <p className="prow-links mono">
                {p.deploy && <a href={p.deploy} target="_blank" rel="noopener noreferrer">{ui.labels.deploy[lang]} ↗</a>}
                {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">{ui.labels.repo[lang]} ↗</a>}
              </p>
            </li>
          );
        })}
      </ul>
      <div ref={preview} className="preview" data-show={active !== null && !!otherProjects[active]?.image} aria-hidden="true">
        {active !== null && otherProjects[active]?.image && <img src={otherProjects[active].image} alt="" />}
      </div>
    </Section>
  );
}
