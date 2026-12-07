export interface UserProfile {
  id: string;
  name: string;
  city: string;
  streak: number;
  plan: 'free' | 'pro' | 'vip' | 'enterprise';
  daily_prompts_used: number;
  daily_limit: number;
  avatar_url: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  content: string;
  checklist: { id: string; text: string; completed: boolean }[];
  completed: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  cover_url: string;
  progress: number;
  category: string;
  lessons: Lesson[];
}

export interface PromptItem {
  id: string;
  raw_idea: string;
  english_prompt: string;
  tags: string[];
  style: string;
  created_at?: string;
  actor_id?: string;
}

export interface PricingPlan {
  id: 'free' | 'pro' | 'vip' | 'enterprise';
  name: string;
  price: number; // in Tomans
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}
