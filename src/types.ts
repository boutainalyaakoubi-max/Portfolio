export interface Experience {
  id: string;
  role: string;
  company: string;
  projectOrDivision?: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  type: 'CDI' | 'Stage' | 'Projet' | 'Mission' | 'Contrat';
  category: 'HSE' | 'Qualité' | 'Production' | 'Procédés' | 'Amélioration Continue';
  badgeColor: string;
  summary: string;
  responsibilities: string[];
  keyAchievements: string[];
  toolsAndStandards: string[];
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  description?: string;
  highlights: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Procédés & Chimie' | 'QHSE & Sécurité' | 'Qualité & Agroalimentaire' | 'Data & Power BI';
  period: string;
  clientOrContext: string;
  impactMetric: string;
  impactLabel: string;
  description: string;
  objectives: string[];
  methodology: string[];
  results: string[];
  technologies: string[];
  imageAlt: string;
}

export interface Certification {
  id: string;
  code: string;
  title: string;
  issuer: string;
  category: 'Qualité' | 'Environnement & Énergie' | 'Laboratoire & Santé' | 'Agro & Cosmétique' | 'Soft Skills';
  description: string;
  badge: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 1 to 100
    details: string;
    tags?: string[];
  }[];
}

export interface Language {
  name: string;
  level: string;
  proficiency: number; // 1 to 100
  comment: string;
}
