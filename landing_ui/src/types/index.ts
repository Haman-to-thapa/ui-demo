export interface NavItem {
  name: string;
  path: string;
  icon?: React.ReactNode;
}

export interface Feature {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
}

export interface ResponsiveProps {
  children: React.ReactNode;
  className?: string;
  breakpoints?: {
    mobile?: string;
    tablet?: string;
    desktop?: string;
    ultrawide?: string;
  };
}


export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  expertise: string[];
}

export interface Milestone {
  year: string;
  event: string;
  description: string;
}

export interface CompanyValue {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Statistic {
  label: string;
  value: string;
  icon: React.ReactNode;
}

export interface Platform {
  name: string;
  icon: string;
  description: string;
}