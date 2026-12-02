export type MineStatus = 'Operating' | 'Suspended' | 'Closure Phase' | 'Development' | 'Exploration';

export interface MineOperation {
  id: string;
  name: string;
  state: string;
  type: 'Underground' | 'Open-Pit' | 'Exploration Project' | 'Development Project';
  metals: string;
  status: MineStatus;
  shortRole: string;
  description: string;
  highlights: string[];
  coordinates: { x: number; y: number }; // Percentage positions on the Mexico SVG map
  image: string;
  imageAlt: string;
  officialUrl: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category:
    | 'Corporate News'
    | 'Financial Results'
    | 'Production Updates'
    | 'Sustainability'
    | 'Exploration and Development';
  summary: string;
  content: string;
  image: string;
  imageAlt: string;
  isDemoSample: boolean;
  officialUrl: string;
}

export interface ReportDocument {
  id: string;
  title: string;
  period: string;
  publishedDate: string;
  category: 'Annual Reports' | 'Financial Results' | 'Production Reports' | 'Sustainability Reports';
  summary: string;
  officialUrl: string;
}

export interface FinancialYearData {
  year: string;
  revenueUsdM: number;
  ebitdaUsdM: number;
  silverMoz: number;
  goldKoz: number;
  note: string;
}

export interface NavDropdownItem {
  label: string;
  to: string;
  description?: string;
}

export interface NavItem {
  label: string;
  to: string;
  dropdown?: NavDropdownItem[];
}
