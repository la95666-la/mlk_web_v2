export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface MainSlide {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  video?: string;
  poster?: string;
  cta?: { label: string; href: string };
}

export interface SpaceCard {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  href?: string;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  name: string;
  href: string;
  iconKey: string;
}
