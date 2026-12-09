import { ui, type Lang } from '../data/content';

const links = ['experience', 'projects', 'stack', 'education', 'contact'] as const;

export default function Header({ lang, onLangChange }: { lang: Lang; onLangChange: (l: Lang) => void }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="AVENA {CODE}">
          AVENA <span className="mono brand-code">{'{CODE}'}</span>
        </a>
        <nav className="nav" aria-label="Principal">
          {links.map((id) => (
            <a key={id} href={`#${id}`}>{ui.nav[id][lang]}</a>
          ))}
        </nav>
        <div className="lang" role="group" aria-label={ui.labels.langSwitch[lang]}>
          {(['pt', 'en'] as const).map((l) => (
            <button
              key={l}
              type="button"
              className="mono"
              aria-pressed={lang === l}
              onClick={() => onLangChange(l)}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
