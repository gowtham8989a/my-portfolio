/**
 * Single source of truth for all portfolio content.
 * Update links / details here without touching the components.
 */

export const profile = {
  firstName: 'Gowtham',
  lastName: 'Alagarsamy',
  name: 'Gowtham Alagarsamy',
  role: 'AI & Data Science Developer',
  initials: 'GA',
  // Pulled from public GitHub commit metadata — change to your preferred address anytime.
  email: 'gowthamofficial89@gmail.com',
  github: 'https://github.com/gowtham8989a',
  githubHandle: '@gowtham8989a',
  // TODO: replace with your exact LinkedIn profile URL if this slug differs.
  linkedin: 'https://www.linkedin.com/in/gowtham-alagarsamy/',
  linkedinHandle: 'Gowtham Alagarsamy',
  availability: 'Open to opportunities',
}

export const navLinks = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'work', label: 'Work', index: '02' },
  { id: 'skills', label: 'Skills', index: '03' },
  { id: 'journey', label: 'Journey', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
]

export const hero = {
  metaLeft: '[ PORTFOLIO — 2026 ]',
  metaRight: 'AI · DATA · SOFTWARE',
  eyebrow: 'AI & Data Science Developer',
  headline: 'I turn complex data into intelligent systems — with rigor, craft, and clean code.',
  support:
    'From training deep learning models to building React interfaces and Python tools — I build things that make complex ideas useful.',
  facts: [
    { label: 'FOCUS', value: 'AI · Data Science · Software Engineering' },
    { label: 'APPROACH', value: 'Understand deeply. Build simply.' },
    { label: 'OPEN SOURCE', value: '@gowtham8989a on GitHub' },
  ],
}

export const about = {
  lead: "I'm Gowtham — an AI & Data Science developer working where data, models, and product meet.",
  statement: 'I turn messy data and ambitious ideas into intelligent systems that people can actually use.',
  paragraphs: [
    'My focus sits at the intersection of artificial intelligence, data science, and software engineering. I have trained deep learning models, built full-stack web applications, and explored how far clean data and careful evaluation can take a product.',
    'Whether I am evaluating a model, turning predictions into a Flask web app, or tuning a React interface until it feels right, the goal is the same: make complex things clear, useful, and dependable.',
    'I care about the details most people skip — the evaluation metric, the edge case, the loading state, the extra pixel. That is where good work becomes trustworthy work.',
  ],
  facts: [
    { label: 'FOCUS', value: 'AI · Data Science · Software Engineering' },
    { label: 'INTERESTS', value: 'Deep learning · Computer vision · Full-stack' },
    { label: 'APPROACH', value: 'Understand deeply. Build simply.' },
    { label: 'STATUS', value: 'Open to AI/ML & developer roles' },
  ],
  pillars: [
    {
      index: '01',
      icon: 'spark',
      title: 'AI & Machine Learning',
      body: 'From data pipelines to careful model evaluation — I like models grounded in evidence and built to be understood.',
    },
    {
      index: '02',
      icon: 'chart',
      title: 'Data Science',
      body: 'Cleaning, exploring, and visualising data until the story is clear — then turning that story into a confident decision.',
    },
    {
      index: '03',
      icon: 'code',
      title: 'Software Engineering',
      body: 'Interfaces and APIs with React, Flask, and Spring Boot — engineered to be fast, accessible, and maintainable.',
    },
  ],
}

export const featuredProject = {
  index: '01',
  label: 'DEEP LEARNING · COMPUTER VISION',
  status: 'Flask Web App',
  title: 'AI-Powered Disease Detection',
  subtitle: 'Eye Disease Prediction System (IDSS)',
  description:
    'A deep learning pipeline built on EfficientNet-B3 with PyTorch and TensorFlow/Keras, classifying retinal images across cataract, glaucoma, diabetic retinopathy, and normal eyes — wrapped in a Flask web app with authentication and prediction history.',
  highlight:
    'An end-to-end build — from EfficientNet-B3 training and evaluation to a Flask prediction web app with authentication and prediction history.',
  tags: ['Python', 'EfficientNet-B3', 'PyTorch', 'TensorFlow / Keras', 'Flask'],
  metrics: [
    { value: 'Flask', label: 'Prediction web app' },
    { value: '04', label: 'Diagnostic classes' },
    { value: '02', label: 'DL frameworks' },
  ],
  link: 'https://github.com/gowtham8989a/eye-disease-prediction-system',
  linkLabel: 'View project repo',
  footnote: 'Open source · AI/ML',
}

