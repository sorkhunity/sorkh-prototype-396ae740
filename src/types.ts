import React from 'react';

export type CourseCategory = 'programming' | 'design' | 'business' | 'languages';
export type PlanType = 'free' | 'pro' | 'vip';
export type UserRole = 'user' | 'admin';

export interface Course {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  lessonsCount: number;
  duration: string;
  progress: number;
  category: CourseCategory;
}

export interface PromptItem {
  id: string;
  rawIdea: string;
  englishPrompt: string;
  tags: string[];
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  age: number;
  plan: PlanType;
  streak: number;
  role: UserRole;
  registeredAt: string;
  currentCourse?: string;
  courseProgress?: number;
}
