import { stack, ui, type Lang } from '../data/content';
import Section from './Section';

export default function StackList({ lang }: { lang: Lang }) {
  return (
    <Section id="stack" index="03" title={ui.sections.stack[lang]}>
      <dl className="deflist">
        {stack.map((group) => (
          <div key={group.label.en} className="deflist-row">
            <dt>{group.label[lang]}</dt>
            <dd className="mono">{group.items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