export const projects = [
  {
    title: 'Content Discovery App',
    category: 'FRONTEND · REACT',
    icon: 'play',
    description:
      'A React and Vite app for discovering trending and upcoming movies and TV shows — with search, carousels, REST API integration, and authentication.',
    tags: ['React', 'Vite', 'REST API'],
    link: 'https://github.com/gowtham8989a/content-discovery-app',
  },
  {
    title: 'E-Commerce Full Stack',
    category: 'FULL STACK · SPRING BOOT',
    icon: 'bag',
    description:
      'A full-stack store with JWT auth, product and cart flows, orders, and payments — React on the front end, Spring Boot and MySQL on the back end.',
    tags: ['Spring Boot', 'React', 'MySQL'],
    link: 'https://github.com/gowtham8989a/ecommerce-fullstack-app',
  },
  {
    title: 'Full-Stack Store App',
    category: 'FULL STACK · SPRING BOOT',
    icon: 'store',
    description:
      'An online store featuring product categories, cart and order flows, reviews, and user management — built with Spring Boot and React.',
    tags: ['Spring Boot', 'React', 'REST API'],
    link: 'https://github.com/gowtham8989a/fullstack-store-app',
  },
  {
    title: 'Spring Boot REST API',
    category: 'BACKEND · JAVA',
    icon: 'server',
    description:
      'A Spring Boot backend for user management with a layered controller, service, and repository architecture behind a clean REST API.',
    tags: ['Java', 'Spring Boot', 'REST API'],
    link: 'https://github.com/gowtham8989a/springboot-rest-api',
  },
  {
    title: 'Electronics Storefront',
    category: 'INTERNSHIP · FRONTEND',
    icon: 'layout',
    description:
      'A responsive electronics online shop storefront built with HTML, CSS, and JavaScript during the OctaNet web development internship.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/gowtham8989a/octanet-web-internship',
  },
]

export const skillGroups = [
  {
    id: 'ai-ml',
    index: '01',
    icon: 'spark',
    title: 'AI & Machine Learning',
    blurb: 'Models that learn from real-world data — trained, evaluated, and explained.',
    skills: [
      'PyTorch',
      'TensorFlow / Keras',
      'Computer Vision',
      'Deep Learning',
      'Transfer Learning',
      'Model Evaluation',
    ],
    featured: true,
  },
  {
    id: 'languages',
    index: '02',
    icon: 'braces',
    title: 'Languages',
    blurb: 'The grammar of everything I build.',
    skills: ['Python', 'SQL', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'data',
    index: '03',
    icon: 'chart',
    title: 'Data Science',
    blurb: 'From raw, messy data to a clear story.',
    skills: ['NumPy', 'Pandas', 'scikit-learn', 'Matplotlib', 'Seaborn', 'Jupyter', 'Pillow', 'EDA'],
  },
  {
    id: 'web',
    index: '04',
    icon: 'code',
    title: 'Web & Backend',
    blurb: 'Interfaces and APIs that make models usable.',
    skills: [
      'React',
      'Tailwind CSS',
      'Vite',
      'Flask',
      'Spring Boot',
      'REST APIs',
      'MySQL',
      'JWT Auth',
    ],
  },
  {
    id: 'tools',
    index: '05',
    icon: 'terminal',
    title: 'Tools & Workflow',
    blurb: 'How the work gets versioned, tested, and shipped.',
    skills: ['Git', 'GitHub', 'VS Code', 'Linux CLI', 'Postman', 'npm'],
  },
]

// TODO: add your exact degree + institution to the first milestone when ready.
export const milestones = [
  {
    year: 'FOUNDATION',
    tag: 'EDUCATION',
    icon: 'graduation',
    title: 'AI & Data Science Foundations',
    description:
      'Built my academic foundation across artificial intelligence, data science, and software engineering — and keep extending it through hands-on projects and open-source builds.',
  },
  {
    year: 'NOW',
    tag: 'IN PROGRESS',
    icon: 'spark',
    title: 'Building, learning, sharing',
    description:
      'Continuously shipping experiments across machine learning and full-stack development in public on GitHub — and staying open to ambitious problems worth solving.',
    current: true,
  },
]

export const journeyNote = {
  quote:
    'Every build added a new lens — data taught me rigor, engineering taught me clarity, and shipping taught me patience.',
  openTo: 'AI/ML roles · Data science projects · Interesting problems',
}
