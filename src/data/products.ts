import type { CategoryId } from './categories';

import uvLampImg from '../assets/images/product_uv_led_lamp_1796628929630.jpg';
import nailDrillImg from '../assets/images/product_nail_drill_1796628931031.jpg';
import gelPolishImg from '../assets/images/product_gel_polish_set_1796628931662.jpg';
import polygelKitImg from '../assets/images/product_polygel_kit_1796628931886.jpg';
import manicureToolsImg from '../assets/images/product_manicure_tools_1796628932006.jpg';
import dustCollectorSvg from '../assets/images/product_dust_collector.svg';
import acrylicLiquidSvg from '../assets/images/product_acrylic_liquid.svg';
import tipsFormerSvg from '../assets/images/product_nail_tips_former.svg';
import prepLiquidsSvg from '../assets/images/product_prep_liquids.svg';
import nailArtBrushesSvg from '../assets/images/product_nail_art_brushes.svg';
import pedicureSpaSvg from '../assets/images/product_pedicure_spa.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'uv-led-lamp-pro',
    title: 'دستگاه UV/LED خشک‌کن ناخن مدل آرچ طلایی (نمایشی)',
    englishModel: 'Kolbe Lak Arch UV/LED 48W',
    brandName: 'Kolbe Lak Studio',
    categoryId: 'devices',
    categoryLabel: 'دستگاه و تجهیزات برقی',
    image: uvLampImg,
    gallery: [uvLampImg, dustCollectorSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'دستگاه خشک‌کن دوطیف UV/LED با سنسور حرکتی، کفی مگنتی قابل جدا شدن و حالت کاهش حرارت.',
    fullDescription:
      'این محصول به‌عنوان نمونه در پیش‌نمایش کلبه لاک ثبت شده است و برای نمایش دقیق مشخصات تجهیزات میز ناخن طراحی شده است. قوس متقارن و چیدمان دیودهای نوری، خشک‌شدن یکنواخت لاک ژل، بیلدر ژل و تاپ کات را روی هر پنج انگشت پشتیبانی می‌کند.',
    variants: [
      {
        id: 'uv-pearl-cordless',
        label: 'سفید صدفی با نوار طلایی · نسخه شارژی',
        colorName: 'سفید صدفی / طلایی',
        colorHex: '#e7dfd3',
        optionGroupLabel: 'مدل تغذیه',
        optionValue: 'شارژی ۴۸ وات · باتری داخلی',
        price: 3850000,
        originalPrice: 4300000,
        stock: 8,
        image: uvLampImg,
      },
      {
        id: 'uv-pearl-wired',
        label: 'سفید صدفی با نوار طلایی · نسخه آداپتوری',
        colorName: 'سفید صدفی',
        colorHex: '#d6cfc2',
        optionGroupLabel: 'مدل تغذیه',
        optionValue: 'آداپتوری ۵۴ وات · تایمر ۱۰/۳۰/۶۰/۹۹ ثانیه',
        price: 2650000,
        originalPrice: 2980000,
        stock: 12,
        image: uvLampImg,
      },
    ],
    specs: [
      { label: 'مدل نمونه', value: 'Arch UV/LED 48W / 54W (اطلاعات نمایشی)' },
      { label: 'طول موج نوری', value: '۳۶۵ + ۴۰۵ نانومتر مناسب انواع ژل و لاک ژل' },
      { label: 'زمان‌بندی تایمر', value: '۱۰، ۳۰، ۶۰ ثانیه و حالت ۹۹ ثانیه حرارت ملایم' },
      { label: 'کفی دستگاه', value: 'فلزی مگنتی قابل جدا شدن برای مانیکور و پدیکور' },
      { label: 'اقلام نمونه همراه', value: 'دستگاه اصلی، آداپتور و دفترچه راهنمای نمونه' },
    ],
    faqs: [
      {
        question: 'آیا کفی دستگاه برای انجام پدیکور جدا می‌شود؟',
        answer: 'بله، در این مدل نمونه کفی به‌صورت مگنتی طراحی شده است تا برای پدیکور و شست‌وشوی دوره‌ای به‌راحتی جدا شود.',
      },
      {
        question: 'حالت ۹۹ ثانیه چه کاربردی دارد؟',
        answer: 'این حالت توان خروجی را به‌صورت پلکانی افزایش می‌دهد تا هنگام خشک‌کردن ژل‌های حجمی احساس داغی روی صدف ناخن کاهش یابد.',
      },
    ],
  },
  {
    id: 'nail-drill-35k',
    title: 'سوهان برقی ناخن دیجیتال مدل ۳۵۰۰۰ دور کم‌لرزش (نمایشی)',
    englishModel: 'Micromotor E-File 35000 RPM',
    brandName: 'Kolbe Lak Studio',
    categoryId: 'devices',
    categoryLabel: 'دستگاه و تجهیزات برقی',
    image: nailDrillImg,
    gallery: [nailDrillImg, manicureToolsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'سوهان برقی رومیزی و قابل‌حمل با نمایشگر دیجیتال سرعت، کلید چپ‌گرد و راست‌گرد و هندپیس سبک.',
    fullDescription:
      'سوهان برقی ۳۵ هزار دور مناسب ریموو ژل، پودر و مانیکور روسی طراحی شده است. هندپیس فلزی متعادل با قفل چرخشی (Twist-Lock) تعویض سریع سرسوهان‌ها را در میز کار سالن یا آموزشگاه آسان می‌کند.',
    variants: [
      {
        id: 'drill-graphite-pro',
        label: 'مشکی گرافیتی / حلقه طلایی · ۳۵٬۰۰۰ دور',
        colorName: 'مشکی گرافیتی',
        colorHex: '#27272a',
        optionGroupLabel: 'تنظیمات سرعت',
        optionValue: '۰ تا ۳۵٬۰۰۰ RPM · شارژی رومیزی',
        price: 5400000,
        originalPrice: 6100000,
        stock: 6,
        image: nailDrillImg,
      },
      {
        id: 'drill-steel-base',
        label: 'خاکستری مات · ۳۰٬۰۰۰ دور رومیزی',
        colorName: 'خاکستری مات',
        colorHex: '#64748b',
        optionGroupLabel: 'تنظیمات سرعت',
        optionValue: '۰ تا ۳۰٬۰۰۰ RPM · برقی با پدال',
        price: 4250000,
        stock: 0,
        image: nailDrillImg,
      },
    ],
    specs: [
      { label: 'بازه سرعت موتور', value: '۰ تا ۳۵٬۰۰۰ دور در دقیقه با نمایشگر عددی' },
      { label: 'جهت چرخش', value: 'چپ‌گرد و راست‌گرد (F/R) مناسب دست راست و چپ' },
      { label: 'نوع قفل سرسوهان', value: 'Twist-Lock استاندارد برای شفت ۲.۳۵ میلی‌متری' },
      { label: 'وضعیت مشخصات', value: 'مشخصات فنی نمونه جهت معرفی ساختار فروشگاه' },
    ],
    faqs: [
      {
        question: 'چه سایز سرسوهانی به هندپیس این دستگاه می‌خورد؟',
        answer: 'هندپیس با تمامی سرسوهان‌های استاندارد پایه ۲.۳۵ میلی‌متری (الماسه، کارباید و سرامیکی) سازگار است.',
      },
      {
        question: 'چطور می‌توان از لرزش هندپیس در کار طولانی جلوگیری کرد؟',
        answer: 'پس از قراردادن سرسوهان حتماً قفل چرخشی را کامل ببندید و از سرسوهان‌های صاف و تمیز استفاده کنید.',
      },
    ],
  },
  {
    id: 'gel-polish-collection',
    title: 'لاک ژل ناخن تخصصی کلبه لاک با جلوه براق و پیگمنت بالا (نمایشی)',
    englishModel: 'Velvet & Classic Gel Polish 15ml',
    brandName: 'Kolbe Lak',
    categoryId: 'gel-polish',
    categoryLabel: 'لاک ژل',
    image: gelPolishImg,
    gallery: [gelPolishImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'تنوع رنگ',
    bestSellerRank: 3,
    shortDescription:
      'لاک ژل ۱۵ میلی‌لیتری با قلم مویی پهن، کاور یکنواخت در دو لایه نازک و ثبات رنگ بالا.',
    fullDescription:
      'مجموعه رنگ‌های منتخب لاک ژل کلبه لاک برای استفاده سالنی و روزمره طراحی شده است. در بخش انتخاب رنگ و کد می‌توانید شید مورد نظر خود را پیش از افزودن به سبد بررسی کنید. تمامی کدها و قیمت‌ها جهت نمایش ساختار فروشگاه نمونه‌سازی شده‌اند.',
    variants: [
      {
        id: 'gp-101-cherry',
        label: 'کد ۱۰۱ · قرمز آلبالویی کلاسیک',
        colorName: 'قرمز آلبالویی (کد ۱۰۱)',
        colorHex: '#9f1239',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '۱۵ میلی‌لیتر · جلوه براق کلاسیک',
        price: 295000,
        originalPrice: 340000,
        stock: 24,
        image: gelPolishImg,
      },
      {
        id: 'gp-204-ballet',
        label: 'کد ۲۰۴ · صورتی باله شیری',
        colorName: 'صورتی باله (کد ۲۰۴)',
        colorHex: '#e7c6ce',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '۱۵ میلی‌لیتر · جلوه نچرال نیمه‌شفاف',
        price: 295000,
        originalPrice: 340000,
        stock: 18,
        image: gelPolishImg,
      },
      {
        id: 'gp-308-caramel',
        label: 'کد ۳۰۸ · نود کاراملی گرم',
        colorName: 'نود کاراملی (کد ۳۰۸)',
        colorHex: '#b47b52',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '۱۵ میلی‌لیتر · جلوه کرمی مات/براق',
        price: 295000,
        stock: 15,
        image: gelPolishImg,
      },
      {
        id: 'gp-412-burgundy',
        label: 'کد ۴۱۲ · زرشکی تیره پاییزی',
        colorName: 'زرشکی تیره (کد ۴۱۲)',
        colorHex: '#4c0519',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '۱۵ میلی‌لیتر · جلوه براق عمیق',
        price: 310000,
        stock: 9,
        image: gelPolishImg,
      },
      {
        id: 'gp-519-dusty-rose',
        label: 'کد ۵۱۹ · رز کالباسی چرک',
        colorName: 'رز چرک (کد ۵۱۹)',
        colorHex: '#9d6b78',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '۱۵ میلی‌لیتر · جلوه کرمی یک‌دست',
        price: 295000,
        stock: 0,
        image: gelPolishImg,
      },
    ],
    specs: [
      { label: 'کد رنگ انتخابی', value: 'سری ۱۰۱ تا ۵۱۹ (مطابق تنوع انتخاب‌شده)' },
      { label: 'حجم شیشه', value: '۱۵ میلی‌لیتر در شیشه محافظ نور UV' },
      { label: 'نوع جلوه', value: 'کلاسیک براق، نچرال شیری و کرمی پیگمنت‌دار' },
      { label: 'زمان خشک‌شدن', value: '۳۰ تا ۶۰ ثانیه زیر دستگاه LED / UV' },
    ],
    faqs: [
      {
        question: 'آیا برای ماندگاری بهتر به بیس کات و تاپ کات نیاز است؟',
        answer: 'بله، پس از آماده‌سازی صدف ناخن و زدن رابر بیس، دو لایه نازک لاک ژل و در پایان تاپ کات اجرا می‌شود.',
      },
      {
        question: 'بافت لاک ژل با چند لایه کاور کامل می‌دهد؟',
        answer: 'در رنگ‌های کرمی و تیره معمولاً در ۱ تا ۲ لایه نازک پوشش یکنواخت ایجاد می‌شود و رنگ‌های شیری بافت نیمه‌شفاف دارند.',
      },
    ],
  },
  {
    id: 'polygel-builder-set',
    title: 'پلی‌ژل تیوپی و بیلدر ژل کاشت ناخن همراه قلم دو سر (نمایشی)',
    englishModel: 'Builder Gel & Polygel System',
    brandName: 'Kolbe Lak',
    categoryId: 'gel-polygel',
    categoryLabel: 'ژل و پلی‌ژل',
    image: polygelKitImg,
    gallery: [polygelKitImg, tipsFormerSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ژل و پلی‌ژل سلف‌لولینگ بدون شره‌کردن، مناسب لمینیت، کاشت با قالب دوال و استحکام‌سازی ناخن.',
    fullDescription:
      'مجموعه ژل‌های کاشت در بافت‌های کاسه‌ای (بیلدر) و تیوپی (پلی‌ژل) برای کاربری سریع ناخن‌کاران و تمرین هنرجویان. قوام متعادل این متریال امکان فرم‌دهی دقیق در خط لبخند و ریشه بدون جاری‌شدن به سمت کوتیکول را فراهم می‌کند.',
    variants: [
      {
        id: 'pg-cover-pink-30',
        label: 'پلی‌ژل هلویی کاور · ۳۰ گرم',
        colorName: 'هلویی کاور',
        colorHex: '#e6b2b8',
        optionGroupLabel: 'نوع و وزن',
        optionValue: 'پلی‌ژل تیوپی · ۳۰ گرم',
        price: 580000,
        originalPrice: 660000,
        stock: 20,
        image: polygelKitImg,
      },
      {
        id: 'bg-milky-50',
        label: 'بیلدر ژل شیری · ۵۰ گرم',
        colorName: 'سفید شیری',
        colorHex: '#f5f2eb',
        optionGroupLabel: 'نوع و وزن',
        optionValue: 'بیلدر ژل کاسه‌ای · ۵۰ گرم',
        price: 720000,
        originalPrice: 810000,
        stock: 14,
        image: polygelKitImg,
      },
      {
        id: 'bg-clear-50',
        label: 'بیلدر ژل کلیر شفاف · ۵۰ گرم',
        colorName: 'شفاف (Clear)',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'نوع و وزن',
        optionValue: 'بیلدر ژل کاسه‌ای · ۵۰ گرم',
        price: 690000,
        stock: 11,
        image: polygelKitImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پلی‌ژل غلیظ تیوپی / بیلدر ژل کاسه‌ای (نمونه)' },
      { label: 'رنگ‌بندی', value: 'هلویی کاور، سفید شیری و کلیر شفاف' },
      { label: 'وزن بسته‌بندی', value: '۳۰ گرم (تیوپی) و ۵۰ گرم (کاسه‌ای)' },
      { label: 'روش اجرا', value: 'سازگار با قالب دوال فرم، تیپ و فرمر کاغذی' },
    ],
    faqs: [
      {
        question: 'برای کار با پلی‌ژل به چه محلولی نیاز است؟',
        answer: 'برای نچسبیدن قلم به پلی‌ژل از کلینر یا اسلیپ سولوشن به‌مقدار کم روی سر قلم استفاده می‌شود.',
      },
    ],
  },
  {
    id: 'manicure-tools-pro',
    title: 'ست ابزار مانیکور استیل ضدزنگ و سرسوهان الماسه ۵ تکه (نمایشی)',
    englishModel: 'Precision Steel Manicure & Bits Set',
    brandName: 'Kolbe Lak Tools',
    categoryId: 'manicure-tools',
    categoryLabel: 'ابزار مانیکور و پدیکور',
    image: manicureToolsImg,
    gallery: [manicureToolsImg, pedicureSpaSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'نیپر کوتیکول تیغه تیز، عقب‌زن دو سر آج‌دار، قیچی مانیکور و پک ۵ سرسوهان الماسه مانیکور روسی.',
    fullDescription:
      'ابزارهای مانیکور دقیق با آلیاژ استیل مقاوم در برابر رطوبت و مواد ضدعفونی‌کننده سالنی. لبه دقیق نیپر و قیچی برای پاک‌سازی تمیز دور ناخن در مانیکور کمبی و روسی طراحی شده است.',
    variants: [
      {
        id: 'tool-nipper-5mm',
        label: 'ست کامل + نیپر تیغه ۵ میلی‌متر',
        colorName: 'استیل مات برس‌خورده',
        colorHex: '#94a3b8',
        optionGroupLabel: 'نوع و اندازه تیغه',
        optionValue: 'نیپر ۵mm + قیچی + عقب‌زن + ۵ سرسوهان',
        price: 1650000,
        originalPrice: 1890000,
        stock: 10,
        image: manicureToolsImg,
      },
      {
        id: 'tool-nipper-7mm',
        label: 'ست کامل + نیپر تیغه ۷ میلی‌متر',
        colorName: 'استیل براق',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'نوع و اندازه تیغه',
        optionValue: 'نیپر ۷mm + قیچی + عقب‌زن + ۵ سرسوهان',
        price: 1720000,
        stock: 7,
        image: manicureToolsImg,
      },
    ],
    specs: [
      { label: 'نوع ابزار', value: 'نیپر کوتیکول، قیچی مانیکور، عقب‌زن دو سر و سرسوهان الماسه' },
      { label: 'اندازه تیغه نیپر', value: '۵ میلی‌متر (ظریف) یا ۷ میلی‌متر (استاندارد)' },
      { label: 'جنس بدنه', value: 'استیل ضدزنگ قابل استریل در دستگاه اتوکلاو و فور' },
      { label: 'درجه زبری سرسوهان', value: 'قرمز (نرم) و آبی (متوسط) برای پاک‌سازی کوتیکول' },
    ],
    faqs: [
      {
        question: 'آیا این ابزارها قابلیت قرارگیری در دستگاه استریل حرارتی را دارند؟',
        answer: 'بله، در مشخصات نمونه این ست از استیل مقاوم در برابر حرارت خشک و محلول‌های ضدعفونی استفاده شده است.',
      },
    ],
  },
  {
    id: 'dust-collector-80w',
    title: 'فن گردگیر و زیردستی ناخن ۸۰ وات با فیلتر قابل تعویض (نمایشی)',
    englishModel: 'Mesa Dust Collector 80W',
    brandName: 'Kolbe Lak Studio',
    categoryId: 'devices',
    categoryLabel: 'دستگاه و تجهیزات برقی',
    image: dustCollectorSvg,
    gallery: [dustCollectorSvg],
    hasVariants: false,
    bestSellerRank: 6,
    shortDescription:
      'زیر دستی ارگونومیک با مکش قوی و صدای کنترل‌شده برای جمع‌آوری گرد سوهان‌کشی در میز ناخن.',
    fullDescription:
      'زیردستی فن‌دار ۸۰ وات فضای میز کار ناخن‌کار را از ذرات ریز پودر و ژل پاک نگه می‌دارد. بدنه شیب‌دار آن برای راحتی دست مشتری و تمیزکاری سریع پس از هر مراجعه طراحی شده است.',
    variants: [
      {
        id: 'dust-white-gold',
        label: 'سفید / حلقه طلایی · ۸۰ وات',
        colorName: 'سفید و طلایی',
        colorHex: '#eae4d9',
        optionGroupLabel: 'توان و فیلتر',
        optionValue: '۸۰ وات با ولوم تنظیم دور + فیلتر مشبک',
        price: 2950000,
        originalPrice: 3350000,
        stock: 9,
        image: dustCollectorSvg,
      },
    ],
    specs: [
      { label: 'توان مکش نمونه', value: '۸۰ وات با دکمه چرخشی تنظیم شدت مکش' },
      { label: 'نوع فیلتر', value: 'فیلتر کارتریجی قابل شست‌وشو و تعویض' },
      { label: 'طراحی بدنه', value: 'شیب ارگونومیک مناسب قرارگیری مچ و دست مشتری' },
    ],
    faqs: [
      {
        question: 'فیلتر گردگیر هر چند وقت یک‌بار باید تمیز شود؟',
        answer: 'توصیه می‌شود پس از هر ۲ تا ۳ نوبت سوهان‌کشی، گرد روی فیلتر با برس خشک تخلیه شود.',
      },
    ],
  },
  {
    id: 'acrylic-powder-monomer',
    title: 'ست پودر کاشت اکریلیک و لیکوئید مومومر کم‌بو (نمایشی)',
    englishModel: 'Acrylic Cover Powder & Monomer',
    brandName: 'Kolbe Lak',
    categoryId: 'acrylic',
    categoryLabel: 'پودر و لیکوئید',
    image: acrylicLiquidSvg,
    gallery: [acrylicLiquidSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'پودر اکریلیک دانه‌بندی ریز بدون هواگرفتگی همراه با لیکوئید بنفش ضدزردی.',
    fullDescription:
      'ست پودر و لیکوئید کاشت اکریلیک با سرعت خشک‌شدن متعادل، گزینه‌ای مناسب برای ناخن‌کاران حرفه‌ای و هنرجویانی است که روی فرم‌دهی مواد با قلم اکریلیک تمرین می‌کنند.',
    variants: [
      {
        id: 'acr-peach-120',
        label: 'پودر هلویی کاور ۵۰ گرم + لیکوئید ۱۲۰ میل',
        colorName: 'هلویی کاور',
        colorHex: '#e8b4bc',
        optionGroupLabel: 'حجم و رنگ پودر',
        optionValue: 'پودر ۵۰g هلویی + لیکوئید ۱۲۰ml',
        price: 940000,
        originalPrice: 1080000,
        stock: 16,
        image: acrylicLiquidSvg,
      },
      {
        id: 'acr-clear-120',
        label: 'پودر کلیر شفاف ۵۰ گرم + لیکوئید ۱۲۰ میل',
        colorName: 'کلیر شفاف',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'حجم و رنگ پودر',
        optionValue: 'پودر ۵۰g کلیر + لیکوئید ۱۲۰ml',
        price: 890000,
        stock: 13,
        image: acrylicLiquidSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پودر کاشت اکریلیک و لیکوئید مومومر EMA' },
      { label: 'رنگ پودر', value: 'هلویی کاور (پوشاننده) و کلیر (شفاف)' },
      { label: 'وزن / حجم', value: 'پودر ۵۰ گرم + لیکوئید ۱۲۰ میلی‌لیتر' },
      { label: 'ویژگی لیکوئید', value: 'حالت بنفش جهت جلوگیری از زردشدن کاشت' },
    ],
    faqs: [
      {
        question: 'آیا این لیکوئید برای کاشت فرنچ و طراحی سه‌بعدی مناسب است؟',
        answer: 'بله، زمان ست‌شدن متوسط آن امکان کنترل توپک مواد را هم در کاشت پایه و هم در طراحی برجسته می‌دهد.',
      },
    ],
  },
  {
    id: 'prep-kit-4step',
    title: 'پک ۴ تایی آماده‌سازی و دوام کاشت (دیهیدراتور، پرایمر، رابر بیس، تاپ شاین)',
    englishModel: '4-Step Nail Prep & Finish Kit',
    brandName: 'Kolbe Lak',
    categoryId: 'prep',
    categoryLabel: 'مواد آماده‌سازی ناخن',
    image: prepLiquidsSvg,
    gallery: [prepLiquidsSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'چهار مرحله ضروری زیرسازی و پایان کاشت برای جلوگیری از لیفت و افزایش درخشندگی سطح ناخن.',
    fullDescription:
      'تمامی مراحل کلیدی پیش از موادگذاری و پس از لاک ژل در یک پک هماهنگ: دیهیدراتور چربی‌زدا، پرایمر برای چسبندگی، رابر بیس انعطاف‌پذیر و تاپ کات بدون نوچ (No-Wipe).',
    variants: [
      {
        id: 'prep-nonacid',
        label: 'پک با پرایمر غیراسیدی (استاندارد ژل)',
        colorName: 'پرایمر غیراسیدی',
        colorHex: '#d4af37',
        optionGroupLabel: 'نوع پرایمر پک',
        optionValue: '۴ شیشه ۱۵ml · پرایمر غیراسیدی',
        price: 1180000,
        originalPrice: 1350000,
        stock: 22,
        image: prepLiquidsSvg,
      },
      {
        id: 'prep-acid',
        label: 'پک با پرایمر اسیدی (کاشت پودر و صدف چرب)',
        colorName: 'پرایمر اسیدی',
        colorHex: '#27272a',
        optionGroupLabel: 'نوع پرایمر پک',
        optionValue: '۴ شیشه ۱۵ml · پرایمر اسیدی',
        price: 1210000,
        stock: 11,
        image: prepLiquidsSvg,
      },
    ],
    specs: [
      { label: 'اجزای پک نمونه', value: 'دیهیدراتور + پرایمر + رابر بیس + تاپ کات No-Wipe' },
      { label: 'حجم هر شیشه', value: '۱۵ میلی‌لیتر' },
      { label: 'کاربرد', value: 'زیرسازی کاشت پودر، ژل، لمینیت و ژلیش ناخن طبیعی' },
    ],
    faqs: [
      {
        question: 'تفاوت پک پرایمر اسیدی و غیراسیدی چیست؟',
        answer: 'پرایمر غیراسیدی مانند چسب دوطرفه برای ژل و بیس‌ها مناسب است و پرایمر اسیدی بیشتر برای ناخن‌های چرب و کاشت پودر استفاده می‌شود.',
      },
    ],
  },
  {
    id: 'tips-and-forms-pack',
    title: 'باکس ۵۰۰ عددی تیپ کاشت بادامی همراه رول فرمر کاغذی (نمایشی)',
    englishModel: 'Almond Nail Tips 500pcs + Forms',
    brandName: 'Kolbe Lak',
    categoryId: 'tips-forms',
    categoryLabel: 'تیپ و فرمر',
    image: tipsFormerSvg,
    gallery: [tipsFormerSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'باکس شماره‌بندی‌شده از سایز ۰ تا ۹ در حالت‌های شفاف و نچرال به همراه رول فرمر درجه‌دار.',
    fullDescription:
      'تیپ‌های انعطاف‌پذیر بدون ترک‌خوردگی هنگام کوتاه‌کردن، همراه با فرمر کاغذی ضخیم با چسبندگی مطمئن برای اجرای فرم‌های بادامی، بالرینا و مربعی.',
    variants: [
      {
        id: 'tips-almond-clear',
        label: 'تیپ بادامی شفاف + رول فرمر ۳۰۰ عددی',
        colorName: 'شفاف (Clear)',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'فرم و رنگ تیپ',
        optionValue: 'بادامی شفاف · ۵۰۰ عدد + رول فرمر',
        price: 420000,
        stock: 28,
        image: tipsFormerSvg,
      },
      {
        id: 'tips-coffin-natural',
        label: 'تیپ بالرینا نچرال + رول فرمر ۳۰۰ عددی',
        colorName: 'نچرال استخوانی',
        colorHex: '#efe5d6',
        optionGroupLabel: 'فرم و رنگ تیپ',
        optionValue: 'بالرینا نچرال · ۵۰۰ عدد + رول فرمر',
        price: 445000,
        stock: 17,
        image: tipsFormerSvg,
      },
    ],
    specs: [
      { label: 'تعداد تیپ داخل باکس', value: '۵۰۰ عدد در ۱۰ سایز مجزا (۰ تا ۹)' },
      { label: 'متریال تیپ', value: 'پلاستیک ABS انعطاف‌پذیر مقاوم در برابر شکستگی' },
      { label: 'فرمر همراه', value: 'رول فرمر کاغذی طلایی خط‌کشی‌شده برای تنظیم قد' },
    ],
    faqs: [],
  },
  {
    id: 'nail-art-brushes-kit',
    title: 'ست قلم طراحی ظریف ناخن، ابزار داتینگ و پودر کروم (نمایشی)',
    englishModel: 'Fine Liner & Chrome Design Set',
    brandName: 'Kolbe Lak Art',
    categoryId: 'nail-art',
    categoryLabel: 'دیزاین و اکسسوری ناخن',
    image: nailArtBrushesSvg,
    gallery: [nailArtBrushesSvg],
    hasVariants: false,
    shortDescription:
      'شامل قلم لاینر ۷ و ۱۱ میلی‌متر، قلم آمبره، قلم بیضی ژل، داتینگ دو سر و کروم شامپاینی.',
    fullDescription:
      'مجموعه کاربردی برای اجرای فرنچ کلاسیک، خط‌کشی‌های ظریف مینیمال، آمبره و کاشت کروم آینه‌ای. الیاف نرم مویی بدون بازشدن سر قلم کاربری دقیقی ایجاد می‌کند.',
    variants: [
      {
        id: 'art-set-gold',
        label: 'پک ۶ تکه دسته مشکی-طلایی + کروم',
        colorName: 'شامپاینی / مشکی',
        colorHex: '#c99a3e',
        optionGroupLabel: 'اقلام پک',
        optionValue: '۴ قلم طراحی + داتینگ + پودر کروم',
        price: 540000,
        originalPrice: 620000,
        stock: 19,
        image: nailArtBrushesSvg,
      },
    ],
    specs: [
      { label: 'سایز قلم‌های لاینر', value: '۷ میلی‌متر و ۱۱ میلی‌متر مخصوص فرنچ و اسلیم‌لاین' },
      { label: 'اقلام طراحی', value: 'قلم آمبره، قلم ژل تخت، داتینگ فلزی و پودر کروم' },
      { label: 'نگهداری قلم', value: 'شست‌وشو با تاپ ژل یا کلینر ملایم پس از پایان کار' },
    ],
    faqs: [
      {
        question: 'آیا از الیاف قلم برای مواد ژل و آبرنگ ناخن می‌توان استفاده کرد؟',
        answer: 'بله، الیاف مصنوعی متراکم این ست برای ژل‌پینت، لاک ژل و طراحی خطوط ظریف سازگار است.',
      },
    ],
  },
  {
    id: 'pedicure-files-pack',
    title: 'پک سوهان دستی هلالی، بافر و رنده پدیکور استیل (نمایشی)',
    englishModel: 'Manicure & Pedicure File Kit',
    brandName: 'Kolbe Lak Tools',
    categoryId: 'manicure-tools',
    categoryLabel: 'ابزار مانیکور و پدیکور',
    image: pedicureSpaSvg,
    gallery: [pedicureSpaSvg],
    hasVariants: false,
    shortDescription:
      'شامل سوهان هلالی ۱۰۰/۱۸۰، بافر صیقل‌دهنده چهاروجهی و رنده پدیکور کفی ضدلغزش.',
    fullDescription:
      'ابزارهای فرم‌دهی دستی برای تکمیل فرم نهایی کاشت، مات‌کردن سطح ناخن پیش از موادگذاری و مراقبت از پاشنه در خدمات پدیکور سالنی.',
    variants: [
      {
        id: 'pedi-kit-std',
        label: 'بسته ترکیبی مانیکور و پدیکور',
        colorName: 'مشکی / استیل',
        colorHex: '#27272a',
        optionGroupLabel: 'درجه زبری سوهان',
        optionValue: '۱۰۰/۱۸۰ گریت + بافر + رنده پدیکور',
        price: 380000,
        stock: 25,
        image: pedicureSpaSvg,
      },
    ],
    specs: [
      { label: 'نوع ابزار', value: 'سوهان دستی هلالی، بلوک بافر و رنده کف پا' },
      { label: 'زبری سوهان', value: 'سمت ۱۰۰ برای مواد کاشت و سمت ۱۸۰ برای آماده‌سازی' },
      { label: 'قابلیت شست‌وشو', value: 'بدنه استیل رنده پدیکور قابل شست‌وشو و ضدعفونی' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
