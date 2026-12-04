import type { Language } from '../i18n';

const employers = [
  { id: 'flieber', name: 'Flieber', start: '2023-01', end: '2026-11' },
  { id: 'draft', name: 'Draft', start: '2022-05', end: '2022-10' },
  { id: 'cornershop', name: 'Cornershop by Uber', start: '2021-04', end: '2022-05' },
  { id: 'appen', name: 'Appen', start: '2020-07', end: '2021-04' },
  { id: 'coopersystem', name: 'Coopersystem', start: '2018-10', end: '2020-06' },
] as const;

const selectedProjects = [
  { id: 'flieber', period: '2023–2026' },
  { id: 'cornershop', period: '2021–2022' },
  { id: 'appen', period: '2020–2021' },
] as const;

const en = {
  profile: 'Software engineer focused on frontend and experienced in full stack development across web products. My work spans React and TypeScript interfaces, shared components, and Node.js backends.',
  roles: {
    flieber: 'Senior full stack software engineer',
    draft: 'Full stack software engineer',
    cornershop: 'Frontend software engineer',
    appen: 'Frontend software engineer',
    coopersystem: 'Frontend and mobile software engineer',
  },
  projects: {
    flieber: {
      title: 'Flieber product rebuild',
      summary: 'A product rebuild for an inventory planning platform.',
      note: 'I led frontend architecture decisions for the rebuild, shaping how the product modeled inventory, how the interface and API exchanged data, and how the application managed state.',
    },
    cornershop: {
      title: 'Cornershop inventory campaigns',
      summary: 'An internal tool for campaigns and product samples.',
      note: 'I worked with the Inventory team to take the campaigns and product samples tool from an initial implementation to production.',
    },
    appen: {
      title: 'Appen design system',
      summary: 'A shared component library for the Appen platform.',
      note: 'I contributed reusable React components that brought Appen’s design system into product code, with Storybook as a place to work on and document them.',
    },
  },
  skills: [
    { id: 'interfaces', title: 'Product interfaces', detail: 'React, TypeScript, JavaScript, and React Native' },
    { id: 'systems', title: 'Design systems', detail: 'Reusable components, Storybook, and interface architecture' },
    { id: 'delivery', title: 'Full stack delivery', detail: 'Node.js, APIs, integrations, and automated tests' },
  ],
  resume: {
    location: 'Brasília, Brazil',
    skills: [
      { id: 'frontend', title: 'Frontend', detail: 'React, TypeScript, JavaScript, React Native, Vue.js, Redux Toolkit, React Query, Chakra UI, Handsontable, and AG Grid' },
      { id: 'backend', title: 'Backend and cloud', detail: 'Node.js, Express, Django, PostgreSQL, REST APIs, Amazon SP-API, AWS Lambda, SQS, ECS, CloudWatch, and Docker' },
      { id: 'testing', title: 'Testing and tools', detail: 'Vitest, Jest, React Testing Library, MSW, Storybook, and Sentry' },
    ],
    details: {
      flieber: [
        'Led frontend architecture decisions during the product rebuild, defining domain models, API contracts, and state management.',
        'Built demand forecasting workflows and spreadsheet-style interfaces with Handsontable and AG Grid. Used React Profiler to diagnose and improve grid rendering.',
        'Developed React and Django features for creating Amazon shipments from replenishment plans. Added retries, recovery, and tests for the Amazon SP-API integration.',
        'Built shared React components with Storybook and tested key workflows with Vitest, React Testing Library, and MSW.',
      ],
      draft: [
        'Built multistep signup forms for clients, agencies, and writers, and developed Node.js and Express APIs backed by PostgreSQL.',
        'Built reusable Vue.js components and documented them in Storybook.',
      ],
      cornershop: [
        'Built a React back-office application with backend and operations partners, from requirements through implementation.',
        'Contributed components and documentation to the internal UI library and wrote tests for critical workflows.',
      ],
      appen: [
        'Built onboarding and project listing features that helped users find and apply for paid opportunities.',
        'Contributed React components to Appen’s design system and added unit and integration tests.',
      ],
      coopersystem: [
        'Delivered web and mobile projects with React and React Native, contributed to frontend architecture, and mentored junior developers.',
      ],
    },
    education: [
      'IESB · Technologist degree in Systems Analysis and Development, 2020–2022',
      'University of Brasília · Software Engineering coursework, 2017–2019',
    ],
    languages: 'Portuguese · Native / English · C1 (advanced)',
  },
};

