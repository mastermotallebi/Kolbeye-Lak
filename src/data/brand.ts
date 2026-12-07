export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  accentLight: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  fullPersianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'kolbelak',
  persianName: 'کلبه لاک',
  fullPersianName: 'فروشگاه کلبه لاک',
  latinName: 'Kolbe Lak',
  domainTitle: 'تجهیزات، ابزار و متریال تخصصی کاشت ناخن',
  slogan: 'ظرافت، ماندگاری و تجهیزات حرفه‌ای میز ناخن',
  description:
    'فروشگاه کلبه لاک مرجع تخصصی تأمین لاک ژل، پودر و پلی‌ژل، دستگاه‌های برقی، ابزار مانیکور و پدیکور و ملزومات طراحی ناخن برای ناخن‌کاران حرفه‌ای، سالن‌های زیبایی و هنرجویان است.',
  previewNotice: 'پیش‌نمایش طراحی فروشگاه کلبه لاک؛ محصولات، قیمت‌ها و موجودی نمایشی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/52482978_402632400596076_2035544817307484160_n_9ad24e74.jpg`,
  palette: {
    primary: '#9a6b16',
    primaryHover: '#7e560f',
    primarySoft: 'rgba(154, 107, 22, 0.11)',
    accentLight: '#e5c16c',
    secondary: '#15803d',
    background: '#faf8f5',
    surface: '#ffffff',
    surfaceAlt: '#f3efe6',
    text: '#171412',
    muted: '#6b645c',
    border: '#e6dfd2',
    dark: '#0d0d0f',
    darkElevated: '#19181b',
  },
  searchKeywords: [
    'لاک ژل',
    'دستگاه UV LED',
    'سوهان برقی',
    'پلی‌ژل و بیلدر',
    'نیپر مانیکور',
    'پرایمر و بیس ژل',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-accent-light', palette.accentLight);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
