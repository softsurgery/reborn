import type {
  CatalogGroup,
  CatalogRoot,
} from '@softsurgery/nsa-reference-types/interfaces/catalog.interface';

export const regionRoot: CatalogRoot = {
  id: 'region',
  label: 'Region',
  description: 'Parent reference type for all regions',
  translations: {
    en: 'Region',
    fr: 'Région',
    ar: 'الولاية',
  },
};

export const tunisianGovernoratesSeed: CatalogGroup[] = [
  {
    label: 'Tunis',
    translations: { en: 'Tunis', fr: 'Tunis', ar: 'تونس' },
  },
  {
    label: 'Ariana',
    translations: { en: 'Ariana', fr: 'Ariana', ar: 'أريانة' },
  },
  {
    label: 'Ben Arous',
    translations: { en: 'Ben Arous', fr: 'Ben Arous', ar: 'بن عروس' },
  },
  {
    label: 'Manouba',
    translations: { en: 'Manouba', fr: 'La Manouba', ar: 'منوبة' },
  },
  {
    label: 'Nabeul',
    translations: { en: 'Nabeul', fr: 'Nabeul', ar: 'نابل' },
  },
  {
    label: 'Zaghouan',
    translations: { en: 'Zaghouan', fr: 'Zaghouan', ar: 'زغوان' },
  },
  {
    label: 'Bizerte',
    translations: { en: 'Bizerte', fr: 'Bizerte', ar: 'بنزرت' },
  },
  {
    label: 'Beja',
    translations: { en: 'Beja', fr: 'Béja', ar: 'باجة' },
  },
  {
    label: 'Jendouba',
    translations: { en: 'Jendouba', fr: 'Jendouba', ar: 'جندوبة' },
  },
  {
    label: 'Kef',
    translations: { en: 'Kef', fr: 'Le Kef', ar: 'الكاف' },
  },
  {
    label: 'Siliana',
    translations: { en: 'Siliana', fr: 'Siliana', ar: 'سليانة' },
  },
  {
    label: 'Sousse',
    translations: { en: 'Sousse', fr: 'Sousse', ar: 'سوسة' },
  },
  {
    label: 'Monastir',
    translations: { en: 'Monastir', fr: 'Monastir', ar: 'المنستير' },
  },
  {
    label: 'Mahdia',
    translations: { en: 'Mahdia', fr: 'Mahdia', ar: 'المهدية' },
  },
  {
    label: 'Kairouan',
    translations: { en: 'Kairouan', fr: 'Kairouan', ar: 'القيروان' },
  },
  {
    label: 'Kasserine',
    translations: { en: 'Kasserine', fr: 'Kasserine', ar: 'القصرين' },
  },
  {
    label: 'Sidi Bouzid',
    translations: { en: 'Sidi Bouzid', fr: 'Sidi Bouzid', ar: 'سيدي بوزيد' },
  },
  {
    label: 'Sfax',
    translations: { en: 'Sfax', fr: 'Sfax', ar: 'صفاقس' },
  },
  {
    label: 'Gabès',
    translations: { en: 'Gabès', fr: 'Gabès', ar: 'قابس' },
  },
  {
    label: 'Medenine',
    translations: { en: 'Medenine', fr: 'Médenine', ar: 'مدنين' },
  },
  {
    label: 'Tataouine',
    translations: { en: 'Tataouine', fr: 'Tataouine', ar: 'تطاوين' },
  },
  {
    label: 'Gafsa',
    translations: { en: 'Gafsa', fr: 'Gafsa', ar: 'قفصة' },
  },
  {
    label: 'Tozeur',
    translations: { en: 'Tozeur', fr: 'Tozeur', ar: 'توزر' },
  },
  {
    label: 'Kebili',
    translations: { en: 'Kebili', fr: 'Kébili', ar: 'قبلي' },
  },
];
