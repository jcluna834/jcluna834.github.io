// All the site's text lives here. A text that changes with the language is { en, es }.
const t = (en, es) => ({ en, es })

export const contact = {
  city: 'Popayán, Cauca, Colombia',
  cv: '/Julio-Luna-CV.pdf',
  email: 'jcluna834@gmail.com',
  phone: '+573122453160',
  phoneLabel: '+57 312 245 3160',
  linkedin: 'https://www.linkedin.com/in/julio-c%C3%A9sar-luna-ortega-b2a43413a/',
  github: 'https://github.com/jcluna834',
}

export const ui = {
  title: t('Julio Luna | Systems Engineer', 'Julio Luna | Ingeniero de Sistemas'),
  menu: t('Menu', 'Menú'),
  language: t('Language', 'Idioma'),
  experience: t('Experience', 'Experiencia'),
  skills: t('Skills', 'Habilidades'),
  education: t('Education', 'Formación'),
  contact: t('Contact', 'Contacto'),
  write: t('Email me', 'Escríbeme'),
  role: t('Systems Engineer, M.Sc. in Computation', 'Ingeniero de Sistemas, Magíster en Computación'),
  pitch: t(
    'I have 9+ years of experience in software engineering, cloud data engineering and technical architecture. I design and build scalable software, data integration pipelines and cloud architectures, including AI-powered applications with Snowflake Cortex AI.',
    'Tengo más de 9 años de experiencia en ingeniería de software, ingeniería de datos en la nube y arquitectura técnica. Diseño y desarrollo software escalable, pipelines de integración de datos y arquitecturas en la nube, incluidas aplicaciones de IA con Snowflake Cortex AI.',
  ),
  degree: t('M.Sc. in Computation', 'Magíster en Computación'),
  timeline: t('My work in industry since 2017, and the periods I also worked at the University of Cauca.', 'Mi trabajo en la industria desde 2017 y los periodos en que también trabajé en la Universidad del Cauca.'),
  milestones: t('Degrees and certification', 'Títulos y certificación'),
  hello: t("Let's talk", 'Hablemos'),
  invite: t('Have a project, a role or a question? Write or call, in English or Spanish.', '¿Tienes un proyecto, una vacante o una pregunta? Escríbeme o llámame, en español o en inglés.'),
  call: t('Call me', 'Llámame'),
  copy: t('Copy', 'Copiar'),
  copied: t('Copied', 'Copiado'),
  viewCv: t('View CV', 'Ver CV'),
  photo: t('Portrait of Julio Luna', 'Retrato de Julio Luna'),
  industry: t('Industry', 'Industria'),
  university: t('University of Cauca', 'Universidad del Cauca'),
  certification: t('Certification', 'Certificación'),
  courses: t('Courses', 'Cursos'),
  scholarships: t("Master's scholarships", 'Becas de maestría'),
  languages: t('Languages', 'Idiomas'),
  email: t('Email', 'Correo'),
  phone: t('Mobile', 'Celular'),
}

const months = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
}
export const formatMonth = (date, lang) => {
  const [year, month] = date.split('-')
  return `${months[lang][month - 1]} ${year}`
}

const cauca = t('University of Cauca', 'Universidad del Cauca')
const department = t('Systems Department, University of Cauca', 'Departamento de Sistemas, Universidad del Cauca')
const teacher = t('University Teacher', 'Docente universitario')
const developer = t('Development Engineer', 'Ingeniero de desarrollo')

// highlights: add items such as t('What I did', 'Lo que hice')
export const jobs = [
  { type: 'industry', role: t('Technical Architect', 'Arquitecto técnico'), org: 'Snowflake Inc.', short: 'Snowflake', start: '2022-10', end: '2026-10', highlights: [] },
  { type: 'industry', role: t('Full Stack Engineer', 'Ingeniero Full Stack'), org: 'Siigo SAS', short: 'Siigo', start: '2021-02', end: '2022-10', highlights: [] },
  { type: 'university', role: teacher, org: department, short: t('Teacher', 'Docente'), start: '2021-09', end: '2022-03', highlights: [] },
  { type: 'industry', role: developer, org: 'RINGVOZ LLC', short: 'Ringvoz', start: '2017-12', end: '2021-02', highlights: [] },
  { type: 'university', role: teacher, org: department, short: t('Teacher', 'Docente'), start: '2020-07', end: '2020-12', highlights: [] },
  { type: 'university', role: t('Systems Engineer', 'Ingeniero de sistemas'), org: cauca, short: t('Systems Engineer', 'Ingeniero de sistemas'), start: '2018-01', end: '2019-12', highlights: [] },
  { type: 'industry', role: developer, org: 'Open Systems Colombia SAS', short: 'Open Systems', start: '2017-03', end: '2017-10', highlights: [] },
]

// Points on the chart. Only the year is known, so each one sits mid-year.
export const milestones = [
  { year: 2017, name: t("Bachelor's", 'Pregrado') },
  { year: 2022, name: t("Master's", 'Maestría') },
  { year: 2025, name: 'SnowPro Core' },
]

export const skills = [
  { icon: 'data', name: t('Data and ETL/ELT', 'Datos y ETL/ELT'), wide: true, items: ['Snowflake Core', 'Snowflake Cortex AI', t('Advanced SQL', 'SQL avanzado'), 'Oracle', 'SQL Server', 'Teradata', 'PostgreSQL', 'MySQL', 'MongoDB', 'Informatica', 'Talend', 'SSIS'] },
  { icon: 'code', name: t('Programming languages', 'Lenguajes de programación'), wide: true, items: [t('Python (advanced)', 'Python (avanzado)'), t('.NET / C# (advanced)', '.NET / C# (avanzado)'), 'Java', 'JavaScript', 'TypeScript', 'PHP (Laravel, Zend)'] },
  { icon: 'cloud', name: t('Cloud and infrastructure', 'Nube e infraestructura'), items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Helm', 'Apache Kafka', 'gRPC', 'Prometheus', 'Grafana'] },
  { icon: 'check', name: t('Delivery and testing', 'Entrega y pruebas'), items: ['Git', 'GitHub Actions', 'GitLab CI/CD', 'Jenkins', 'xUnit', 'PyTest', 'JUnit'] },
  { icon: 'plan', name: t('Design and methods', 'Diseño y metodologías'), items: [t('Architecture design', 'Diseño de arquitectura'), 'UML', t('Requirements analysis', 'Análisis de requisitos'), 'Scrum', 'Kanban', 'Confluence', 'Jira', 'Notion'] },
]

export const degrees = [
  { name: t("Master's degree in Computation", 'Maestría en Computación'), org: cauca, year: '2022' },
  { name: t("Bachelor's degree in Systems Engineering", 'Ingeniería de Sistemas'), org: cauca, year: '2017' },
]

// Each list below becomes a block in Education. Empty lists are not shown.
export const courses = []
export const extras = [
  { title: ui.certification, items: [{ name: 'SnowPro Core (COF-C02)', detail: 'Snowflake, 2025' }] },
  { title: ui.courses, items: courses },
  { title: ui.scholarships, items: [
    { name: t('CreaTIC, University of Cauca', 'CreaTIC, Universidad del Cauca'), detail: t('Colombia, 2019 to 2021', 'Colombia, 2019 a 2021') },
    { name: 'CINVESTAV', detail: t('Mexico, 2017', 'México, 2017') },
  ] },
  { title: ui.languages, items: [{ name: t('English', 'Inglés'), detail: t('Professional working proficiency (B2)', 'Competencia profesional (B2)') }] },
]
