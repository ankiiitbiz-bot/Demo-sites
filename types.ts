import { LucideIcon } from 'lucide-react';

export interface MenuItem {
  name: string;
  description: string;
  price?: string;
  highlight?: boolean;
}

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
}