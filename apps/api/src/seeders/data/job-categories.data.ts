import type {
  CatalogGroup,
  CatalogRoot,
} from '@softsurgery/nsa-reference-types/interfaces/catalog.interface';

export const jobCategoryRoot: CatalogRoot = {
  id: 'job-category',
  label: 'Job Category',
  description: 'Parent reference type for all job categories',
  translations: {
    en: 'Job Category',
    fr: 'Catégorie de mission',
    ar: 'فئة الوظيفة',
  },
};

export const jobCategoriesSeed: CatalogGroup[] = [
  {
    label: 'Babysitting',
    translations: {
      en: 'Babysitting',
      fr: "Garde d'enfants",
      ar: 'مجالسة الأطفال',
    },
  },
  {
    label: 'Plumber',
    translations: {
      en: 'Plumber',
      fr: 'Plombier',
      ar: 'سباك',
    },
  },
  {
    label: 'Electrician',
    translations: {
      en: 'Electrician',
      fr: 'Électricien',
      ar: 'كهربائي',
    },
  },
  {
    label: 'House Cleaning',
    translations: {
      en: 'House Cleaning',
      fr: 'Ménage à domicile',
      ar: 'تنظيف المنازل',
    },
  },
  {
    label: 'Gardening',
    translations: {
      en: 'Gardening',
      fr: 'Jardinage',
      ar: 'بستنة',
    },
  },
  {
    label: 'Pet Care',
    translations: {
      en: 'Pet Care',
      fr: "Garde d'animaux",
      ar: 'رعاية الحيوانات الأليفة',
    },
  },
  {
    label: 'Carpenter',
    translations: {
      en: 'Carpenter',
      fr: 'Menuisier',
      ar: 'نجار',
    },
  },
  {
    label: 'Painter',
    translations: {
      en: 'Painter',
      fr: 'Peintre',
      ar: 'دهان',
    },
  },
  {
    label: 'Delivery',
    translations: {
      en: 'Delivery',
      fr: 'Livraison',
      ar: 'توصيل',
    },
  },
  {
    label: 'Tutor',
    translations: {
      en: 'Tutor',
      fr: 'Tuteur / Professeur particulier',
      ar: 'مدرس خصوصي',
    },
  },
  {
    label: 'Mechanic',
    translations: {
      en: 'Mechanic',
      fr: 'Mécanicien',
      ar: 'ميكانيكي',
    },
  },
  {
    label: 'Laundry Service',
    translations: {
      en: 'Laundry Service',
      fr: 'Blanchisserie',
      ar: 'خدمة غسيل الملابس',
    },
  },
  {
    label: 'Mover',
    translations: {
      en: 'Mover',
      fr: 'Déménageur',
      ar: 'نقل أثاث',
    },
  },
  {
    label: 'Cook / Chef',
    translations: {
      en: 'Cook / Chef',
      fr: 'Cuisinier / Chef',
      ar: 'طباخ / شيف',
    },
  },
  {
    label: 'Driver',
    translations: {
      en: 'Driver',
      fr: 'Chauffeur',
      ar: 'سائق',
    },
  },
  {
    label: 'IT Support',
    translations: {
      en: 'IT Support',
      fr: 'Support informatique',
      ar: 'دعم تقني',
    },
  },
  {
    label: 'Home Repairs',
    translations: {
      en: 'Home Repairs',
      fr: 'Réparations à domicile',
      ar: 'إصلاحات منزلية',
    },
  },
  {
    label: 'Hair Stylist',
    translations: {
      en: 'Hair Stylist',
      fr: 'Coiffeur / Coiffeuse',
      ar: 'مصفف شعر',
    },
  },
  {
    label: 'Makeup Artist',
    translations: {
      en: 'Makeup Artist',
      fr: 'Maquilleur / Maquilleuse',
      ar: 'خبير تجميل',
    },
  },
  {
    label: 'Fitness Trainer',
    translations: {
      en: 'Fitness Trainer',
      fr: 'Coach sportif',
      ar: 'مدرب لياقة بدنية',
    },
  },
  {
    label: 'Massage Therapist',
    translations: {
      en: 'Massage Therapist',
      fr: 'Massothérapeute',
      ar: 'أخصائي تدليك',
    },
  },
  {
    label: 'Security Guard',
    translations: {
      en: 'Security Guard',
      fr: 'Agent de sécurité',
      ar: 'حارس أمن',
    },
  },
  {
    label: 'Event Planner',
    translations: {
      en: 'Event Planner',
      fr: "Organisateur d'événements",
      ar: 'منظم فعاليات',
    },
  },
  {
    label: 'Photographer',
    translations: {
      en: 'Photographer',
      fr: 'Photographe',
      ar: 'مصور فوتوغرافي',
    },
  },
  {
    label: 'Video Editor',
    translations: {
      en: 'Video Editor',
      fr: 'Monteur vidéo',
      ar: 'محرر فيديو',
    },
  },
  {
    label: 'Graphic Designer',
    translations: {
      en: 'Graphic Designer',
      fr: 'Graphiste',
      ar: 'مصمم جرافيك',
    },
  },
  {
    label: 'Web Developer',
    translations: {
      en: 'Web Developer',
      fr: 'Développeur web',
      ar: 'مطور ويب',
    },
  },
  {
    label: 'Tailor',
    translations: {
      en: 'Tailor',
      fr: 'Tailleur / Couturier',
      ar: 'خياط',
    },
  },
  {
    label: 'Barber',
    translations: {
      en: 'Barber',
      fr: 'Barbier',
      ar: 'حلاق',
    },
  },
  {
    label: 'Dishwasher',
    translations: {
      en: 'Dishwasher',
      fr: 'Plongeur',
      ar: 'غاسل أطباق',
    },
  },
  {
    label: 'Waiter / Waitress',
    translations: {
      en: 'Waiter / Waitress',
      fr: 'Serveur / Serveuse',
      ar: 'نادل / نادلة',
    },
  },
  {
    label: 'Bartender',
    translations: {
      en: 'Bartender',
      fr: 'Barman / Barmaid',
      ar: 'مقدم مشروبات',
    },
  },
  {
    label: 'House Painter',
    translations: {
      en: 'House Painter',
      fr: 'Peintre en bâtiment',
      ar: 'دهان مباني',
    },
  },
  {
    label: 'AC Technician',
    translations: {
      en: 'AC Technician',
      fr: 'Technicien climatisation',
      ar: 'فني تكييف',
    },
  },
  {
    label: 'Pest Control',
    translations: {
      en: 'Pest Control',
      fr: 'Lutte antiparasitaire',
      ar: 'مكافحة الآفات',
    },
  },
];
