
export interface ColorSwatch {
  name: string;
  hex: string;
  description: string;
  textColor?: string;
}

export interface TypographyStyle {
  label: string;
  size: string;
  weight: string;
  leading: string;
  tracking: string;
  usage: string;
}

export interface LandingModule {
  id: string;
  title: string;
  category: 'how-to' | 'why-use' | 'features';
  thumbnail: string;
  figmaNodeId?: string;
  figmaUrl?: string;
  componentName?: string; // To dynamically load the component
}

export interface NavItem {
  id: string;
  label: string;
  path: string;
  /** Nav-only parent: its children are separate pages, not anchors. */
  group?: boolean;
  /** Keep children visible. The item itself stays a page. */
  expanded?: boolean;
  /** Open this URL instead of a hash route. */
  href?: string;
  children?: NavItem[];
  /** Sidebar category title. Not a link. */
  heading?: boolean;
  /** Page this sidebar entry opens. Defaults to id. */
  section?: string;
  /** In-page section this sidebar entry scrolls to. */
  subId?: string;
}
