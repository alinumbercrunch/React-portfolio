// Titles, sub-titles and descriptions live under resume.experience.items.<id> and
// resume.education.items.<id> in the locale files. Period badges are not translated yet.
export const EXPERIENCE = [
  { id: "careerBreak", period: "May 2024-Present", current: true },
  { id: "rakuten", period: "Apr 2022-May 2024" },
  { id: "spottedRecruit", period: "Aug 2020 – Feb 2022" },
  { id: "robertWalters", period: "Nov 2018 – July 2020" },
  { id: "berlitz", period: "Oct 2016 - Oct 2018" },
];

export const EDUCATION = [
  { id: "leWagon", period: "June 2024 - Sep 2024" },
  { id: "wuppertal", period: "Oct 2008 - May 2016" },
];

// Shown in English in both languages.
export const TECH_STACKS_TITLE = "Tech Stacks";
export const TECH_STACKS = [
  { title: "Front-End", items: "HTML, React.js,Tailwind, CSS, Vue.js, Bootstrap, TypeScript, JavaScript (ES6)" },
  { title: "Back-End", items: "Ruby on Rails" },
  { title: "Databases", items: "PostgreSQL" },
  { title: "Version Control", items: "Git, GitHub" },
  { title: "Deployment", items: "Heroku, Render, AWS" },
  { title: "Methodologies", items: "Agile/ Scrum framework" },
  { title: "Project Management tools", items: "Notion, Jira" },
];

// `level` is the filled share of the proficiency bar, in percent. Names: resume.languages.items.<id>.
export const SPOKEN_LANGUAGES = [
  { id: "french", level: 100 },
  { id: "german", level: 100 },
  { id: "arabic", level: 100 },
  { id: "japanese", level: 75 },
  { id: "english", level: 90 },
];
