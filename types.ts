import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceArea {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  role?: string;
}

export enum ContactMethod {
  WHATSAPP = 'whatsapp',
  EMAIL = 'email',
  PHONE = 'phone'
}
