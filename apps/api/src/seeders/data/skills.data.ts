import type {
  CatalogGroup,
  CatalogRoot,
} from '@softsurgery/nsa-reference-types/interfaces/catalog.interface';

export const skillRoot: CatalogRoot = {
  id: 'skill',
  label: 'Skill',
  description: 'Parent reference type for all skills',
  translations: {
    en: 'Skill',
    fr: 'Compétence',
    ar: 'المهارة',
  },
};

export const skills: CatalogGroup[] = [
  {
    label: 'AI Ethics',
    translations: {
      en: 'AI Ethics',
      fr: "Éthique de l'IA",
      ar: 'أخلاقيات الذكاء الاصطناعي',
    },
  },
  {
    label: 'Analytics',
    translations: {
      en: 'Analytics',
      fr: 'Analytique',
      ar: 'التحليلات',
    },
  },
  {
    label: 'Animal Care',
    translations: {
      en: 'Animal Care',
      fr: 'Soins aux animaux',
      ar: 'رعاية الحيوانات',
    },
  },
  {
    label: 'Artificial Intelligence',
    translations: {
      en: 'Artificial Intelligence',
      fr: 'Intelligence artificielle',
      ar: 'الذكاء الاصطناعي',
    },
  },
  {
    label: 'Backend Development',
    translations: {
      en: 'Backend Development',
      fr: 'Développement backend',
      ar: 'تطوير الواجهة الخلفية',
    },
  },
  {
    label: 'Blockchain',
    translations: {
      en: 'Blockchain',
      fr: 'Blockchain',
      ar: 'البلوكشين',
    },
  },
  {
    label: 'Brand Strategy',
    translations: {
      en: 'Brand Strategy',
      fr: 'Stratégie de marque',
      ar: 'استراتيجية العلامة التجارية',
    },
  },
  {
    label: 'Business Analysis',
    translations: {
      en: 'Business Analysis',
      fr: 'Analyse métier',
      ar: 'تحليل الأعمال',
    },
  },
  {
    label: 'Business Development',
    translations: {
      en: 'Business Development',
      fr: 'Développement commercial',
      ar: 'تطوير الأعمال',
    },
  },
  {
    label: 'Cloud Computing',
    translations: {
      en: 'Cloud Computing',
      fr: 'Informatique en nuage',
      ar: 'الحوسبة السحابية',
    },
  },
  {
    label: 'Coaching',
    translations: {
      en: 'Coaching',
      fr: 'Coaching',
      ar: 'التدريب والتوجيه',
    },
  },
  {
    label: 'Content Creation',
    translations: {
      en: 'Content Creation',
      fr: 'Création de contenu',
      ar: 'إنشاء المحتوى',
    },
  },
  {
    label: 'Copywriting',
    translations: {
      en: 'Copywriting',
      fr: 'Rédaction publicitaire',
      ar: 'كتابة الإعلانات',
    },
  },
  {
    label: 'Cryptography',
    translations: {
      en: 'Cryptography',
      fr: 'Cryptographie',
      ar: 'التشفير',
    },
  },
  {
    label: 'Cybersecurity',
    translations: {
      en: 'Cybersecurity',
      fr: 'Cybersécurité',
      ar: 'الأمن السيبراني',
    },
  },
  {
    label: 'Data Analysis',
    translations: {
      en: 'Data Analysis',
      fr: 'Analyse de données',
      ar: 'تحليل البيانات',
    },
  },
  {
    label: 'Data Engineering',
    translations: {
      en: 'Data Engineering',
      fr: 'Ingénierie des données',
      ar: 'هندسة البيانات',
    },
  },
  {
    label: 'Data Science',
    translations: {
      en: 'Data Science',
      fr: 'Science des données',
      ar: 'علوم البيانات',
    },
  },
  {
    label: 'Database Administration',
    translations: {
      en: 'Database Administration',
      fr: 'Administration de bases de données',
      ar: 'إدارة قواعد البيانات',
    },
  },
  {
    label: 'DevOps',
    translations: {
      en: 'DevOps',
      fr: 'DevOps',
      ar: 'ديف أوبس',
    },
  },
  {
    label: 'Digital Marketing',
    translations: {
      en: 'Digital Marketing',
      fr: 'Marketing numérique',
      ar: 'التسويق الرقمي',
    },
  },
  {
    label: 'Engineering',
    translations: {
      en: 'Engineering',
      fr: 'Ingénierie',
      ar: 'الهندسة',
    },
  },
  {
    label: 'Finance',
    translations: {
      en: 'Finance',
      fr: 'Finance',
      ar: 'المالية',
    },
  },
  {
    label: 'Frontend Development',
    translations: {
      en: 'Frontend Development',
      fr: 'Développement frontend',
      ar: 'تطوير الواجهة الأمامية',
    },
  },
  {
    label: 'Full Stack Development',
    translations: {
      en: 'Full Stack Development',
      fr: 'Développement full stack',
      ar: 'تطوير الويب المتكامل',
    },
  },
  {
    label: 'Game Development',
    translations: {
      en: 'Game Development',
      fr: 'Développement de jeux',
      ar: 'تطوير الألعاب',
    },
  },
  {
    label: 'Graphic Design',
    translations: {
      en: 'Graphic Design',
      fr: 'Design graphique',
      ar: 'التصميم الجرافيكي',
    },
  },
  {
    label: 'Human Resources',
    translations: {
      en: 'Human Resources',
      fr: 'Ressources humaines',
      ar: 'الموارد البشرية',
    },
  },
  {
    label: 'IT',
    translations: {
      en: 'IT',
      fr: 'Informatique',
      ar: 'تكنولوجيا المعلومات',
    },
  },
  {
    label: 'Legal',
    translations: {
      en: 'Legal',
      fr: 'Juridique',
      ar: 'الشؤون القانونية',
    },
  },
  {
    label: 'Machine Learning',
    translations: {
      en: 'Machine Learning',
      fr: 'Apprentissage automatique',
      ar: 'تعلم الآلة',
    },
  },
  {
    label: 'Marketing',
    translations: {
      en: 'Marketing',
      fr: 'Marketing',
      ar: 'التسويق',
    },
  },
  {
    label: 'Mobile Development',
    translations: {
      en: 'Mobile Development',
      fr: 'Développement mobile',
      ar: 'تطوير تطبيقات الجوال',
    },
  },
  {
    label: 'Network Administration',
    translations: {
      en: 'Network Administration',
      fr: 'Administration réseau',
      ar: 'إدارة الشبكات',
    },
  },
  {
    label: 'Product Management',
    translations: {
      en: 'Product Management',
      fr: 'Gestion de produit',
      ar: 'إدارة المنتجات',
    },
  },
  {
    label: 'Project Management',
    translations: {
      en: 'Project Management',
      fr: 'Gestion de projet',
      ar: 'إدارة المشاريع',
    },
  },
  {
    label: 'QA',
    translations: {
      en: 'QA',
      fr: 'Assurance qualité',
      ar: 'ضمان الجودة',
    },
  },
  {
    label: 'Sales',
    translations: {
      en: 'Sales',
      fr: 'Ventes',
      ar: 'المبيعات',
    },
  },
  {
    label: 'SEO',
    translations: {
      en: 'SEO',
      fr: 'Référencement (SEO)',
      ar: 'تحسين محركات البحث',
    },
  },
  {
    label: 'Software Architecture',
    translations: {
      en: 'Software Architecture',
      fr: 'Architecture logicielle',
      ar: 'هندسة البرمجيات',
    },
  },
  {
    label: 'System Design',
    translations: {
      en: 'System Design',
      fr: 'Conception de systèmes',
      ar: 'تصميم الأنظمة',
    },
  },
  {
    label: 'Technical Writing',
    translations: {
      en: 'Technical Writing',
      fr: 'Rédaction technique',
      ar: 'الكتابة التقنية',
    },
  },
  {
    label: 'Tutoring',
    translations: {
      en: 'Tutoring',
      fr: 'Tutorat',
      ar: 'التدريس الخصوصي',
    },
  },
  {
    label: 'UI Design',
    translations: {
      en: 'UI Design',
      fr: "Design d'interface (UI)",
      ar: 'تصميم واجهة المستخدم',
    },
  },
  {
    label: 'UX Design',
    translations: {
      en: 'UX Design',
      fr: "Design d'expérience (UX)",
      ar: 'تصميم تجربة المستخدم',
    },
  },
  {
    label: 'Web Development',
    translations: {
      en: 'Web Development',
      fr: 'Développement web',
      ar: 'تطوير الويب',
    },
  },
];
