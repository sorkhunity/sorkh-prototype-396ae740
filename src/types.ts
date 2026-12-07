export interface Course {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  category: string;
  duration: string;
  lessonsCount?: number;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  content: string;
  videoUrl?: string;
  completed?: boolean;
}

export interface SavedPrompt {
  id: string;
  title?: string;
  rawIdea: string;
  englishPrompt: string;
  tags: string[];
  category?: string;
  isFavorite?: boolean;
  createdAt?: string;
  created_at?: string;
}

export interface PromptItem {
  id: string;
  title?: string;
  rawIdea: string;
  englishPrompt: string;
  tags: string[];
  category: string;
  isFavorite?: boolean;
  created_at?: string;
  createdAt?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  city: string;
  style: string;
  streak: number;
  plan: string;
  credits: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}
