import type { ReactNode } from 'react';
import Reveal from './Reveal';

export default function Section({ id, index, title, children }: { id: string; index: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <Reveal>
        <p className="section-index mono">{index}</p>
        <h2 id={`${id}-title`} className="section-title">{title}</h2>
      </Reveal>
      <div className="section-body">{children}</div>
    </section>
  );
}
