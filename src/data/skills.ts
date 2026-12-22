export type SkillGroup = {
  /** Short, lowercase id used as the terminal argument, e.g. `skills cloud` */
  id: string
  label: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'cloud',
    label: 'Cloud & Platform',
    skills: ['Cloud computing', 'Azure Cloud & Azure DevOps', 'Kubernetes', 'Docker', 'OpenStack', 'Microservices', 'Akamai'],
  },
  {
    id: 'devops',
    label: 'DevOps & Automation',
    skills: [
      'DevOps',
      'Continuous Integration (CI)',
      'Continuous Delivery (CD)',
      'Bicep/ARM',
      'YAML',
      'SaltStack',
      'Git',
      'LogicMonitor',
      'Linux System Administration',
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    skills: [
      'Building AI agents',
      'AI-assisted development',
      'Vibe coding',
      'Claude & other LLMs',
      'Local AI development (Unsloth Studio)',
    ],
  },
  {
    id: 'dev',
    label: 'Development',
    skills: ['Web development', '.NET', 'C#', 'Python', 'TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML', 'CSS', 'jQuery'],
  },
  {
    id: 'data',
    label: 'Data',
    skills: ['SQL', 'MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'creative',
    label: 'Creative & More',
    skills: ['Web design', 'Photography', 'Photoshop', 'Lightroom', 'Search Engine Optimization (SEO)', 'Blockchain', 'Scrum'],
  },
]

/** Flat list, kept for anything that just needs every skill */
export const skills: string[] = skillGroups.flatMap((group) => group.skills)
