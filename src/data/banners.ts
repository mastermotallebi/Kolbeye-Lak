import type { CategoryId } from './categories';

import heroStudioImg from '../assets/images/hero_nail_studio_1796628930141.jpg';
import uvLampImg from '../assets/images/product_uv_led_lamp_1796628929630.jpg';
import nailDrillImg from '../assets/images/product_nail_drill_1796628931031.jpg';
import gelPolishImg from '../assets/images/product_gel_polish_set_1796628931662.jpg';
import polygelKitImg from '../assets/images/product_polygel_kit_1796628931886.jpg';
import manicureToolsImg from '../assets/images/product_manicure_tools_1796628932006.jpg';
import prepLiquidsSvg from '../assets/images/product_prep_liquids.svg';
import nailArtBrushesSvg from '../assets/images/product_nail_art_brushes.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-studio',
    eyebrow: 'تجهیز کامل میز کار ناخن‌کاران حرفه‌ای',
    title: 'ظرافت در طراحی، قدرت در تجهیزات',
    subtitle: 'از دستگاه UV/LED و سوهان برقی تا لاک ژل‌های پیگمنت‌بالا و ابزار مانیکور دقیق در فروشگاه کلبه لاک',
    ctaLabel: 'مشاهده دستگاه UV/LED',
    targetProductId: 'uv-led-lamp-pro',
    image: heroStudioImg,
    gradientBg: 'from-[#0d0d0f] via-[#1c1710] to-[#0d0d0f]',
  },
  {
    id: 'slide-gel-polish',
    eyebrow: 'رنگ‌بندی منتخب سالنی',
    title: 'پالت لاک ژل‌های کلاسیک و نود',
    subtitle: 'پوشش یکنواخت، قلم‌موی پهن و درخشش ماندگار در طیف رنگ‌های قرمز، نود و زرشکی',
    ctaLabel: 'انتخاب کد رنگ لاک ژل',
    targetProductId: 'gel-polish-collection',
    image: gelPolishImg,
    gradientBg: 'from-[#170f11] via-[#241619] to-[#0d0d0f]',
  },
  {
    id: 'slide-nail-drill',
    eyebrow: 'دقت و سرعت در ریموو و مانیکور',
    title: 'تجهیزات برقی ۳۵۰۰۰ دور و فن گردگیر',
    subtitle: 'هندپیس کم‌لرزش، نمایشگر دیجیتال سرعت و مکنده رومیزی برای محیط کار تمیز و استاندارد',
    ctaLabel: 'مشاهده تجهیزات برقی',
    targetCategory: 'devices',
    image: nailDrillImg,
    gradientBg: 'from-[#0d0d0f] via-[#1d1c20] to-[#171412]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-devices',
    tag: 'تجهیزات میز ناخن',
    title: 'دستگاه UV/LED و سوهان برقی',
    subtitle: 'خشک‌کن‌ها و میکروموتور سالنی',
    categoryId: 'devices',
    image: uvLampImg,
    surfaceGradient: 'from-[#171412] via-[#262016] to-[#0d0d0f]',
  },
  {
    id: 'quad-gel-polish',
    tag: 'طیف رنگ‌های پرطرفدار',
    title: 'لاک ژل‌های رنگی و نود',
    subtitle: 'کاور کامل با درخشش ماندگار',
    categoryId: 'gel-polish',
    image: gelPolishImg,
    surfaceGradient: 'from-[#1c1215] via-[#2b1a20] to-[#120d0e]',
  },
  {
    id: 'quad-polygel',
    tag: 'متریال کاشت و لمینیت',
    title: 'ژل، پلی‌ژل و بیلدر',
    subtitle: 'کاور هلویی، شیری و شفاف',
    categoryId: 'gel-polygel',
    image: polygelKitImg,
    surfaceGradient: 'from-[#1c1917] via-[#2e2620] to-[#14110f]',
  },
  {
    id: 'quad-tools',
    tag: 'دقت و بهداشت سالن',
    title: 'ابزار مانیکور و سرسوهان',
    subtitle: 'نیپر، قیچی و سرسوهان الماسه',
    categoryId: 'manicure-tools',
    image: manicureToolsImg,
    surfaceGradient: 'from-[#18181b] via-[#27272a] to-[#121215]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-kolbe', name: 'Kolbe Lak', subtitle: 'مجموعه تخصصی میز ناخن' },
  { id: 'b-uvled', name: 'UV / LED Pro', subtitle: 'خشک‌کن‌های دوطیف سالنی' },
  { id: 'b-efile', name: 'Micromotor 35K', subtitle: 'سوهان‌های برقی کم‌لرزش' },
  { id: 'b-polygel', name: 'Builder & Polygel', subtitle: 'متریال استحکام و کاشت' },
  { id: 'b-prep', name: 'Rubber Base', subtitle: 'زیرسازی و دوام کاشت' },
  { id: 'b-chrome', name: 'Mirror Chrome', subtitle: 'اکسسوری و دیزاین ناخن' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-nipper', name: 'Inox Steel Tools', subtitle: 'ابزار مانیکور قابل استریل' },
  { id: 'b-gel', name: 'Velvet Gel Polish', subtitle: 'لاک ژل‌های پیگمنت‌دار' },
  { id: 'b-acrylic', name: 'EMA Monomer', subtitle: 'پودر و لیکوئید اکریلیک' },
  { id: 'b-dust', name: 'Dust Collector', subtitle: 'زیردستی فن‌دار میز کار' },
  { id: 'b-tips', name: 'Dual Forms & Tips', subtitle: 'تیپ بادامی و فرمر کاغذی' },
  { id: 'b-brushes', name: 'Fine Liner Art', subtitle: 'قلم‌موهای طراحی ظریف' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-prep',
    title: 'مواد آماده‌سازی و زیرسازی ناخن',
    subtitle: 'دیهیدراتور، پرایمر، رابر بیس و تاپ کات بدون نوچ برای جلوگیری از هواگرفتگی',
    categoryId: 'prep',
    image: prepLiquidsSvg,
  },
  {
    id: 'spot-art',
    title: 'قلم‌موهای طراحی و اکسسوری دیزاین',
    subtitle: 'قلم لاینر ظریف، داتینگ دو سر و پودر کروم برای اجرای طرح‌های سالنی',
    categoryId: 'nail-art',
    image: nailArtBrushesSvg,
  },
];
