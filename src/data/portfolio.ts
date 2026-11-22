export const profile = {
  name: 'Duppala Sai Lakshmi',
  shortName: 'Sai Lakshmi',
  roles: ['Java Full Stack Developer', 'Spring Boot & Angular Engineer', 'AI-Enabled Solutions Builder'],
  summary:
    'Software Engineer with 1.6 years of experience building enterprise web applications, REST APIs and AI-powered solutions with Java, Spring Boot and Angular.',
  email: 'duppalalakshmisai@gmail.com',
  phone: '+91 88386 83797',
  phoneHref: 'tel:+918838683797',
  github: 'https://github.com/duppala-sai/',
  linkedin: 'https://www.linkedin.com/in/duppala-sai-lakshmi-018aaa264/',
  resume: '/resume.pdf',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const about = [
  "I'm a Java Full Stack Developer who enjoys turning real business workflows into clean, dependable software. I work across Spring Boot services, Angular front-ends and relational databases, and I care about validations, security and performance as much as features.",
  "Recently I've been building AI-enabled products — a WhatsApp chatbot for a battery manufacturing enterprise and an AI-driven placement platform with mock-interview feedback — and testing them with JMeter and OWASP ZAP before they ship.",
];

export const stats = [
  { value: 1.6, decimals: 1, suffix: '', label: 'Years of experience' },
  { value: 4, decimals: 0, suffix: '+', label: 'Projects built' },
  { value: 3, decimals: 0, suffix: '+', label: 'Certifications' },
];

export const skills: { title: string; items: string[] }[] = [
  { title: 'Programming', items: ['Java', 'JavaScript', 'TypeScript'] },
  { title: 'Backend', items: ['Spring Boot', 'REST APIs', 'C# / .NET (basic)'] },
  { title: 'Frontend', items: ['Angular', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'Databases', items: ['MySQL', 'SQL Server'] },
  { title: 'AI & Integrations', items: ['LLM / API integration', 'Chatbot workflows', 'AI-assisted features'] },
  { title: 'Testing & Tools', items: ['JMeter', 'OWASP ZAP', 'Postman', 'Git', 'GitHub', 'IntelliJ IDEA', 'VS Code'] },
];

export const experience = [
  {
    period: 'Sep 2025 — Present',
    title: 'Software Engineer',
    company: 'JumpStartNinja Technologies',
    points: [
      'Build and maintain enterprise applications for a leading battery manufacturing enterprise using Java, Spring Boot, Angular, TypeScript and MySQL.',
      'Develop REST APIs and backend services covering business logic, validations, database operations and integrations.',
      'Build Angular components, forms and front-end to back-end integrations for registration, customer service, complaint handling and admin workflows.',
      'Developed a WhatsApp chatbot integrating backend APIs and AI for battery, dealer and warranty queries for a battery manufacturing company.',
      'Contributed to an AI-powered placement platform with AI-based mock interview feedback.',
      'Performed load testing with JMeter and security checks (SQL injection, API testing) with OWASP ZAP.',
    ],
  },
  {
    period: 'Jun 2025 — Sep 2025',
    title: 'Campus Recruiter',
    company: 'Fresherfy Technologies Pvt. Ltd.',
    points: [
      'Supported technical recruitment: candidate screening, interview coordination and communication with hiring teams.',
    ],
  },
];

export const projects = [
  {
    icon: '⚙️',
    title: 'Enterprise Application Development',
    description:
      'Enterprise web apps and backend services supporting business workflows, validations, data operations and role-based functionality.',
    tags: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'MySQL'],
  },
  {
    icon: '💬',
    title: 'WhatsApp Chatbot',
    description:
      'Automates battery, dealer and warranty queries by integrating backend APIs and AI for product lookup and dealer information.',
    tags: ['.NET Core', 'SQL Server', 'WhatsApp Business API', 'OpenAI APIs'],
  },
  {
    icon: '🤖',
    title: 'Agentic AI Placement Platform',
    description:
      'Student profiles, job application workflows and role-based access, with an AI mock-interview that gives feedback and scoring.',
    tags: ['C# / .NET Core', 'React', 'TypeScript', 'Tailwind', 'EF Core'],
  },
  {
    icon: '🌾',
    title: 'Digital Raithu Bazar',
    description:
      'A Java-based farmer marketplace supporting product listings and price management for direct farmer-to-consumer interactions.',
    tags: ['Java', 'MySQL'],
  },
];

export const education = [
  { period: '2021 — 2025', title: 'B.Tech, Computer Science & Engineering', place: 'Sri Venkateshwara Engineering College, Tirupati', score: '85%' },
  { period: '2019 — 2021', title: 'Intermediate (MPC)', place: 'Narayana Junior College, Nellore', score: '98.1%' },
  { period: '2019', title: 'SSC', place: 'Sri Chaithanya Techno School, Nellore', score: '10 CGPA' },
];

export const certifications = [
  { title: 'TalentNext Core Java Course', issuer: 'Wipro' },
  { title: 'Java Certification', issuer: 'Infosys' },
  { title: 'Data Structures & Algorithms using Java', issuer: 'Infosys' },
];
