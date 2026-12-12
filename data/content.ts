export type Lang = 'pt' | 'en';
export type L = Record<Lang, string>;
export type LList = Record<Lang, string[]>;

export interface ExperienceItem {
  company: string;
  companyNote?: L;
  role: L;
  period: L;
  stack: string[];
  bullets: LList;
  link?: { href: string; label: string };
}

export interface ProjectItem {
  title: L;
  year?: string;
  description?: L;
  bullets?: LList;
  stack: string[];
  repo?: string;
  deploy?: string;
  image?: string;
}

export interface StackGroup {
  label: L;
  items: string[];
}

export interface EducationItem {
  institution: string;
  course: L;
  period: L;
}

export const site = {
  url: 'https://avenacode.vercel.app',
  name: 'Gabriel Avena',
  email: 'gabrielpavena.developer@gmail.com',
  linkedin: 'https://linkedin.com/in/gabriel-avena',
  github: 'https://github.com/gabrielponde',
  instagram: 'https://www.instagram.com/avenacode/',
  instagramHandle: '@avenacode',
  resume: {
    pt: { href: '/curriculo/Curriculo_Gabriel_Avena.pdf', filename: 'Curriculo_Gabriel_Avena.pdf' },
    en: { href: '/curriculo/Resume_Gabriel_Avena.pdf', filename: 'Resume_Gabriel_Avena.pdf' },
  },
};

export const headline: L = {
  pt: 'Desenvolvedor Full Stack | TypeScript • React • Next.js • Node.js • PostgreSQL | AWS, Docker & Cloud',
  en: 'Full Stack Developer | TypeScript • React • Next.js • Node.js • PostgreSQL | AWS, Docker & Cloud',
};

export const summary: L = {
  pt: 'Desenvolvedor Full Stack especializado no ecossistema TypeScript (React 19, Next.js 15, Node.js, Bun) e PostgreSQL, com experiência prática na construção e operação de plataformas SaaS B2B em produção. Foco em arquitetura multi-tenant, segurança de aplicações (RBAC, HMAC, prevenção IDOR), processamento assíncrono resiliente, integrações de APIs/Webhooks, testes automatizados e infraestrutura em nuvem (Docker, AWS, CI/CD).',
  en: 'Full Stack Developer specializing in the TypeScript ecosystem (React 19, Next.js 15, Node.js, Bun) and PostgreSQL, with hands-on experience building and operating production B2B SaaS platforms. Focused on multi-tenant architecture, application security (RBAC, HMAC, IDOR prevention), resilient asynchronous processing, API/Webhook integrations, automated testing, and cloud infrastructure (Docker, AWS, CI/CD).',
};

export const heroSummary: L = {
  pt: 'Full Stack no ecossistema TypeScript e PostgreSQL. Construo e opero plataformas SaaS B2B em produção, com foco em multi-tenancy, segurança, processamento assíncrono e infraestrutura em nuvem.',
  en: 'Full Stack developer in the TypeScript and PostgreSQL ecosystem. I build and operate production B2B SaaS platforms, focused on multi-tenancy, security, async processing and cloud infrastructure.',
};

export const seo = {
  title: 'Gabriel Avena — Desenvolvedor Full Stack Freelancer | Sites, Sistemas e SaaS',
  description:
    'Desenvolvedor Full Stack freelancer em Florianópolis (atendo todo o Brasil, remoto). Crio sites, landing pages, sistemas web e plataformas SaaS com React, Next.js, Node.js e PostgreSQL. Peça um orçamento.',
  keywords: [
    'desenvolvedor full stack freelancer',
    'freelancer desenvolvedor web',
    'desenvolvedor Next.js freelancer',
    'desenvolvedor React freelancer',
    'criação de sites profissionais',
    'desenvolvimento de sistemas web',
    'desenvolvimento SaaS',
    'landing page de alta conversão',
    'site para psicólogo',
    'desenvolvedor web Florianópolis',
    'Gabriel Avena',
  ],
  services: [
    'Sites e landing pages de alta conversão',
    'Sistemas web sob medida e SaaS',
    'APIs, integrações e automações (WhatsApp, pagamentos, webhooks)',
    'Sites para profissionais de saúde e psicologia',
  ],
};

