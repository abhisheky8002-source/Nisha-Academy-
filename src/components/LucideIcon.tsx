import React from 'react';
import { 
  GraduationCap, 
  BookMarked, 
  Building, 
  Award, 
  Calculator, 
  Target, 
  Briefcase, 
  ShieldAlert, 
  Coins, 
  BookOpen,
  BookOpenCheck,
  TrendingUp, 
  Percent, 
  BarChart3, 
  Receipt, 
  PenTool, 
  HelpCircle, 
  FileText, 
  CheckSquare, 
  Library, 
  Users, 
  ShieldCheck, 
  History, 
  MessageSquareText,
  MapPin,
  Clock,
  Phone,
  ArrowRight,
  Sparkles,
  Star,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Navigation,
  School,
  CalendarCheck
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  GraduationCap,
  BookMarked,
  Building,
  Award,
  Calculator,
  Target,
  Briefcase,
  ShieldAlert,
  Coins,
  BookOpen,
  BookOpenCheck,
  TrendingUp,
  Percent,
  BarChart3,
  Receipt,
  PenTool,
  HelpCircle,
  FileText,
  CheckSquare,
  Library,
  Users,
  ShieldCheck,
  History,
  MessageSquareText,
  MapPin,
  Clock,
  Phone,
  ArrowRight,
  Sparkles,
  Star,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Navigation,
  School,
  CalendarCheck
};

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export function LucideIcon({ name, className = '', size = 20 }: LucideIconProps) {
  const IconComponent = iconMap[name];
  if (!IconComponent) {
    // Fallback icon
    return <BookOpen className={className} size={size} />;
  }
  return <IconComponent className={className} size={size} />;
}
