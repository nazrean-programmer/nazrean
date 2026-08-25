export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  status: 'In Progress' | 'Completed';
  highlights: string[];
  location: string;
}

export interface InternshipItem {
  id: string;
  role: string;
  organization: string;
  domain: string[];
  period?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  type: 'Main Project' | 'Mini Project';
  scope: string;
  description: string;
  objectives: string[];
  keyFeatures: string[];
  techStack: string[];
  databaseDesign: string[];
  iconName: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  yearOrDate: string;
  category: 'Certification' | 'Workshop' | 'Achievement' | 'Skill Certification';
  description: string;
  badgeText: string;
}

export interface SkillItem {
  name: string;
  category: 'Programming' | 'Database' | 'Data Analytics' | 'Core CS';
  level: number; // 1-100
  iconName: string;
  description: string;
}

export interface ContactInfo {
  name: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  title: string;
  bio: string;
}
