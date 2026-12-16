// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  the site — no component changes needed.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Suguna',
  surname: 'M',
  role: 'Full Stack Developer · B.Tech AI & DS',
  location: 'Kovilambakkam, Chennai',
  city: 'Chennai',
  coords: '12.9416° N, 80.1849° E',
  timezone: 'Asia/Kolkata',
  tzLabel: 'IST',
  email: 'suguna.ai.ds@gmail.com',
  phone: '+91 93614 69016',
  phoneHref: 'tel:+919361469016',
  availability: 'Open to internships & full-stack opportunities',
  heroLine: ['Engineering', 'useful software,', 'one thoughtful', 'build at a time.'],
  heroItalic: 'thoughtful',
  intro:
    'B.Tech student in Artificial Intelligence & Data Science, building full-stack applications with Java, Spring Boot and React — and passionate about contributing to real-world software projects.',
  statement:
    'An AI & Data Science student who loves turning ideas into working software — secure backends, clean interfaces, and a little intelligence where it matters.',
  ring: 'FULL STACK DEVELOPER · CHENNAI · CLASS OF 2027 · ',
  about: [
    'I’m an ambitious B.Tech student specialising in Artificial Intelligence & Data Science, skilled in Java full-stack development and modern web technologies. I enjoy building functional applications that solve real problems for real people.',
    'My recent work, FoodBridge AI, brings it all together — a Spring Boot and React platform that connects food donors with NGOs and uses AI to assess food safety. I also completed hands-on Full Stack Web Development training at Greens Technology.',
  ],
  stats: [
    { value: 8.34, decimals: 2, suffix: '', label: 'CGPA in B.Tech AI & Data Science' },
    { value: 86.66, decimals: 2, suffix: '%', label: 'Higher Secondary Certificate' },
    { value: 20, decimals: 0, suffix: '+', label: 'Tools & technologies in my toolkit' },
  ],
}

export const education = [
  {
    years: '2023 — 2027',
    title: 'B.Tech — Artificial Intelligence & Data Science',
    place: 'New Prince Shri Bhavani College of Engineering and Technology',
    score: 'CGPA 8.34',
  },
  {
    years: '2022 — 2023',
    title: 'Higher Secondary Certificate',
    place: 'Christ the King Matriculation Higher Secondary School',
    score: '86.66%',
  },
  {
    years: '2020 — 2021',
    title: 'Secondary School Leaving Certificate',
    place: 'Christ the King Matriculation Higher Secondary School',
    score: 'Passed',
  },
]

export const socials = [
  { label: 'GitHub', handle: '@Suguna-M', href: 'https://github.com/Suguna-M' },
  { label: 'LinkedIn', handle: 'in/suguna-m-25b574320', href: 'https://www.linkedin.com/in/suguna-m-25b574320' },
  { label: 'Phone', handle: '+91 93614 69016', href: 'tel:+919361469016' },
]

export const marquee = [
  'Java',
  'Spring Boot',
  'React.js',
  'Python',
  'MySQL',
  'JavaScript',
  'Spring Security',
  'REST APIs',
  'HTML & CSS',
  'Hibernate',
  'Git',
  'Jupyter',
  'Amazon Linux',
]

export const projects = [
  {
    id: 'foodbridge',
    index: '01',
    title: 'FoodBridge AI',
    kind: 'AI-powered smart food redistribution platform',
    badge: 'Featured',
    role: 'Full-stack developer',
    facts: [
      { label: 'Role', value: 'Full-stack developer' },
      { label: 'Platform', value: 'Web · REST API' },
    ],
    summary:
      'A full-stack platform that connects food donors with NGOs and receivers, so surplus food reaches people instead of going to waste.',
    challenge:
      'Surplus food often goes to waste because there’s no simple, trustworthy way for donors to reach the NGOs and receivers who need it — or to know the food is still safe to share.',
    approach:
      'Built a Spring Boot backend with JWT authentication and role-based access control for donors, NGOs and receivers, secure donation workflows, REST APIs with JPA/Hibernate on MySQL, a React front end, and an AI-powered food-safety assessment using OpenRouter.',
    outcome: [
      { value: 'JWT', label: 'Authentication with role-based access control (RBAC)' },
      { value: 'AI', label: 'Food-safety assessment powered by OpenRouter' },
      { value: 'REST', label: 'APIs built with Spring Boot, JPA & Hibernate' },
    ],
    stack: ['React.js', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Spring Data JPA', 'OpenRouter AI'],
    tone: 'sage',
    link: 'https://github.com/Suguna-M',
    linkLabel: 'View on GitHub',
  },
]

export const certificates = [
  {
    title: 'Full Stack Web Development',
    issuer: 'Greens Technology',
    detail: 'Hands-on training covering Java, Spring Boot, React.js, MySQL and RESTful APIs.',
    topics: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'RESTful APIs'],
  },
]

export const skills = [
  {
    group: 'Programming',
    note: 'Core languages',
    items: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    group: 'Web & Frameworks',
    note: 'Where I build',
    items: ['HTML', 'CSS', 'React.js', 'Spring Boot', 'REST APIs'],
  },
  {
    group: 'Backend & Data',
    note: 'What powers it',
    items: ['MySQL', 'Spring Data JPA', 'Hibernate', 'Spring Security', 'JWT & RBAC'],
  },
  {
    group: 'Tools & Platforms',
    note: 'How I ship',
    items: ['IntelliJ & Eclipse', 'VS Code', 'Jupyter Notebook', 'Postman', 'Git & GitHub', 'Amazon Linux & Windows'],
  },
]
