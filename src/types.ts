export interface Course {
  id: string;
  name: string;
  category: 'school' | 'higher' | 'entrance';
  duration: string;
  targetAudience: string;
  description: string;
  highlights: string[];
  iconName: string;
  imageUrl: string;
}

export interface Subject {
  id: string;
  name: string;
  iconName: string;
  description: string;
  classes: string[];
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  course: string;
  text: string;
  rating: number;
  date: string;
  isVerified: boolean;
}

export interface SupportItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface InquiryFormData {
  fullName: string;
  phone: string;
  email: string;
  courseOfInterest: string;
  currentClassGrade: string;
  preferredTiming: string;
  message: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
