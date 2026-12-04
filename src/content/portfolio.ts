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
      { id: 'frontend', title: 'Frontend', detail: 'React, TypeScript, JavaScript, Frontend Architecture, Web Performance Optimization, React Native, Vue.js, Redux Toolkit, Redux, React Query, React Router, Chakra UI, Handsontable, AG Grid, HTML, CSS, styled-components.' },
      { id: 'backend', title: 'Backend and cloud', detail: 'Node.js, Express, Django, PostgreSQL, REST APIs, Amazon SP-API, AWS Lambda, Amazon SQS, Amazon ECS, CloudWatch, Docker.' },
      { id: 'testing', title: 'Testing and tools', detail: 'Vitest, Jest, React Testing Library, MSW, Storybook, Sentry, Claude Code, Codex, PostHog.' },
    ],
    experience: [
      {
        id: 'flieber',
        name: 'Flieber, Inc',
        role: 'Senior Software Engineer, Full-stack',
        start: '2023-01',
        end: '2026-11',
        details: [
          'Led key frontend architecture and technology decisions for a product rebuild, shaping domain models, API contracts, and state management; the platform reached production in approximately three months.',
          'Built forecasting workflows and spreadsheet-style interfaces using Handsontable and AG Grid, including manual adjustments, bulk changes, and validated uploads.',
          'Used React Profiler to diagnose slow data grid interactions and optimized row and cell rendering with memoization; customers and the team noticed the improvement.',
          'Took ownership of Push to Amazon after its initial beta, building React and Django functionality that let customers create Amazon shipments from replenishment plans.',
          'Improved Amazon SP-API reliability with operation state, rate-limit-aware retries, recovery behavior, and tests; investigated issues using Sentry and CloudWatch.',
          'Built shared React and Chakra UI components with Storybook, and tested components and critical flows with Vitest, React Testing Library, and MSW.',
          'Contributed to AI-powered chat experiences that let customers interact with Flieber data, working across frontend and backend.',
        ],
      },
      {
        id: 'draft',
        name: 'Draft',
        role: 'Software Engineer, Full-stack',
        start: '2022-05',
        end: '2022-10',
        details: [
          'Developed redesigned signup flows for clients, agencies, and writers, including multi-step forms and validation.',
          'Developed and refactored backend APIs using Node.js and Express with PostgreSQL.',
          'Built reusable Vue.js components and documented them with Storybook.',
        ],
      },
      {
        id: 'uber',
        name: 'Uber',
        role: 'Software Engineer, Frontend',
        start: '2021-04',
        end: '2022-05',
        details: [
          'As the inventory squad’s sole frontend engineer, built a React back-office application from scratch with backend and operations partners, from requirements through implementation.',
          'Contributed components, fixes, and Storybook documentation to an internal library used by more than 10 squads.',
          'Implemented unit and integration tests for critical flows using Jest, React Testing Library, and MSW.',
        ],
      },
      {
        id: 'appen',
        name: 'Appen',
        role: 'Software Engineer, Frontend',
        start: '2020-07',
        end: '2021-04',
        details: [
          'Developed user onboarding and most of a project listing interface, enabling users to find and apply for paid projects through filters, pagination, and descriptive cards.',
          'Contributed to a company-wide design system and component library.',
          'Built production features with React, TypeScript, Redux, Redux-Saga, and styled-components; reviewed code and added unit and integration tests.',
        ],
      },
      {
        id: 'coopersystem',
        name: 'Coopersystem',
        role: 'Software Engineer, Frontend & Mobile',
        start: '2018-10',
        end: '2020-06',
        details: [
          'Developed web and cross-platform mobile solutions with React and React Native across client projects; progressed from junior to mid-level and contributed to frontend architecture, project setup, and mentoring junior developers.',
        ],
      },
    ],
    education: [
      'IESB — Technologist Degree in Systems Analysis and Development, 2020–2022',
      'University of Brasília — Software Engineering coursework, 2017–2019 (not completed)',
    ],
    languages: 'Portuguese — Native | English — C1 (Advanced)',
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
      { id: 'frontend', title: 'Frontend', detail: 'React, TypeScript, JavaScript, Arquitetura Frontend, Otimização de Performance Web, React Native, Vue.js, Redux Toolkit, Redux, React Query, React Router, Chakra UI, Handsontable, AG Grid, HTML, CSS, styled-components.' },
      { id: 'backend', title: 'Backend e nuvem', detail: 'Node.js, Express, Django, PostgreSQL, REST APIs, Amazon SP-API, AWS Lambda, Amazon SQS, Amazon ECS, CloudWatch, Docker.' },
      { id: 'testing', title: 'Testes e ferramentas', detail: 'Vitest, Jest, React Testing Library, MSW, Storybook, Sentry, Claude Code, Codex, PostHog.' },
    ],
    experience: [
      {
        id: 'flieber',
        name: 'Flieber, Inc',
        role: 'Engenheiro de Software Sênior, Full Stack',
        start: '2023-01',
        end: '2026-11',
        details: [
          'Liderou decisões de arquitetura frontend e tecnologia na reconstrução do produto, definindo modelos de domínio, contratos de API e gerenciamento de estado; a plataforma entrou em produção em aproximadamente três meses.',
          'Desenvolveu fluxos de previsão de demanda e interfaces semelhantes a planilhas com Handsontable e AG Grid, incluindo ajustes manuais, alterações em massa e envio de arquivos com validação.',
          'Utilizou o React Profiler para diagnosticar lentidão em tabelas de dados e otimizou a renderização de linhas e células com memoização; clientes e equipe perceberam a melhora.',
          'Assumiu a evolução do fluxo Push to Amazon após a versão beta inicial, desenvolvendo funcionalidades com React e Django que permitem criar remessas para a Amazon a partir de planos de reposição.',
          'Melhorou a confiabilidade da integração com a Amazon SP-API por meio de controle de estado, novas tentativas que respeitam limites da API, mecanismos de recuperação e testes; investigou problemas com Sentry e CloudWatch.',
          'Desenvolveu componentes compartilhados com React e Chakra UI e os documentou no Storybook; testou componentes e fluxos críticos com Vitest, React Testing Library e MSW.',
          'Contribuiu para experiências de chat com IA que permitem aos clientes interagir com dados da Flieber, atuando no frontend e no backend.',
        ],
      },
      {
        id: 'draft',
        name: 'Draft',
        role: 'Engenheiro de Software, Full Stack',
        start: '2022-05',
        end: '2022-10',
        details: [
          'Desenvolveu novos fluxos de cadastro para clientes, agências e redatores, incluindo formulários em várias etapas e validações.',
          'Desenvolveu e refatorou APIs de backend com Node.js, Express e PostgreSQL.',
          'Desenvolveu componentes reutilizáveis em Vue.js e os documentou no Storybook.',
        ],
      },
      {
        id: 'uber',
        name: 'Uber',
        role: 'Engenheiro de Software, Frontend',
        start: '2021-04',
        end: '2022-05',
        details: [
          'Como único engenheiro frontend da equipe de inventário, desenvolveu do zero uma aplicação administrativa em React, em parceria com as equipes de backend e operações, dos requisitos à implementação.',
          'Contribuiu com componentes, correções e documentação no Storybook para uma biblioteca interna utilizada por mais de 10 equipes.',
          'Implementou testes unitários e de integração para fluxos críticos com Jest, React Testing Library e MSW.',
        ],
      },
      {
        id: 'appen',
        name: 'Appen',
        role: 'Engenheiro de Software, Frontend',
        start: '2020-07',
        end: '2021-04',
        details: [
          'Desenvolveu o fluxo de onboarding e a maior parte da listagem de projetos, permitindo que usuários encontrem oportunidades remuneradas e se candidatem por meio de filtros, paginação e cards descritivos.',
          'Contribuiu para um design system e uma biblioteca de componentes usados em toda a empresa.',
          'Desenvolveu funcionalidades em produção com React, TypeScript, Redux, Redux-Saga e styled-components; revisou código e adicionou testes unitários e de integração.',
        ],
      },
      {
        id: 'coopersystem',
        name: 'Coopersystem',
        role: 'Engenheiro de Software, Frontend e Mobile',
        start: '2018-10',
        end: '2020-06',
        details: [
          'Desenvolveu soluções web e mobile multiplataforma com React e React Native para projetos de clientes; evoluiu de júnior para pleno e contribuiu para a arquitetura frontend, configuração de projetos e mentoria de desenvolvedores juniores.',
        ],
      },
    ],
    education: [
      'IESB — Tecnólogo em Análise e Desenvolvimento de Sistemas, 2020–2022',
      'Universidade de Brasília — Engenharia de Software, 2017–2019 (não concluído)',
    ],
    languages: 'Português — Nativo | Inglês — C1 (Avançado)',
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
