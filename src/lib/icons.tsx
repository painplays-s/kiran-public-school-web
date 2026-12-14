import type { ComponentType } from 'react';
import {
  FlaskConical,
  Monitor,
  Trophy,
  ShieldCheck,
  GraduationCap,
  BookOpen,
  Library,
  Building2,
  Award,
  HeartHandshake,
  Sparkles,
  Bus,
  type LucideProps,
} from 'lucide-react';

type IconComponent = ComponentType<LucideProps>;

export const iconMap: Record<string, IconComponent> = {
  FlaskConical,
  Monitor,
  Trophy,
  ShieldCheck,
  GraduationCap,
  BookOpen,
  Library,
  Building2,
  Award,
  HeartHandshake,
  Sparkles,
  Bus,
};

export const ICON_OPTIONS = Object.keys(iconMap);

export function getIcon(name: string | undefined): IconComponent {
  return (name && iconMap[name]) || GraduationCap;
}