export const freelance = {
  heading: { pt: 'Disponível para projetos freelance', en: 'Available for freelance projects' },
  text: {
    pt: 'Sites e landing pages de alta conversão, sistemas web sob medida, integrações (WhatsApp, pagamentos, APIs) e plataformas SaaS. Atendimento remoto para todo o Brasil.',
    en: 'High-conversion websites and landing pages, custom web systems, integrations (WhatsApp, payments, APIs) and SaaS platforms. Remote work worldwide.',
  },
  cta: { pt: 'Solicitar orçamento', en: 'Request a quote' },
  subject: { pt: 'Orçamento de projeto freelance', en: 'Freelance project quote' },
};

export const ui = {
  nav: {
    experience: { pt: 'Experiência', en: 'Experience' },
    projects: { pt: 'Projetos', en: 'Projects' },
    stack: { pt: 'Stack', en: 'Stack' },
    education: { pt: 'Formação', en: 'Education' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  cta: {
    resume: { pt: 'Baixar currículo', en: 'Download résumé' },
    linkedin: { pt: 'LinkedIn', en: 'LinkedIn' },
    github: { pt: 'GitHub', en: 'GitHub' },
  },
  sections: {
    experience: { pt: 'Experiência profissional', en: 'Professional experience' },
    projects: { pt: 'Projetos', en: 'Projects' },
    otherProjects: { pt: 'Outros projetos', en: 'Other projects' },
    stack: { pt: 'Stack técnica', en: 'Technical stack' },
    education: { pt: 'Formação', en: 'Education' },
    certifications: { pt: 'Certificações', en: 'Certifications' },
    languages: { pt: 'Idiomas', en: 'Languages' },
    contact: { pt: 'Contato', en: 'Contact' },
  },
  labels: {
    repo: { pt: 'Repositório', en: 'Repository' },
    deploy: { pt: 'Acessar', en: 'Visit' },
    location: { pt: 'Florianópolis - SC, Brasil', en: 'Florianópolis - SC, Brazil' },
    rights: { pt: 'Todos os direitos reservados.', en: 'All rights reserved.' },
    langSwitch: { pt: 'Idioma', en: 'Language' },
    skip: { pt: 'Ir para o conteúdo', en: 'Skip to content' },
  },
} satisfies Record<string, Record<string, L>>;

export const experience: ExperienceItem[] = [
  {
    company: 'Hexos',
    companyNote: { pt: 'SaaS B2B Healthtech & Compliance NR-1', en: 'B2B SaaS Healthtech & NR-1 Compliance' },
    role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    period: { pt: 'Jul/2025 – Atual', en: 'Jul 2025 – Present' },
    link: { href: 'https://www.usehexos.com.br', label: 'usehexos.com.br' },
    stack: [
      'Next.js 15 (App Router, Server Actions)',
      'TypeScript',
      'Bun',
      'PostgreSQL',
      'Prisma ORM',
      'Redis',
      'Docker',
      'Vitest',
      'GraphQL',
      'Zod',
      'Better Auth',
      'Vercel',
    ],
    bullets: {
      pt: [
        'Arquitetei o isolamento multi-tenant e um motor transacional de cotas em PostgreSQL e TypeScript, eliminando condições de corrida (race conditions) no consumo simultâneo de créditos entre empresas clientes.',
        'Orquestrei rotinas assíncronas (cron jobs e background workers) com travas distribuídas em Redis para expiração de sessões ociosas, liberação de vagas e estorno automático de créditos em 2 gateways de pagamento (Mercado Pago e Hotmart).',
        'Desenvolvi funil de conversão no Edge Runtime com tracking híbrido (Meta CAPI e GA4 via API `after()`), protegido por assinaturas criptográficas HMAC contra requisições fraudulentas.',
        'Automatizei a geração de relatórios legais de SST (NR-1) em PDF integrados à API GraphQL da Autentique via upload multipart e validação por Webhooks, reduzindo o preparo e envio documental de uma média de 3 dias (processo manual) para cerca de 5 segundos.',
        'Estruturei suíte de testes automatizados com Vitest cobrindo mais de 70 cenários críticos de negócio, validando regras financeiras e o cálculo da matriz de riscos 5x5 exigida pela NR-1.',
        'Configurei pipelines de CI/CD e containerização com Docker e Vercel, padronizando builds, checagens de tipagem estrita e entregas contínuas em produção.',
      ],
      en: [
        'Architected multi-tenant data isolation and a transactional quota engine using PostgreSQL and TypeScript, eliminating race conditions during concurrent credit consumption across corporate tenants.',
        'Orchestrated asynchronous routines (cron jobs and background workers) backed by Redis distributed locks for idle session expiration, slot release, and automated credit refunds across 2 payment gateways (Mercado Pago and Hotmart).',
        'Engineered an Edge Runtime conversion funnel integrating hybrid tracking (Meta CAPI and GA4 via the `after()` API), secured with HMAC cryptographic signatures against fraudulent requests.',
        "Automated the generation of regulatory occupational health (NR-1) PDF reports integrated with Autentique's GraphQL API via multipart uploads and webhook validation, reducing document preparation and dispatch from an average of 3 days (manual workflow) to ~5 seconds.",
        'Built an automated test suite with Vitest covering 70+ critical business scenarios, validating billing workflows and the 5x5 psychosocial risk matrix required by Brazilian NR-1 regulations.',
        'Configured CI/CD pipelines and containerization with Docker and Vercel, standardizing strict type-checking, automated builds, and continuous production deployments.',
      ],
    },
  },
  {
    company: 'Freelancer',
    companyNote: { pt: 'Projetos independentes', en: 'Independent projects' },
    role: { pt: 'Desenvolvedor Web Full Stack', en: 'Freelance Full Stack Web Developer' },
    period: { pt: 'Set/2025 – Fev/2026', en: 'Sep 2025 – Feb 2026' },
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'REST APIs'],
    bullets: {
      pt: [
        'Projetei e coloquei em produção landing pages e sites responsivos de alta conversão para profissionais da área de saúde e psicologia, otimizados para SEO técnico e performance.',
        'Implementei sistema automatizado de reativação de pacientes via WhatsApp para clínica dermatológica, reduzindo o esforço operacional de follow-up manual da equipe de atendimento.',
      ],
      en: [
        'Designed and deployed high-conversion responsive websites and landing pages for healthcare and psychology professionals, optimized for technical SEO and Core Web Vitals.',
        'Implemented an automated WhatsApp patient-reactivation system for a dermatology clinic, reducing manual follow-up overhead for the front-desk team.',
      ],
    },
  },
];

export const featuredProject: ProjectItem = {
  title: { pt: 'Hexos', en: 'Hexos' },
  year: '2025',
  description: {
    pt: 'Plataforma SaaS B2B de saúde mental corporativa e conformidade NR-1, em produção.',
    en: 'B2B SaaS platform for corporate mental health and NR-1 compliance, in production.',
  },
  stack: ['Next.js 15', 'TypeScript', 'Bun', 'PostgreSQL', 'Prisma ORM', 'Redis', 'Docker', 'Vitest'],
  image: '/images/hexos-preview.png',
  deploy: 'https://www.usehexos.com.br',
  bullets: {
    pt: [
      'Isolamento multi-tenant e motor transacional de cotas, sem condições de corrida no consumo de créditos.',
      'Rotinas assíncronas com travas distribuídas em Redis e estorno automático em 2 gateways de pagamento.',
      'Relatórios legais NR-1 em PDF integrados à Autentique: de ~3 dias de processo manual para cerca de 5 segundos.',
    ],
    en: [
      'Multi-tenant isolation and a transactional quota engine, with no race conditions in credit consumption.',
      'Async routines with Redis distributed locks and automated refunds across 2 payment gateways.',
      'NR-1 regulatory PDF reports integrated with Autentique: from ~3 days of manual work to ~5 seconds.',
    ],
  },
};

export const otherProjects: ProjectItem[] = [
  {
    title: {
      pt: 'Sistema de Gestão e Ponto de Venda (PDV)',
      en: 'Point of Sale (POS) & Inventory Management System',
    },
    description: {
      pt: 'APIs RESTful modulares para catálogo, estoque e fechamento de vendas, com transações ACID em PostgreSQL e Prisma ORM e controle de acesso por papéis (RBAC).',
      en: 'Modular RESTful APIs for catalog, inventory and sales checkout, with ACID transactions in PostgreSQL and Prisma ORM and role-based access control (RBAC).',
    },
    stack: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Prisma ORM'],
    repo: 'https://github.com/gabrielponde/Ponto-de-Venda',
  },
  {
    title: { pt: 'Sale Point', en: 'Sale Point' },
    description: {
      pt: 'Sistema de gestão de vendas com autenticação e gestão de usuários, clientes, produtos e pedidos.',
      en: 'Sales management system with authentication and management of users, customers, products and orders.',
    },
    stack: ['React', 'TypeScript', 'Next.js', 'PostgreSQL', 'Supabase', 'Node.js'],
    image: '/images/sale-point.png',
    repo: 'https://github.com/gabrielponde/Sale-point',
    deploy: 'https://sale-point-app.vercel.app',
  },
  {
    title: { pt: 'Bank API', en: 'Bank API' },
    description: {
      pt: 'API RESTful educativa que simula operações bancárias básicas, com documentação clara.',
      en: 'Educational RESTful API that simulates basic banking operations, with clear documentation.',
    },
    stack: ['Node.js', 'JavaScript', 'PostgreSQL'],
    repo: 'https://github.com/gabrielponde/BankAPI',
  },
  {
    title: { pt: 'Landing Page de Vendas - Psicólogos', en: 'Sales Landing Page - Psychologists' },
    description: {
      pt: 'Landing page de vendas para criação de sites para psicólogos, com 4 modelos em showcase interativo, preços e formulário de contato.',
      en: 'Sales landing page for website creation aimed at psychologists, with 4 templates in an interactive showcase, pricing and a contact form.',
    },
    stack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    image: '/images/landing-psicologos-showcase.png',
    repo: 'https://github.com/gabrielponde/landing_page_psi',
    deploy: 'https://psicologos-landing-showcase.vercel.app',
  },
  {
    title: { pt: 'Landing Page Psicólogo - Modelo Clássico', en: 'Psychologist Landing Page - Classic' },
    description: {
      pt: 'Template formal e elegante, com FAQ, formulário com validação LGPD e política de privacidade.',
      en: 'Formal, elegant template with FAQ, LGPD-compliant contact form and privacy policy.',
    },
    stack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    image: '/images/landing-psicologo-classico.png',
    repo: 'https://github.com/gabrielponde/landing_page_psi',
    deploy: 'https://landing-psicologo-classico.vercel.app',
  },
  {
    title: { pt: 'Landing Page Psicólogo - Modelo Moderno', en: 'Psychologist Landing Page - Modern' },
    description: {
      pt: 'Template minimalista, com foco em espaço em branco e tipografia.',
      en: 'Minimalist template focused on whitespace and typography.',
    },
    stack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    image: '/images/landing-psicologo-moderno.png',
    repo: 'https://github.com/gabrielponde/landing_page_psi',
    deploy: 'https://landing-psicologo-moderno.vercel.app',
  },
  {
    title: { pt: 'Landing Page Psicólogo - Modelo Acolhedor', en: 'Psychologist Landing Page - Warm' },
    description: {
      pt: 'Template com cores quentes e formas orgânicas, incluindo seção de FAQ.',
      en: 'Template with warm colors and organic shapes, including an FAQ section.',
    },
    stack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    image: '/images/landing-psicologo-acolhedor.png',
    repo: 'https://github.com/gabrielponde/landing_page_psi',
    deploy: 'https://landing-psicologo-acolhedor.vercel.app',
  },
  {
    title: { pt: 'Landing Page Psicólogo - Modelo Online', en: 'Psychologist Landing Page - Online' },
    description: {
      pt: 'Template para terapia online, com seções de plataformas de atendimento, segurança de dados e FAQ.',
      en: 'Template for online therapy, with sections on care platforms, data security and FAQ.',
    },
    stack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    image: '/images/landing-psicologo-online.png',
    repo: 'https://github.com/gabrielponde/landing_page_psi',
    deploy: 'https://landing-psicologo-online.vercel.app',
  },
  {
    title: { pt: 'Cafeteria Cubspresso', en: 'Cubspresso Coffee Shop' },
    description: {
      pt: 'Catálogo online de cafés com informações detalhadas de cada tipo.',
      en: 'Online coffee catalog with detailed information on each type.',
    },
    stack: ['React', 'TypeScript', 'Next.js', 'PostgreSQL', 'Supabase'],
    image: '/images/cafeteria-cubspresso.png',
    repo: 'https://github.com/gabrielponde/Projeto-Cafeteria-Cubspresso',
    deploy: 'https://cafeteria-cubspresso.vercel.app',
  },
  {
    title: { pt: 'Curso de AI com Python', en: 'AI with Python Course' },
    description: {
      pt: 'Landing page para um curso de Inteligência Artificial com Python.',
      en: 'Landing page for an Artificial Intelligence with Python course.',
    },
    stack: ['React', 'JavaScript', 'CSS'],
    image: '/images/curso-ai-python.png',
    repo: 'https://github.com/gabrielponde/Curso-IA-com-Python---LandingPage',
    deploy: 'https://curso-ia-com-python-landing-page.vercel.app',
  },
  {
    title: { pt: 'Ebook Java Mastery', en: 'Java Mastery Ebook' },
    description: {
      pt: 'Landing page de conversão para a venda de um ebook de Java.',
      en: 'Conversion landing page for selling a Java ebook.',
    },
    stack: ['React', 'TypeScript', 'Next.js', 'CSS'],
    image: '/images/ebook-java-mastery.png',
    repo: 'https://github.com/gabrielponde/landing-page-conversao',
    deploy: 'https://ebook-java-mastery.vercel.app',
  },
  {
    title: { pt: 'F1 Legends', en: 'F1 Legends' },
    description: {
      pt: 'Perfis dos maiores pilotos da história da Fórmula 1: vida, carreira e conquistas.',
      en: 'Profiles of the greatest drivers in Formula 1 history: life, career and achievements.',
    },
    stack: ['HTML', 'JavaScript', 'CSS'],
    image: '/images/f1-legends.png',
    repo: 'https://github.com/gabrielponde/F1-Legends',
    deploy: 'https://f1-legends.vercel.app',
  },
];

export const stack: StackGroup[] = [
  {
    label: { pt: 'Linguagens & Runtimes', en: 'Languages & Runtimes' },
    items: ['TypeScript (Strict Mode)', 'JavaScript (ES6+)', 'SQL', 'Node.js', 'Bun'],
  },
  {
    label: { pt: 'Front-end & Mobile', en: 'Front-end & Mobile' },
    items: ['React 19', 'Next.js 15 (App Router, Server Actions)', 'React Native (Expo Router)', 'Tailwind CSS', 'UI/UX'],
  },
  {
    label: { pt: 'Back-end & Dados', en: 'Back-end & Data' },
    items: ['APIs RESTful', 'GraphQL', 'Webhooks', 'PostgreSQL', 'Prisma ORM', 'Redis', 'Modelagem Relacional', 'Transações ACID'],
  },
  {
    label: { pt: 'Arquitetura & Segurança', en: 'Architecture & Security' },
    items: ['Multi-tenancy', 'RBAC', 'Prevenção IDOR', 'Rate Limiting', 'Sessões Criptográficas', 'HMAC', 'LGPD'],
  },
  {
    label: { pt: 'Cloud, DevOps & QA', en: 'Cloud, DevOps & QA' },
    items: [
      'AWS (EC2, S3, RDS, IAM, VPC)',
      'Docker',
      'CI/CD (GitHub Actions, Vercel)',
      'Vitest',
      'Jest',
      'Cypress',
      'Git/GitHub',
      'AIOps',
      'OpenAI SDK',
      'Google Gemini',
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: 'Instituto Infnet',
    course: {
      pt: 'Tecnólogo em Redes de Computadores (Cloud e Segurança)',
      en: 'Associate Degree in Computer Networks — Cloud & Security',
    },
    period: { pt: '2026 – Em andamento', en: '2026 – Present' },
  },
  {
    institution: 'Cubos Academy',
    course: {
      pt: 'Formação em Desenvolvimento de Software Full Stack',
      en: 'Full Stack Software Development Bootcamp',
    },
    period: { pt: 'Jan/2024 – Fev/2025', en: 'Jan 2024 – Feb 2025' },
  },
  {
    institution: 'UNIFACS (Universidade Salvador)',
    course: { pt: 'Bacharelado em Administração', en: "Bachelor's Degree in Business Administration" },
    period: { pt: '2021 – 2025', en: '2021 – 2025' },
  },
];

export const certifications: string[] = [
  'AIOps Xperience (Full Cycle)',
  'Imersão Dev Back-End com Google Gemini (Alura)',
  'AWS Academy Cloud Foundations',
  'AWS Academy Cloud Architecting',
  'AWS Academy Cloud Developing',
  'AWS Academy Cloud Security Foundations',
  'Cisco Networking Academy (Networking & OS Basics)',
  'Fundamentos de Design UX/UI (Cubos Academy)',
];

export const languages: L[] = [
  { pt: 'Português (Nativo)', en: 'Portuguese (Native)' },
  { pt: 'Inglês (Intermediário — Leitura e Escrita Técnica Avançadas)', en: 'English (Intermediate — Advanced Technical Reading/Writing)' },
];
