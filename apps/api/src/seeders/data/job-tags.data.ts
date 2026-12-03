import type {
  CatalogGroup,
  CatalogRoot,
} from '@softsurgery/nsa-reference-types/interfaces/catalog.interface';

export const jobTagRoot: CatalogRoot = {
  id: 'job-tag',
  label: 'Job Tag',
  description: 'Parent reference type for job tags',
  translations: {
    en: 'Job Tag',
    fr: 'Étiquette de mission',
    ar: 'وسم الوظيفة',
  },
};

export const jobTagsSeed: CatalogGroup[] = [
  // Skills
  {
    label: 'React',
    translations: { en: 'React', fr: 'React', ar: 'ريأكت' },
  },
  {
    label: 'JavaScript',
    translations: { en: 'JavaScript', fr: 'JavaScript', ar: 'جافاسكريبت' },
  },
  {
    label: 'HTML',
    translations: { en: 'HTML', fr: 'HTML', ar: 'HTML' },
  },
  {
    label: 'CSS',
    translations: { en: 'CSS', fr: 'CSS', ar: 'CSS' },
  },
  {
    label: 'Node.js',
    translations: { en: 'Node.js', fr: 'Node.js', ar: 'نود جي إس' },
  },
  {
    label: 'Python',
    translations: { en: 'Python', fr: 'Python', ar: 'بايثون' },
  },
  {
    label: 'UI/UX',
    translations: { en: 'UI/UX', fr: 'UI/UX', ar: 'تجربة وواجهة المستخدم' },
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
    label: 'Photography',
    translations: {
      en: 'Photography',
      fr: 'Photographie',
      ar: 'التصوير الفوتوغرافي',
    },
  },
  {
    label: 'Video Editing',
    translations: {
      en: 'Video Editing',
      fr: 'Montage vidéo',
      ar: 'مونتاج الفيديو',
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
    label: 'Social Media',
    translations: {
      en: 'Social Media',
      fr: 'Réseaux sociaux',
      ar: 'وسائل التواصل الاجتماعي',
    },
  },
  {
    label: 'Content Writing',
    translations: {
      en: 'Content Writing',
      fr: 'Rédaction de contenu',
      ar: 'كتابة المحتوى',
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
    label: 'Database Management',
    translations: {
      en: 'Database Management',
      fr: 'Gestion de bases de données',
      ar: 'إدارة قواعد البيانات',
    },
  },
  {
    label: 'Plumbing Skills',
    translations: {
      en: 'Plumbing Skills',
      fr: 'Compétences en plomberie',
      ar: 'مهارات السباكة',
    },
  },
  {
    label: 'Electrical Skills',
    translations: {
      en: 'Electrical Skills',
      fr: 'Compétences en électricité',
      ar: 'مهارات الكهرباء',
    },
  },
  {
    label: 'Carpentry',
    translations: {
      en: 'Carpentry',
      fr: 'Menuiserie',
      ar: 'النجارة',
    },
  },
  {
    label: 'Driving Skills',
    translations: {
      en: 'Driving Skills',
      fr: 'Compétences de conduite',
      ar: 'مهارات القيادة',
    },
  },

  // Benefits
  {
    label: 'Easy Money',
    translations: {
      en: 'Easy Money',
      fr: 'Gain facile',
      ar: 'ربح سهل',
    },
  },
  {
    label: 'High Demand',
    translations: {
      en: 'High Demand',
      fr: 'Forte demande',
      ar: 'طلب مرتفع',
    },
  },
  {
    label: 'Quick Payout',
    translations: {
      en: 'Quick Payout',
      fr: 'Paiement rapide',
      ar: 'دفع سريع',
    },
  },
  {
    label: 'High Salary',
    translations: {
      en: 'High Salary',
      fr: 'Salaire élevé',
      ar: 'راتب مرتفع',
    },
  },
  {
    label: 'Low Stress',
    translations: {
      en: 'Low Stress',
      fr: 'Faible stress',
      ar: 'ضغط عمل منخفض',
    },
  },
  {
    label: 'Good Tools Provided',
    translations: {
      en: 'Good Tools Provided',
      fr: 'Bons outils fournis',
      ar: 'أدوات عمل جيدة متوفرة',
    },
  },
  {
    label: 'Growth Opportunity',
    translations: {
      en: 'Growth Opportunity',
      fr: 'Opportunité de croissance',
      ar: 'فرصة للنمو',
    },
  },
  {
    label: 'Great Work Environment',
    translations: {
      en: 'Great Work Environment',
      fr: 'Excellent environnement de travail',
      ar: 'بيئة عمل رائعة',
    },
  },

  // Other
  {
    label: 'Urgent Hiring',
    translations: {
      en: 'Urgent Hiring',
      fr: 'Recrutement urgent',
      ar: 'توظيف عاجل',
    },
  },
  {
    label: 'No Experience Required',
    translations: {
      en: 'No Experience Required',
      fr: 'Aucune expérience requise',
      ar: 'لا يشترط خبرة',
    },
  },
  {
    label: 'Entry Level',
    translations: {
      en: 'Entry Level',
      fr: 'Niveau débutant',
      ar: 'مستوى مبتدئ',
    },
  },
  {
    label: 'Skilled Labor',
    translations: {
      en: 'Skilled Labor',
      fr: "Main-d'œuvre qualifiée",
      ar: 'عمالة ماهرة',
    },
  },
  {
    label: 'Creative Work',
    translations: {
      en: 'Creative Work',
      fr: 'Travail créatif',
      ar: 'عمل إبداعي',
    },
  },
  {
    label: 'Physical Work',
    translations: {
      en: 'Physical Work',
      fr: 'Travail physique',
      ar: 'عمل بدني',
    },
  },
  {
    label: 'Customer Facing',
    translations: {
      en: 'Customer Facing',
      fr: 'Relation client',
      ar: 'التعامل مع العملاء',
    },
  },
  {
    label: 'Tech Job',
    translations: {
      en: 'Tech Job',
      fr: 'Métier tech',
      ar: 'وظيفة تقنية',
    },
  },
  {
    label: 'Manual Work',
    translations: {
      en: 'Manual Work',
      fr: 'Travail manuel',
      ar: 'عمل يدوي',
    },
  },
];
