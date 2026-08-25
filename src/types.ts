export interface MembershipPlan {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  isPopular?: boolean;
  pricing: {
    monthly: number;
    quarterly: number;
    halfYearly: number;
    annual: number;
  };
  features: string[];
  notIncluded?: string[];
  colorTheme: 'bronze' | 'gold' | 'crimson';
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialization: string[];
  experience: string;
  certifications: string[];
  bio: string;
  transformationsCount: number;
  image: string;
  instagramHandle?: string;
}

export interface ClassScheduleItem {
  id: string;
  title: string;
  category: 'HIIT' | 'Strength' | 'Zumba' | 'Yoga' | 'Boxing' | 'CrossFit';
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
  time: string;
  duration: string;
  trainer: string;
  intensity: 'Low' | 'Moderate' | 'High' | 'Extreme';
  caloriesBurn: number;
  maxSpots: number;
  availableSpots: number;
}

export interface FacilityZone {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  equipment: string[];
  highlights: string[];
  image: string;
  iconName: string;
}

export interface TransformationStory {
  id: string;
  name: string;
  age: number;
  profession: string;
  timeframe: string;
  achievement: string;
  weightChange: string;
  bodyFatChange: string;
  story: string;
  trainerName: string;
  imageBefore: string;
  imageAfter: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Gym Floor' | 'Heavy Iron' | 'Cardio Deck' | 'Steam & Spa' | 'Classes' | 'Nutrition Bar';
  image: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Membership' | 'Timings & Facilities' | 'Personal Training' | 'Beginners';
}

export interface VIPPass {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  goal: string;
  experienceLevel: string;
  preferredTime: string;
  passCode: string;
  generatedDate: string;
  expiryDate: string;
  status: 'Active' | 'Redeemed' | 'Expired';
}
