type StrapiLike = {
  log: { info: (message: string) => void; warn: (message: string) => void; error: (message: string) => void };
  db: { query: (uid: string) => { count: () => Promise<number> } };
  entityService: { create: (uid: string, params: { data: Record<string, unknown> }) => Promise<unknown> };
};

const skills = [
  { name: 'Web App Pentesting', level: 'Expert', percentage: 95 },
  { name: 'Network Security', level: 'Advanced', percentage: 88 },
  { name: 'Next.js & TypeScript', level: 'Advanced', percentage: 86 },
  { name: 'Threat Modeling', level: 'Advanced', percentage: 84 },
  { name: 'Reverse Engineering', level: 'Intermediate', percentage: 72 },
];

const projects = [
  {
    title: 'Bug Bounty Recon Suite',
    slug: 'bug-bounty-recon-suite',
    description: 'Automated reconnaissance pipeline for subdomain discovery, HTTP probing, and attack-surface mapping.',
    techStack: ['Go', 'Amass', 'httpx', 'Docker'],
    githubLink: 'https://github.com/rastthack/recon-suite',
    liveLink: '',
    featured: true,
    publishedAt: new Date().toISOString(),
  },
  {
    title: 'JWT Attack Playground',
    slug: 'jwt-attack-playground',
    description: 'Interactive lab to practice common JWT misconfiguration attacks and hardening patterns.',
    techStack: ['Next.js', 'Node.js', 'PostgreSQL'],
    githubLink: 'https://github.com/rastthack/jwt-attack-playground',
    liveLink: '',
    featured: true,
    publishedAt: new Date().toISOString(),
  },
  {
    title: 'SOC Alert Correlator',
    slug: 'soc-alert-correlator',
    description: 'Security dashboard that correlates noisy detections into investigation-ready incidents.',
    techStack: ['Python', 'FastAPI', 'Redis', 'React'],
    githubLink: 'https://github.com/rastthack/soc-alert-correlator',
    liveLink: '',
    featured: false,
    publishedAt: new Date().toISOString(),
  },
];

const blogs = [
  {
    title: 'Bypassing Weak JWT Validation in the Wild',
    slug: 'bypassing-weak-jwt-validation-in-the-wild',
    excerpt: 'A practical writeup on identifying and exploiting weak JWT verification logic.',
    content:
      'This writeup explains a realistic JWT validation flaw, exploitation path, and remediations including algorithm pinning and strict key validation.',
    tags: ['web', 'jwt', 'auth'],
    publishedDate: new Date().toISOString().slice(0, 10),
    publishedAt: new Date().toISOString(),
  },
  {
    title: 'CTF Writeup: Chaining SSRF to Internal RCE',
    slug: 'ctf-writeup-chaining-ssrf-to-internal-rce',
    excerpt: 'Step-by-step chain from SSRF primitive to internal command execution.',
    content:
      'We enumerate SSRF sinks, pivot to internal services, and abuse unsafe command construction for code execution, then propose defense-in-depth controls.',
    tags: ['ctf', 'ssrf', 'rce'],
    publishedDate: new Date().toISOString().slice(0, 10),
    publishedAt: new Date().toISOString(),
  },
  {
    title: 'Hardening Next.js APIs Against Common Abuse',
    slug: 'hardening-nextjs-apis-against-common-abuse',
    excerpt: 'Secure defaults for validation, rate limiting, auth, and observability in Next.js APIs.',
    content:
      'A checklist-driven guide for making Next.js API routes safer in production with strict input validation, reduced attack surface, and robust logging.',
    tags: ['nextjs', 'api-security', 'defense'],
    publishedDate: new Date().toISOString().slice(0, 10),
    publishedAt: new Date().toISOString(),
  },
];

const experience = [
  {
    role: 'Senior Security Engineer',
    company: 'Red Team Labs',
    startDate: '2023-01-01',
    endDate: null,
    description: 'Led offensive assessments, coordinated remediation with engineering teams, and built internal security tooling.',
  },
  {
    role: 'Application Security Consultant',
    company: 'Independent',
    startDate: '2021-03-01',
    endDate: '2022-12-31',
    description: 'Delivered source-code reviews, penetration tests, and secure SDLC guidance for web platforms.',
  },
];

async function isCollectionEmpty(strapi: StrapiLike, uid: string) {
  const count = await strapi.db.query(uid).count();
  return count === 0;
}

async function seedCollection(strapi: StrapiLike, uid: string, data: Record<string, unknown>[]) {
  for (const item of data) {
    await strapi.entityService.create(uid, { data: item });
  }
}

export async function seedSampleData(strapi: StrapiLike) {
  const seedEnabled = process.env.SEED_SAMPLE_DATA === 'true';
  if (!seedEnabled) {
    return;
  }

  strapi.log.info('SEED_SAMPLE_DATA=true detected, checking sample data seeding requirements.');

  try {
    if (await isCollectionEmpty(strapi, 'api::skill.skill')) {
      await seedCollection(strapi, 'api::skill.skill', skills);
      strapi.log.info('Seeded sample skills.');
    }

    if (await isCollectionEmpty(strapi, 'api::project.project')) {
      await seedCollection(strapi, 'api::project.project', projects);
      strapi.log.info('Seeded sample projects.');
    }

    if (await isCollectionEmpty(strapi, 'api::blog.blog')) {
      await seedCollection(strapi, 'api::blog.blog', blogs);
      strapi.log.info('Seeded sample blog posts.');
    }

    if (await isCollectionEmpty(strapi, 'api::experience.experience')) {
      await seedCollection(strapi, 'api::experience.experience', experience);
      strapi.log.info('Seeded sample experience records.');
    }
  } catch (error) {
    strapi.log.error(`Sample data seeding failed: ${error instanceof Error ? error.message : 'unknown error'}`);
  }
}
