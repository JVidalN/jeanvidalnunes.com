/**
 * UI + localized profile copy. English default; Portuguese via locale toggle.
 */
const i18n = {
  en: {
    flags: { en: 'EN', pt: 'PT' },
    theme: { light: 'Light', dark: 'Dark' },
    connect: 'Connect',
    cases: 'Cases',
    writing: 'Writing',
    experience: 'Experience',
    skillsEducation: 'Skills & education',
    about: 'About',
    careerTimeline: 'Career timeline',
    careerMeta: (n) => `${n} roles · one highlight each`,
    skillsTitle: 'Stack, languages, education',
    skillsMeta: 'Day-to-day tools and background',
    email: 'Email',
    cv: 'CV',
    minRead: (n) => `${n} min read`,
    article: 'Article',
    noPosts: 'No posts loaded yet.',
    close: 'Close',
    emptyTitle: 'Nothing open',
    emptyBody:
      'Click an item on the left — cases, writing, or about — and it opens here.',
    context: 'Context',
    whatIOwned: 'What I owned',
    outcome: 'Outcome',
    casePrivateNote:
      'Employer/client work — source stays private. Public samples live on GitHub when they exist.',
    articleSource: 'Originally published elsewhere ·',
    openOnDevto: 'Open on Dev.to',
    experienceMeta: 'One highlight per role · full bullets on CV / LinkedIn',
    languages: 'Languages',
    education: 'Education',
    title: 'Full Stack Software Engineer',
    location: 'Salvador, Brazil',
    aboutParagraphs: [
      'Full Stack Software Engineer with 13+ years building systems in fintech, energy, education, and logistics — mainly .NET/C#, SQL Server, Azure, and TypeScript on Vue and React.',
      'This site is a connection hub: cases and writing that LinkedIn, GitHub, YouTube and Dev.to don’t surface as clearly — plus Email and CV in the header.',
    ],
    languageLevels: [
      { name: 'English', level: 'Full professional' },
      { name: 'Portuguese', level: 'Native' },
      { name: 'Spanish', level: 'Elementary' },
    ],
    skillGroups: [
      {
        label: 'Backend',
        items: [
          '.NET / ASP.NET Core',
          'C#',
          'SQL Server',
          'Entity Framework / Dapper',
          'REST / GraphQL',
          'RabbitMQ',
          'Microservices',
        ],
      },
      {
        label: 'Frontend',
        items: ['TypeScript', 'React', 'Vue', 'Next.js'],
      },
      {
        label: 'Cloud & delivery',
        items: ['Azure', 'Azure DevOps', 'Datadog', 'Docker'],
      },
      {
        label: 'Practices',
        items: [
          'TDD',
          'Design patterns',
          'Mentoring',
          'AI in the delivery flow',
        ],
      },
    ],
    educationItems: [
      {
        degree: 'Postgraduate Degree',
        subject: 'MBA People Management and Leadership',
        institution: 'UNIJORGE - Centro Universitário Jorge Amado',
      },
      {
        degree: "Bachelor's Degree",
        subject: 'Information Technology',
        institution: 'UNEB - Universidade do Estado da Bahia',
      },
    ],
    experienceItems: [
      {
        role: 'Full Stack Software Engineer',
        company: 'Dev.Pro',
        period: 'Nov 2023 – Dec 2026',
        place: 'Remote, United States',
        highlight:
          'Supported a US sales app (payment, payroll, POS) used by about 13,000 salespeople and processing over 50% of annual gross profit; later payroll work included onboarding, permission/save fixes, and an expenses-to-payroll integration.',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'Localiza&Co',
        period: 'Jan 2026 – Nov 2026',
        place: 'Remote, Brazil',
        highlight:
          'Parts logistics platform: brought third-party delivery tracking into the backoffice and integrated a third-party WMS so fast-moving parts stayed in stock without the costly reorder loop.',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'K2 Partnering Solutions',
        period: 'Feb 2023 – Nov 2023',
        place: 'Remote, Brazil',
        highlight:
          'Energisa-scale internal systems and a Heineken campaign-page engine — Strategy Pattern for branching rules, standardized .resx validation messages, plus Azure DevOps extensions and junior mentoring.',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'Equals',
        period: 'Nov 2021 – Nov 2023',
        place: 'Remote, Brazil',
        highlight:
          'Merchant financial portal: put unit tests/TDD into the sprint cycle, migrated hot paths toward Dapper, and built a React Design System (Storybook) including a composite Table.',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'K2 Partnering Solutions',
        period: 'Nov 2022 – Dec 2022',
        place: 'Remote, Brazil',
        highlight:
          'Driver logistics portal for agricultural inputs — shipped day-to-day features and fixed critical blockers in the flow.',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'Ânima Educação',
        period: 'Apr 2021 – Nov 2021',
        place: 'Brazil',
        highlight:
          'Digital diplomas and university systems — automated issuance to cut manual errors, and ran a public TDD knowledge transfer (.NET xUnit + Jest).',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'Coelba',
        period: 'Nov 2013 – Apr 2021',
        place: 'Brazil',
        highlight:
          'Energy-group digital channels and financial systems — automated reports (~55% faster generation) and grew the customer phone database from ~400K to ~6M.',
      },
    ],
    caseStudies: [
      {
        title: 'US sales and payroll platforms',
        company: 'Dev.Pro',
        context:
          'Remote contract on US payment, payroll and sales products — one engagement across sales/CRM, then mid-market payroll.',
        contribution:
          'Fixed high/critical issues and shipped features across AngularJS, Vue, WebForms and .NET; later owned onboarding, permission/save fixes, and an expenses-to-payroll integration.',
        outcome:
          'Sales app used by about 13,000 salespeople and processing over 50% of annual gross profit; cut a slow internal flow from 1.5–3 minutes to about 1 minute or less.',
        stack: [
          'ASP.NET Core',
          'C#',
          'SQL Server',
          'Azure',
          'RabbitMQ',
          'Vue',
          'Datadog',
        ],
      },
      {
        title: 'Parts logistics for workshops and DCs',
        company: 'Localiza&Co',
        context:
          'Platform for requesting, transporting and delivering spare parts — backend-first full stack, plus driver mobile changes.',
        contribution:
          'Brought third-party delivery tracking into the backoffice and integrated a third-party WMS (webhooks/APIs) at a new distribution center; grounded changes with a full day of field shadowing.',
        outcome:
          'Day-to-day ops stopped depending on the external tracking tool; fast-moving parts stayed in stock instead of the costly find → quote → wait → redo loop.',
        stack: [
          '.NET 8',
          'C#',
          'SQL Server',
          'Azure',
          'React',
          'GraphQL',
          'Datadog',
        ],
      },
      {
        title: 'Merchant portal and design system',
        company: 'Equals',
        context:
          'Client/financial portal for merchants managing POS money, plus internal tooling around that product.',
        contribution:
          'Put unit tests/TDD into the sprint cycle, migrated hot data paths toward Dapper, and built a React Design System (Storybook) including a composite Table.',
        outcome:
          'Safer changes before coding grew; public write-ups on the Design System, FE practices and TDD as proof of the approach.',
        stack: [
          '.NET',
          'C#',
          'Dapper',
          'SQL Server',
          'React',
          'TypeScript',
          'Storybook',
        ],
        link: {
          label: 'Article: React composite Table',
          href: 'https://dev.to/jvidaln/how-chatgpt-helped-me-build-an-awesome-react-component-1i77',
        },
      },
    ],
  },
  pt: {
    flags: { en: 'EN', pt: 'PT' },
    theme: { light: 'Clara', dark: 'Escura' },
    connect: 'Conectar',
    cases: 'Cases',
    writing: 'Escrita',
    experience: 'Experiência',
    skillsEducation: 'Skills & formação',
    about: 'Sobre',
    careerTimeline: 'Linha do tempo',
    careerMeta: (n) => `${n} posições · um destaque cada`,
    skillsTitle: 'Stack, idiomas, formação',
    skillsMeta: 'Ferramentas do dia a dia e background',
    email: 'Email',
    cv: 'CV',
    minRead: (n) => `${n} min de leitura`,
    article: 'Artigo',
    noPosts: 'Nenhum post carregado ainda.',
    close: 'Fechar',
    emptyTitle: 'Nada aberto',
    emptyBody:
      'Clique em um item à esquerda — cases, escrita ou sobre — e ele abre aqui.',
    context: 'Contexto',
    whatIOwned: 'O que eu conduzi',
    outcome: 'Resultado',
    casePrivateNote:
      'Trabalho de empregador/cliente — código permanece privado. Amostras públicas ficam no GitHub quando existem.',
    articleSource: 'Publicado originalmente em outro lugar ·',
    openOnDevto: 'Abrir no Dev.to',
    experienceMeta: 'Um destaque por posição · bullets completos no CV / LinkedIn',
    languages: 'Idiomas',
    education: 'Formação',
    title: 'Full Stack Software Engineer',
    location: 'Salvador, Brasil',
    aboutParagraphs: [
      'Full Stack Software Engineer com 13+ anos construindo sistemas em fintech, energia, educação e logística — principalmente .NET/C#, SQL Server, Azure e TypeScript em Vue e React.',
      'Este site é um hub de conexão: cases e escrita que LinkedIn, GitHub, YouTube e Dev.to não mostram com a mesma clareza — além de Email e CV no topo.',
    ],
    languageLevels: [
      { name: 'Inglês', level: 'Profissional completo' },
      { name: 'Português', level: 'Nativo' },
      { name: 'Espanhol', level: 'Básico' },
    ],
    skillGroups: [
      {
        label: 'Backend',
        items: [
          '.NET / ASP.NET Core',
          'C#',
          'SQL Server',
          'Entity Framework / Dapper',
          'REST / GraphQL',
          'RabbitMQ',
          'Microservices',
        ],
      },
      {
        label: 'Frontend',
        items: ['TypeScript', 'React', 'Vue', 'Next.js'],
      },
      {
        label: 'Cloud & entrega',
        items: ['Azure', 'Azure DevOps', 'Datadog', 'Docker'],
      },
      {
        label: 'Práticas',
        items: [
          'TDD',
          'Design patterns',
          'Mentoria',
          'IA no fluxo de entrega',
        ],
      },
    ],
    educationItems: [
      {
        degree: 'Pós-graduação',
        subject: 'MBA Gestão de Pessoas e Liderança',
        institution: 'UNIJORGE - Centro Universitário Jorge Amado',
      },
      {
        degree: 'Graduação',
        subject: 'Tecnologia da Informação',
        institution: 'UNEB - Universidade do Estado da Bahia',
      },
    ],
    experienceItems: [
      {
        role: 'Full Stack Software Engineer',
        company: 'Dev.Pro',
        period: 'Nov 2023 – Dez 2026',
        place: 'Remoto, Estados Unidos',
        highlight:
          'Apoiei um app de vendas nos EUA (pagamento, folha, POS) usado por cerca de 13 mil vendedores e responsável por mais de 50% do lucro bruto anual; depois, no payroll, onboarding, correções de permissão/salvamento e integração de despesas com a folha.',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'Localiza&Co',
        period: 'Jan 2026 – Nov 2026',
        place: 'Remoto, Brasil',
        highlight:
          'Plataforma de logística de peças: levei o tracking de entrega de terceiros para o backoffice e integrei um WMS externo para peças de alta rotatividade ficarem em estoque sem o ciclo caro de recompra.',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'K2 Partnering Solutions',
        period: 'Fev 2023 – Nov 2023',
        place: 'Remoto, Brasil',
        highlight:
          'Sistemas internos em escala Energisa e motor de páginas de campanha Heineken — Strategy Pattern para regras ramificadas, mensagens .resx padronizadas, extensões Azure DevOps e mentoria de júnior.',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'Equals',
        period: 'Nov 2021 – Nov 2023',
        place: 'Remoto, Brasil',
        highlight:
          'Portal financeiro de merchants: coloquei testes unitários/TDD no ciclo de sprint, migrei caminhos quentes para Dapper e construí um Design System React (Storybook), incluindo uma Table composta.',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'K2 Partnering Solutions',
        period: 'Nov 2022 – Dez 2022',
        place: 'Remoto, Brasil',
        highlight:
          'Portal de logística de motoristas para insumos agrícolas — features do dia a dia e correção de bloqueios críticos no fluxo.',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'Ânima Educação',
        period: 'Abr 2021 – Nov 2021',
        place: 'Brasil',
        highlight:
          'Diplomas digitais e sistemas universitários — emissão automatizada para reduzir erros manuais, e um knowledge transfer público de TDD (.NET xUnit + Jest).',
      },
      {
        role: 'Full Stack Software Engineer',
        company: 'Coelba',
        period: 'Nov 2013 – Abr 2021',
        place: 'Brasil',
        highlight:
          'Canais digitais e sistemas financeiros do grupo de energia — relatórios automatizados (~55% mais rápidos) e base de telefones de clientes de ~400 mil para ~6 milhões.',
      },
    ],
    caseStudies: [
      {
        title: 'Plataformas de vendas e folha nos EUA',
        company: 'Dev.Pro',
        context:
          'Contrato remoto em produtos de pagamento, folha e vendas nos EUA — um engajamento em sales/CRM e depois payroll mid-market.',
        contribution:
          'Corrigi issues high/critical e entreguei features em AngularJS, Vue, WebForms e .NET; depois cuidei de onboarding, correções de permissão/salvamento e integração de despesas com a folha.',
        outcome:
          'App de vendas usado por cerca de 13 mil vendedores e responsável por mais de 50% do lucro bruto anual; reduzi um fluxo interno lento de 1,5–3 minutos para cerca de 1 minuto ou menos.',
        stack: [
          'ASP.NET Core',
          'C#',
          'SQL Server',
          'Azure',
          'RabbitMQ',
          'Vue',
          'Datadog',
        ],
      },
      {
        title: 'Logística de peças para oficinas e CDs',
        company: 'Localiza&Co',
        context:
          'Plataforma para solicitar, transportar e entregar peças — full stack com ênfase em backend, além de mudanças no app do motorista.',
        contribution:
          'Levei o tracking de entrega de terceiros para o backoffice e integrei um WMS externo (webhooks/APIs) em um novo centro de distribuição; embasei as mudanças com um dia de shadowing em campo.',
        outcome:
          'A operação diária deixou de depender da ferramenta externa de tracking; peças de alta rotatividade ficaram em estoque em vez do ciclo caro buscar → cotar → esperar → refazer.',
        stack: [
          '.NET 8',
          'C#',
          'SQL Server',
          'Azure',
          'React',
          'GraphQL',
          'Datadog',
        ],
      },
      {
        title: 'Portal de merchants e design system',
        company: 'Equals',
        context:
          'Portal financeiro para merchants gerenciarem dinheiro do POS, além de tooling interno em torno do produto.',
        contribution:
          'Coloquei testes unitários/TDD no ciclo de sprint, migrei caminhos quentes de dados para Dapper e construí um Design System React (Storybook), incluindo uma Table composta.',
        outcome:
          'Mudanças mais seguras antes do código crescer; artigos públicos sobre Design System, práticas de FE e TDD como prova da abordagem.',
        stack: [
          '.NET',
          'C#',
          'Dapper',
          'SQL Server',
          'React',
          'TypeScript',
          'Storybook',
        ],
        link: {
          label: 'Artigo: Table composta em React',
          href: 'https://dev.to/jvidaln/how-chatgpt-helped-me-build-an-awesome-react-component-1i77',
        },
      },
    ],
  },
};

export default i18n;
