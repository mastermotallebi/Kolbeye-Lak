import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'lamp'
  | 'drill'
  | 'palette'
  | 'sparkles'
  | 'tools'
  | 'droplets'
  | 'layers'
  | 'brush';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-uv-lamp',
    title: 'دستگاه UV/LED',
    icon: 'lamp',
    badge: 'جدید',
    slides: [
      {
        id: 'st-uv-1',
        headline: 'خشک‌کن آرچ طلایی با کفی مگنتی',
        caption: 'دوطیف نوری ۳۶۵ و ۴۰۵ نانومتر به همراه حالت ۹۹ ثانیه کاهش حرارت برای انواع ژل.',
        accentLabel: 'تجهیزات میز ناخن',
        targetProductId: 'uv-led-lamp-pro',
        gradientClass: 'from-[#0d0d0f] via-[#1f1a12] to-[#0d0d0f]',
      },
      {
        id: 'st-uv-2',
        headline: 'نسخه شارژی یا آداپتوری؟',
        caption: 'در صفحه محصول می‌توانید مدل تغذیه و موجودی نمایشی هر نسخه را بررسی کنید.',
        accentLabel: 'مقایسه مدل‌ها',
        targetProductId: 'uv-led-lamp-pro',
        gradientClass: 'from-[#171412] via-[#2a2114] to-[#0d0d0f]',
      },
    ],
  },
  {
    id: 'story-gel-polish',
    title: 'رنگ‌های لاک ژل',
    icon: 'palette',
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-gp-1',
        headline: 'پالت رنگ‌های کلاسیک و نود',
        caption: 'از قرمز آلبالویی ۱۰۱ تا نود کاراملی ۳۰۸ و صورتی باله با پیگمنت یکدست.',
        accentLabel: 'کالکشن لاک ژل',
        targetProductId: 'gel-polish-collection',
        gradientClass: 'from-[#1f0d12] via-[#29151a] to-[#0d0d0f]',
      },
    ],
  },
  {
    id: 'story-nail-drill',
    title: 'سوهان برقی',
    icon: 'drill',
    slides: [
      {
        id: 'st-nd-1',
        headline: 'میکروموتور ۳۵۰۰۰ دور کم‌لرزش',
        caption: 'نمایشگر دیجیتال سرعت، جهت چرخش دوطرفه و هندپیس متعادل برای ریموو و مانیکور.',
        accentLabel: 'تجهیزات برقی',
        targetProductId: 'nail-drill-35k',
        gradientClass: 'from-[#0d0d0f] via-[#201f24] to-[#171412]',
      },
    ],
  },
  {
    id: 'story-polygel',
    title: 'پلی‌ژل و بیلدر',
    icon: 'layers',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-pg-1',
        headline: 'مواد کاشت ژل و پلی‌ژل سلف‌لولینگ',
        caption: 'بافت کنترل‌شده در رنگ‌های هلویی کاور، شیری و شفاف مناسب قالب و فرمر.',
        accentLabel: 'متریال کاشت',
        targetProductId: 'polygel-builder-set',
        gradientClass: 'from-[#1a1412] via-[#2d201c] to-[#0d0d0f]',
      },
    ],
  },
  {
    id: 'story-manicure',
    title: 'ابزار مانیکور',
    icon: 'tools',
    slides: [
      {
        id: 'st-mn-1',
        headline: 'نیپر، قیچی و سرسوهان الماسه',
        caption: 'ابزارهای استیل ضدزنگ قابل استریل در سایز تیغه ۵ و ۷ میلی‌متر.',
        accentLabel: 'مانیکور روسی',
        targetProductId: 'manicure-tools-pro',
        gradientClass: 'from-[#0d0d0f] via-[#242220] to-[#171412]',
      },
    ],
  },
  {
    id: 'story-prep',
    title: 'مواد آماده‌سازی',
    icon: 'droplets',
    slides: [
      {
        id: 'st-pr-1',
        headline: '۴ مرحله زیرسازی بدون لیفت',
        caption: 'دیهیدراتور، پرایمر اسیدی یا غیراسیدی، رابر بیس و تاپ شاین بدون نوچ.',
        accentLabel: 'دوام کاشت',
        targetProductId: 'prep-kit-4step',
        gradientClass: 'from-[#141210] via-[#2b2214] to-[#0d0d0f]',
      },
    ],
  },
  {
    id: 'story-design',
    title: 'قلم و دیزاین',
    icon: 'brush',
    slides: [
      {
        id: 'st-ds-1',
        headline: 'قلم لاینر و پودر کروم',
        caption: 'قلم‌های ظریف ۷ و ۱۱ میلی‌متر برای فرنچ، آمبره و طراحی خطی دقیق.',
        accentLabel: 'دیزاین ناخن',
        targetProductId: 'nail-art-brushes-kit',
        gradientClass: 'from-[#171412] via-[#292014] to-[#0d0d0f]',
      },
    ],
  },
  {
    id: 'story-dust',
    title: 'فن زیردستی',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-dc-1',
        headline: 'میز ناخن تمیز با مکش ۸۰ وات',
        caption: 'فیلتر قابل شست‌وشو و طراحی شیب‌دار برای راحتی دست در حین سوهان‌کشی.',
        accentLabel: 'بهداشت سالن',
        targetProductId: 'dust-collector-80w',
        gradientClass: 'from-[#0d0d0f] via-[#1f1c16] to-[#171412]',
      },
    ],
  },
];