const ptBR: typeof en = {
  profile: 'Engenheiro de software com foco em frontend e experiência em desenvolvimento full stack de produtos web. Trabalho com interfaces em React e TypeScript, componentes compartilhados e backends em Node.js.',
  roles: {
    flieber: 'Engenheiro de software sênior, full stack',
    draft: 'Engenheiro de software full stack',
    cornershop: 'Engenheiro de software frontend',
    appen: 'Engenheiro de software frontend',
    coopersystem: 'Engenheiro de software frontend e mobile',
  },
  projects: {
    flieber: {
      title: 'Reconstrução do produto da Flieber',
      summary: 'Reconstrução de uma plataforma de planejamento de estoque.',
      note: 'Liderei decisões de arquitetura frontend na reconstrução, definindo como o produto representava o estoque, como a interface trocava dados com a API e como a aplicação gerenciava o estado.',
    },
    cornershop: {
      title: 'Campanhas de estoque da Cornershop',
      summary: 'Uma ferramenta interna para campanhas e amostras de produtos.',
      note: 'Trabalhei com a equipe de Inventário para levar a ferramenta de campanhas e amostras de produtos da implementação inicial até a produção.',
    },
    appen: {
      title: 'Design system da Appen',
      summary: 'Uma biblioteca de componentes para a plataforma da Appen.',
      note: 'Contribuí com componentes reutilizáveis em React para levar o design system da Appen ao código do produto. Usamos o Storybook para desenvolver e documentar esses componentes.',
    },
  },
  skills: [
    { id: 'interfaces', title: 'Interfaces de produto', detail: 'React, TypeScript, JavaScript e React Native' },
    { id: 'systems', title: 'Design systems', detail: 'Componentes reutilizáveis, Storybook e arquitetura de interfaces' },
    { id: 'delivery', title: 'Desenvolvimento full stack', detail: 'Node.js, APIs, integrações e testes automatizados' },
  ],
  resume: {
    location: 'Brasília, Brasil',
    skills: [
      { id: 'frontend', title: 'Frontend', detail: 'React, TypeScript, JavaScript, React Native, Vue.js, Redux Toolkit, React Query, Chakra UI, Handsontable e AG Grid' },
      { id: 'backend', title: 'Backend e nuvem', detail: 'Node.js, Express, Django, PostgreSQL, APIs REST, Amazon SP-API, AWS Lambda, SQS, ECS, CloudWatch e Docker' },
      { id: 'testing', title: 'Testes e ferramentas', detail: 'Vitest, Jest, React Testing Library, MSW, Storybook e Sentry' },
    ],
    details: {
      flieber: [
        'Liderei decisões de arquitetura frontend durante a reconstrução do produto, definindo modelos de domínio, contratos de API e gerenciamento de estado.',
        'Desenvolvi fluxos de previsão de demanda e interfaces semelhantes a planilhas com Handsontable e AG Grid. Usei o React Profiler para diagnosticar e melhorar a renderização das tabelas.',
        'Desenvolvi funcionalidades em React e Django para criar remessas à Amazon a partir de planos de reposição. Implementei novas tentativas, recuperação e testes para a integração com a Amazon SP-API.',
        'Desenvolvi componentes React compartilhados com Storybook e testei fluxos importantes com Vitest, React Testing Library e MSW.',
      ],
      draft: [
        'Implementei formulários de cadastro em várias etapas para clientes, agências e redatores. Desenvolvi APIs em Node.js e Express com PostgreSQL.',
        'Criei componentes reutilizáveis em Vue.js e os documentei no Storybook.',
      ],
      cornershop: [
        'Desenvolvi uma aplicação administrativa em React com as equipes de backend e operações, dos requisitos à implementação.',
        'Contribuí com componentes e documentação para a biblioteca interna e escrevi testes para fluxos críticos.',
      ],
      appen: [
        'Desenvolvi o onboarding e a listagem de projetos para facilitar a busca e a candidatura a oportunidades remuneradas.',
        'Contribuí com componentes React para o design system da Appen e adicionei testes unitários e de integração.',
      ],
      coopersystem: [
        'Desenvolvi projetos web e mobile com React e React Native, contribuí com a arquitetura frontend e orientei desenvolvedores juniores.',
      ],
    },
    education: [
      'IESB · Tecnólogo em Análise e Desenvolvimento de Sistemas, 2020–2022',
      'Universidade de Brasília · Curso de Engenharia de Software, 2017–2019 (não concluído)',
    ],
    languages: 'Português · Nativo / Inglês · C1 (avançado)',
  },
};

const translations = { en, 'pt-BR': ptBR };

export function getPortfolioContent(language: Language) {
  const { profile, projects, roles, skills, resume } = translations[language];
  const monthAndYear = new Intl.DateTimeFormat(language, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return {
    profile,
    resume,
    skills,
    experience: employers.map((employer) => ({
      ...employer,
      role: roles[employer.id],
      startLabel: monthAndYear.format(new Date(employer.start + '-01')),
      endLabel: monthAndYear.format(new Date(employer.end + '-01')),
    })),
    projects: selectedProjects.map((project) => ({ ...project, ...projects[project.id] })),
  };
}
