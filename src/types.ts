import React from 'react';

export interface Course {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  lessonsCount: number;
  duration: string;
  progress: number;
  category: string;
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
  plan: string;
  streak: number;
  role: 'user' | 'admin';
  registeredAt: string;
  currentCourse?: string;
  courseProgress?: number;
}
