import { Course, PromptItem, UserProfile, PricingPlan } from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'rahil_isfahan_16',
  name: 'راحیل',
  city: 'اصفهان',
  streak: 7,
  plan: 'pro',
  daily_prompts_used: 12,
  daily_limit: 50,
  avatar_url: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
};

export const INITIAL_PROMPTS: PromptItem[] = [
  {
    id: 'p-1',
    raw_idea: 'گربه با لباس گوچی در اصفهان',
    english_prompt: 'A cute fluffy Persian cat wearing a luxurious Gucci silk jacket and designer sunglasses, sitting gracefully by the historic Si-o-se-pol bridge in Isfahan at sunset, cinematic golden hour lighting, hyper-realistic, 8k resolution, photorealistic masterpiece',
    tags: ['گربه', 'گوچی', 'اصفهان', 'سینمایی', 'لوکس'],
    style: 'photorealistic',
    created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: 'p-2',
    raw_idea: 'پسر نوجوان در اتاق سایبرپانک با نور نئون بنفش',
    english_prompt: 'A 16-year-old teen gamer sitting in a futuristic cyber-punk bedroom with glowing purple and cyan neon lights, multiple holographic monitors showing code and AI art, wearing stylish streetwear hoodie, masterpiece, vibrant contrast',
    tags: ['سایبرپانک', 'گیمر', 'نئون', 'اتاق آینده‌نگر'],
    style: 'digital_art',
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
];

export const MOCK_COURSES: Course[] = [
  {
    id: 'c-1',
    title: 'مبانی مهندسی پرامپت از صفر تا صد',
    description: 'چگونه با هوش مصنوعی حرف بزنیم تا دقیقاً همان چیزی را که در ذهن داریم بسازد.',
    cover_url: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    progress: 80,
    category: 'beginner',
    lessons: [
      {
        id: 'l-1',
        title: '۱. جادوی کلمات کلیدی و صفت‌های توصیفی',
        duration: '۲ دقیقه',
        content: 'در این درس می‌آموزید که چطور به جای جملات گنگ، از صفت‌های کلیدی دقیق (مثل cinematic lighting, 8k, hyper-detailed) استفاده کنید تا هوش مصنوعی تصاویر خیره‌کننده تولید کند.',
        checklist: [
          { id: 'cl-1', text: 'آشنایی با ساختار سه‌بخشی پرامپت (سوژه + جزئیات + سبک)', completed: true },
          { id: 'cl-2', text: 'تمرین انتخاب صفت‌های نورپردازی', completed: true },
          { id: 'cl-3', text: 'تست یک پرامپت نمونه در جادوگر', completed: true },
        ],
        completed: true,
      },
      {
        id: 'l-2',
        title: '۲. تکنیک‌های پیشرفته وزن‌دهی به کلمات',
        duration: '۳ دقیقه',
        content: 'چگونه به بخش‌های مهم پرامپت اهمیت بیشتری بدهیم و نویزها را حذف کنیم.',
        checklist: [
          { id: 'cl-4', text: 'درک مفهوم وزن کلمات در Midjourney و DALL-E', completed: true },
          { id: 'cl-5', text: 'جلوگیری از خطاهای رایج تولید دست و صورت', completed: true },
        ],
        completed: true,
      },
    ],
  },
  {
    id: 'c-2',
    title: 'طراحی استایل مد و فشن دیجیتال با AI',
    description: 'ترکیب استایل‌های مدرن خیابانی و برندهای لوکس با پرامپت‌های خلاقانه.',
    cover_url: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    progress: 45,
    category: 'intermediate',
    lessons: [
      {
        id: 'l-3',
        title: '۱. آشنایی با سبک‌های لباس و اکسسوری در پرامپت',
        duration: '۲ دقیقه',
        content: 'چگونه نام برندهای معروف، الگوهای پارچه (silk, velvet) و استایل‌های خیابانی (streetwear) را وارد پرامپت کنید.',
        checklist: [
          { id: 'cl-6', text: 'لیست کلمات کلیدی فشن', completed: true },
          { id: 'cl-7', text: 'ساخت پرامپت پوشش مدل با عینک آفتابی', completed: false },
        ],
        completed: false,
      },
    ],
  },
  {
    id: 'c-3',
    title: 'تولید محتوا و داستان‌سرایی تصویری',
    description: 'ساخت کمیک، استوری‌پانل و کاراکترهای ثابت برای داستان‌های شخصی.',
    cover_url: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    progress: 10,
    category: 'advanced',
    lessons: [
      {
        id: 'l-4',
        title: '۱. ثابت نگه داشتن چهره کاراکتر در چند تصویر',
        duration: '۳ دقیقه',
        content: 'رازهای حرفه‌ای برای حفظ ثبات هویت کاراکتر در سناریوهای مختلف.',
        checklist: [
          { id: 'cl-8', text: 'استفاده از کدهای ثبات کاراکتر', completed: false },
          { id: 'cl-9', text: 'تمرین سناریونویسی تصویری', completed: false },
        ],
        completed: false,
      },
    ],
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'رایگان',
    price: 0,
    period: 'همیشگی',
    description: 'مناسب برای شروع و آشنایی با دنیای پرامپت‌نویسی',
    features: [
      '۵ پرامپت هوشمند در روز',
      'دسترسی به مینی‌درس‌های سطح مقدماتی',
      'ذخیره تا ۲۰ پرامپت در گالری',
    ],
  },
  {
    id: 'pro',
    name: 'حرفه‌ای پرو',
    price: 299000,
    period: 'ماهانه',
    description: 'انتخاب اول راحیل و نوجوانان خلاق برای خلق آثار حرفه‌ای',
    features: [
      'پرامپت هوشمند نامحدود',
      'دسترسی کامل به تمام دوره‌ها و مینی‌درس‌ها',
      'گالری نامحدود با تگ‌گذاری خودکار',
      'پشتیبانی اختصاصی در چت',
    ],
    popular: true,
  },
  {
    id: 'vip',
    name: 'ویژه (VIP)',
    price: 699000,
    period: 'ماهانه',
    description: 'برای سازندگان محتوا و طراحان حرفه‌ای دیجیتال',
    features: [
      'تمامی امکانات پلن پرو',
      'مشاوره اختصاصی هفتگی با اساتید AI',
      'دسترسی زودتر به ابزارهای جدید',
      'گواهی‌نامه رسمی پایان دوره',
    ],
  },
  {
    id: 'enterprise',
    name: 'سازمانی',
    price: 2990000,
    period: 'ماهانه',
    description: 'مناسب مدارس، آموزشگاه‌ها و تیم‌های خلاق',
    features: [
      'پنل گروهی برای تا ۲۰ دانش‌آموز/عضو',
      'آموزش حضوری یا آنلاین اختصاصی',
      'سفارشی‌سازی قالب‌های پرامپت',
    ],
  },
];
