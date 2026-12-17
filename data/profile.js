/**
 * Shared identity + English defaults for legacy components.
 * Workspace bilingual copy lives in data/i18n.js.
 */
import i18n from './i18n';

const en = i18n.en;

const profile = {
  name: 'Jean Nunes',
  title: en.title,
  headlineFocus: '.NET · C# · TypeScript · Azure',
  location: en.location,
  email: 'j.vidalnunes@gmail.com',
  photo: '/images/jean-nunes-v2.jpg',
  cvPath: '/assets/Jean_Vidal_Resume.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/jvidalnunes' },
    { label: 'GitHub', href: 'https://github.com/jvidaln' },
    { label: 'YouTube', href: 'https://youtube.com/jvidalnunes' },
    { label: 'Dev.to', href: 'https://dev.to/jvidaln' },
  ],
  metaDescription:
    'Full Stack Software Engineer focused on .NET, C#, TypeScript, Azure and SQL Server. Based in Salvador, Brazil.',
  about: en.aboutParagraphs,
  languages: en.languageLevels,
  experience: en.experienceItems,
  skillGroups: en.skillGroups,
  education: en.educationItems,
  caseStudies: en.caseStudies,
};

export default profile;
