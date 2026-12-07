export type CategoryId =
  | 'all'
  | 'devices'
  | 'gel-polygel'
  | 'acrylic'
  | 'gel-polish'
  | 'manicure-tools'
  | 'tips-forms'
  | 'prep'
  | 'nail-art';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام تجهیزات، ابزارها و متریال تخصصی کاشت ناخن در فروشگاه کلبه لاک',
  },
  {
    id: 'devices',
    title: 'دستگاه و تجهیزات برقی',
    shortTitle: 'تجهیزات برقی',
    description: 'دستگاه UV/LED، سوهان برقی میکروموتور و فن گردگیر رومیزی میز ناخن',
  },
  {
    id: 'gel-polish',
    title: 'لاک ژل',
    shortTitle: 'لاک ژل',
    description: 'لاک ژل‌های رنگی پیگمنت‌بالا با جلوه‌های براق، نود، شاین و مخملی',
  },
  {
    id: 'gel-polygel',
    title: 'ژل و پلی‌ژل',
    shortTitle: 'ژل و پلی‌ژل',
    description: 'پلی‌ژل‌های تیوپی و بیلدر ژل‌های کاسه‌ای برای کاشت و لمینیت ناخن',
  },
  {
    id: 'acrylic',
    title: 'پودر و لیکوئید',
    shortTitle: 'پودر و لیکوئید',
    description: 'پودرهای کاشت اکریلیک هلویی، کلیر، گچی و لیکوئیدهای کم‌بو',
  },
  {
    id: 'manicure-tools',
    title: 'ابزار مانیکور و پدیکور',
    shortTitle: 'ابزار مانیکور',
    description: 'نیپر، قیچی مانیکور، عقب‌زن فلزی، سرسوهان الماسه و ابزار پدیکور',
  },
  {
    id: 'tips-forms',
    title: 'تیپ و فرمر',
    shortTitle: 'تیپ و فرمر',
    description: 'تیپ‌های کاشت بادامی و مربعی، قالب ژل و فرمرهای کاغذی درجه‌بندی‌شده',
  },
  {
    id: 'prep',
    title: 'مواد آماده‌سازی ناخن',
    shortTitle: 'آماده‌سازی',
    description: 'دیهیدراتور، پرایمر اسیدی و غیراسیدی، رابر بیس و تاپ کات بدون نوچ',
  },
  {
    id: 'nail-art',
    title: 'دیزاین و اکسسوری ناخن',
    shortTitle: 'دیزاین',
    description: 'قلم‌موهای طراحی ظریف، پودر کروم، داتینگ و ملزومات طراحی سالنی',
  },
];
