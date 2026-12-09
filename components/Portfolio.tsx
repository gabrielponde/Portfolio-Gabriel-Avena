'use client';

import { useState } from 'react';
import type { Lang } from '../data/content';
import { ui } from '../data/content';
import Header from './Header';
import Hero from './Hero';
import Experience from './Experience';
import Projects from './Projects';
import StackList from './StackList';
import Education from './Education';
import Footer, { Contact } from './Footer';
import Cursor from './Cursor';
import Marquee from './Marquee';

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>('pt');

  const change = (l: Lang) => {
    setLang(l);
    document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
  };

  return (
    <>
      <a className="skip" href="#main">{ui.labels.skip[lang]}</a>
      <Cursor />
      <Header lang={lang} onLangChange={change} />
      <main id="main">
        <div className="container"><Hero lang={lang} /></div>
        <Marquee />
        <div className="container">
          <Experience lang={lang} />
          <Projects lang={lang} />
          <StackList lang={lang} />
          <Education lang={lang} />
          <Contact lang={lang} />
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}
