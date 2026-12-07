export interface Course {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  category: string; // ascii snake_case key
  duration: string;
  lessonsCount?: number;
}

export const CATEGORY_LABELS: Record<string, string> = {
  fashion_style: 'مد و استایل گوچی',
  digital_art: 'هنر دیجیتال فانتزی',
  story_writing: 'داستان‌نویسی خلاق',
  game_design: 'طراحی بازی و انیمه',
  ai_basics: 'مبانی هوش مصنوعی'
};

export const initialCourses: Course[] = [
  {
    id: 'course-1',
    title: 'جادوی پرامپت‌نویسی برای مد و فشن گوچی',
    description: 'یاد بگیرید چطور برای طراحی لباس‌های مدرن و شیک پرامپت‌های بی‌نقص بنویسید.',
    coverImage: '/__l5e/assets-v1/223c68d9-64db-4c3c-a572-34b853d2ec54/prototype-commerce.jpg',
    progress: 75,
    totalLessons: 4,
    completedLessons: 3,
    category: 'fashion_style',
    duration: '۱۲ دقیقه',
    lessonsCount: 4
  },
  {
    id: 'course-2',
    title: 'خلق دنیای انیمه و قهرمانان فانتزی',
    description: 'رازهای ساخت شخصیت‌های کارتونی جذاب و محیط‌های رویایی با هوش مصنوعی.',
    coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    progress: 30,
    totalLessons: 5,
    completedLessons: 2,
    category: 'game_design',
    duration: '۱۸ دقیقه',
    lessonsCount: 5
  },
  {
    id: 'course-3',
    title: 'داستان‌نویسی جادویی با همراهی هوش مصنوعی',
    description: 'چگونه ایده‌های ذهنی‌تان را به داستان‌های کوتاه هیجان‌انگیز تبدیل کنید.',
    coverImage: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    progress: 0,
    totalLessons: 6,
    completedLessons: 0,
    category: 'story_writing',
    duration: '۲۵ دقیقه',
    lessonsCount: 6
  }
];

export const initialPrompts = [
  {
    id: 'prompt-1',
    rawIdea: 'یک گربه فضایی با کلاه‌کاسکت نئونی در کهکشان بنفش',
    englishPrompt: 'A cute cosmic cat wearing a neon glowing astronaut helmet, sitting on a glowing asteroid, floating in a vibrant purple nebula, digital art style, highly detailed --ar 16:9 --v 6.0',
    tags: ['فانتزی', 'گربه', 'فضایی'],
    category: 'game_design',
    createdAt: 'دیروز'
  },
  {
    id: 'prompt-2',
    rawIdea: 'کفش کتانی اسپرت مدرن با گل‌های رز دیجیتال روی آن',
    englishPrompt: 'Futuristic cyberpunk sneakers with glowing holographic roses embroidered on the side, neon lighting, dark studio background, cinematic product photography --v 6.0',
    tags: ['فشن', 'کتانی', 'گوچی'],
    category: 'fashion_style',
    createdAt: '۳ روز پیش'
  },
  {
    id: 'prompt-3',
    rawIdea: 'قلعه جادویی معلق میان ابرها هنگام غروب آفتاب خیس',
    englishPrompt: 'A magical floating medieval castle suspended in soft pink and gold clouds during sunset, waterfalls cascading into the sky, cinematic fantasy concept art --ar 4:3',
    tags: ['معماری', 'فانتزی', 'قلعه'],
    category: 'story_writing',
    createdAt: 'یک هفته پیش'
  }
];
