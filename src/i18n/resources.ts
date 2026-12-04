const en = {
  nav: {
    home: 'Home',
    work: 'Work',
    career: 'Career',
    blog: 'Writing',
    resume: 'Resume',
    contact: 'Contact',
    language: 'Language',
    theme: 'Color theme',
    light: 'Light',
    dark: 'Dark',
    skip: 'Skip to content',
  },
  home: {
    title: 'Fabrício Monteiro',
    role: 'Software engineer · Frontend & full stack',
    intro:
      'Hi, I’m Fab. I build web product interfaces and work on the systems behind them, from React and TypeScript to APIs and integrations.',
    personal:
      'Away from the keyboard, I’m usually playing guitar or watching a movie.',
    portrait: 'Portrait of Fabrício Monteiro',
    selected: 'Selected work',
    workIntro: 'Select a project to read about my contribution.',
    contribution: 'My contribution',
    career: 'Career',
    skills: 'How I work',
    welcome: 'Welcome to my space',
  },
  contact: {
    email: 'Write me',
    elsewhere: 'Elsewhere',
  },
  footer: {
    location: 'brasilia, brazil',
  },
  blog: {
    title: 'Writing',
    intro: 'Notes on software, work, and life along the way.',
    back: 'All posts',
    original: 'In English',
    by: 'By {{author}}',
  },
  resume: {
    title: 'Resume',
    role: 'Software Engineer | Frontend Engineering and Full-Stack Delivery',
    website: 'Website',
    download: 'Download English PDF',
    summary: 'Profile',
    experience: 'Work Experience',
    skills: 'Skills',
    education: 'Education',
    languages: 'Languages',
  },
};

const ptBR: typeof en = {
  nav: {
    home: 'Início',
    work: 'Projetos',
    career: 'Carreira',
    blog: 'Textos',
    resume: 'Currículo',
    contact: 'Contato',
    language: 'Idioma',
    theme: 'Tema de cores',
    light: 'Claro',
    dark: 'Escuro',
    skip: 'Ir para o conteúdo',
  },
  home: {
    title: 'Fabrício Monteiro',
    role: 'Engenheiro de software · Frontend e full stack',
    intro:
      'Oi, eu sou o Fab. Desenvolvo interfaces para produtos web e também trabalho nos sistemas por trás delas, de React e TypeScript a APIs e integrações.',
    personal:
      'Longe do teclado, geralmente estou tocando violão ou assistindo a um filme.',
    portrait: 'Retrato de Fabrício Monteiro',
    selected: 'Projetos selecionados',
    workIntro: 'Selecione um projeto para conhecer minha contribuição.',
    contribution: 'Minha contribuição',
    career: 'Carreira',
    skills: 'Como eu trabalho',
    welcome: 'Bem-vindos ao meu espaço',
  },
  contact: {
    email: 'Me escreva',
    elsewhere: 'Em outras redes',
  },
  footer: {
    location: 'Brasília, Brasil',
  },
  blog: {
    title: 'Textos',
    intro: 'Notas sobre software, trabalho e o que acontece pelo caminho.',
    back: 'Todos os textos',
    original: 'Em inglês',
    by: 'Por {{author}}',
  },
  resume: {
    title: 'Currículo',
    role: 'Engenheiro de Software | Frontend e Desenvolvimento Full Stack',
    website: 'Website',
    download: 'Baixar PDF em português',
    summary: 'Perfil',
    experience: 'Experiência Profissional',
    skills: 'Competências',
    education: 'Formação',
    languages: 'Idiomas',
  },
};

export const resources = {
  en: { translation: en },
  'pt-BR': { translation: ptBR },
};
