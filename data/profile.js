/**
 * Lean site copy sourced from CV V4 (Jean_Nunes_CV V4.pdf).
 * Full bullets and certifications live in the PDF + LinkedIn — keep this short.
 */
const profile = {
  name: 'Jean Nunes',
  title: 'Full Stack Software Engineer',
  headlineFocus: '.NET · C# · TypeScript · Azure',
  location: 'Salvador, Brazil',
  email: 'j.vidalnunes@gmail.com',
  cvPath: '/assets/Jean_Vidal_Resume.pdf',
  metaDescription:
    'Full Stack Software Engineer focused on .NET, C#, TypeScript, Azure and SQL Server. Based in Salvador, Brazil.',
  about: [
    'Full Stack Software Engineer with 13+ years building systems in fintech, energy, education, and logistics — mainly .NET/C#, SQL Server, Azure, and TypeScript on Vue and React.',
    'This site is a connection hub: links to LinkedIn, GitHub, YouTube and Dev.to, plus selected work and writing that those networks don’t show as clearly. Download the CV for the full history.',
  ],
  languages: [
    { name: 'English', level: 'Full professional' },
    { name: 'Portuguese', level: 'Native' },
    { name: 'Spanish', level: 'Elementary' },
  ],
  experience: [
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
  education: [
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
  /** Depth over repo grids — 3 cases; full bullets stay on CV/LinkedIn. */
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
      stack: ['.NET 8', 'C#', 'SQL Server', 'Azure', 'React', 'GraphQL', 'Datadog'],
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
      stack: ['.NET', 'C#', 'Dapper', 'SQL Server', 'React', 'TypeScript', 'Storybook'],
      link: {
        label: 'Article: React composite Table',
        href: 'https://dev.to/jvidaln/how-chatgpt-helped-me-build-an-awesome-react-component-1i77',
      },
    },
  ],
};

export default profile;
