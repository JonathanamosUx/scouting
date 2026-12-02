import {
  FinancialYearData,
  MineOperation,
  NavItem,
  NewsArticle,
  ReportDocument,
  TimelineMilestone,
} from '../types';

export const MEDIA_ASSETS = {
  heroOpenPit: '/src/assets/images/hero_mexico_openpit_1796162802214.jpg',
  undergroundSilver: '/src/assets/images/underground_silver_mine_1796162801785.jpg',
  processingPlant: '/src/assets/images/processing_plant_facility_1796162803261.jpg',
  rehabilitation: '/src/assets/images/sustainability_rehabilitation_1796162803441.jpg',
  engineersSafety: '/src/assets/images/mining_engineers_safety_1796162803985.jpg',
  bullionOre: '/src/assets/images/silver_gold_bullion_1796162803651.jpg',
} as const;

export const OFFICIAL_LINKS = {
  website: 'https://www.fresnilloplc.com/',
  operations: 'https://www.fresnilloplc.com/what-we-do/mines-in-operation/',
  exploration: 'https://www.fresnilloplc.com/what-we-do/exploration-pipeline/',
  investors: 'https://www.fresnilloplc.com/investor-relations/',
  reports: 'https://www.fresnilloplc.com/investor-relations/reports-and-presentations/',
  sustainability: 'https://www.fresnilloplc.com/sustainability/',
  careers: 'https://www.fresnilloplc.com/sustainability/our-people/',
  media: 'https://www.fresnilloplc.com/media/',
  contact: 'https://www.fresnilloplc.com/contact-us/',
  lse: 'https://www.londonstockexchange.com/stock/FRES/fresnillo-plc/company-page',
  bmv: 'https://www.bmv.com.mx/',
  youtube: 'https://www.youtube.com/results?search_query=Fresnillo+plc',
} as const;

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'About Us',
    to: '/about',
    dropdown: [
      { label: 'Who We Are', to: '/about#who-we-are' },
      { label: 'At a Glance', to: '/about#at-a-glance' },
      { label: 'Our History', to: '/about#our-history' },
      { label: 'Our Strategy', to: '/about#our-strategy' },
      { label: 'Our Business Model', to: '/about#business-model' },
      { label: 'Leadership', to: '/about#leadership' },
      { label: 'Corporate Governance', to: '/about#governance' },
    ],
  },
  {
    label: 'Our Operations',
    to: '/operations',
    dropdown: [
      { label: 'Operations Overview', to: '/operations#overview' },
      { label: 'Mining Portfolio', to: '/operations#mining-portfolio' },
      { label: 'Exploration Projects', to: '/operations#exploration-projects' },
      { label: 'Development Projects', to: '/operations#development-projects' },
    ],
  },
  {
    label: 'Sustainability',
    to: '/sustainability',
    dropdown: [
      { label: 'Sustainability Overview', to: '/sustainability#overview' },
      { label: 'Health and Safety', to: '/sustainability#health-safety' },
      { label: 'Environment', to: '/sustainability#environment' },
      { label: 'Communities', to: '/sustainability#communities' },
      { label: 'Our People', to: '/sustainability#our-people' },
      { label: 'Sustainability Reports', to: '/sustainability#reports' },
    ],
  },
  {
    label: 'Investors',
    to: '/investors',
    dropdown: [
      { label: 'Investment Case', to: '/investors#investment-case' },
      { label: 'Financial Results', to: '/investors#financial-results' },
      { label: 'Annual Reports', to: '/investors#annual-reports' },
      { label: 'Production Reports', to: '/investors#production-reports' },
      { label: 'Regulatory Announcements', to: '/investors#announcements' },
      { label: 'Share Information', to: '/investors#share-information' },
      { label: 'Financial Calendar', to: '/investors#financial-calendar' },
      { label: 'Dividends', to: '/investors#dividends' },
    ],
  },
  {
    label: 'Media',
    to: '/media',
    dropdown: [
      { label: 'Latest News', to: '/media#latest-news' },
      { label: 'Press Releases', to: '/media#press-releases' },
      { label: 'Media Gallery', to: '/media#media-gallery' },
      { label: 'Videos', to: '/media#videos' },
      { label: 'Publications', to: '/media#publications' },
    ],
  },
  {
    label: 'Careers',
    to: '/careers',
  },
  {
    label: 'Contact',
    to: '/contact',
  },
];

export const COMPANY_KEY_STATS = [
  {
    value: '2008',
    label: 'Public Listing',
    detail: 'Year Fresnillo plc became a publicly listed company on the London and Mexican stock exchanges.',
  },
  {
    value: '1887',
    label: 'Mining Heritage',
    detail: 'Origins of the group’s continuous mining history through Industrias Peñoles in Mexico.',
  },
  {
    value: '8',
    label: 'Mine Operations',
    detail: 'Operating mines reported on the corporate portfolio, noting Soledad-Dipolos is currently suspended.',
  },
  {
    value: '2',
    label: 'Precious Metals',
    detail: 'Primary precious metals focus: silver and gold, complemented by lead and zinc by-products.',
  },
];

export const MINING_OPERATIONS: MineOperation[] = [
  {
    id: 'fresnillo',
    name: 'Fresnillo Mine',
    state: 'Zacatecas',
    type: 'Underground',
    metals: 'Primary Silver (with gold, lead & zinc)',
    status: 'Operating',
    shortRole: 'Historic flagship primary silver mine in the Proaño district.',
    description:
      'Located in Zacatecas state, Fresnillo is the Group’s historic flagship underground silver operation with centuries of silver production heritage in the Proaño hill district.',
    highlights: [
      'Underground epithermal vein system',
      'Flagship Fresnillo District processing complex',
      'Ongoing shaft deepening and ventilation upgrades',
    ],
    coordinates: { x: 47.5, y: 54.0 },
    image: MEDIA_ASSETS.undergroundSilver,
    imageAlt: 'Underground haulage and drilling drift at a silver mine operation',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/mines-in-operation/fresnillo/',
  },
  {
    id: 'saucito',
    name: 'Saucito Mine',
    state: 'Zacatecas',
    type: 'Underground',
    metals: 'Primary Silver & Gold',
    status: 'Operating',
    shortRole: 'Adjacent underground silver complex achieving commercial production in 2011.',
    description:
      'Positioned adjacent to the Fresnillo mine in the Zacatecas silver belt, Saucito operates as a major underground primary silver producer with shared regional infrastructure synergies.',
    highlights: [
      'Commenced commercial production in 2011',
      'Multiple vein structures including Jarillas and Mezquite',
      'Integrated flotation beneficiation plant',
    ],
    coordinates: { x: 49.2, y: 56.5 },
    image: MEDIA_ASSETS.processingPlant,
    imageAlt: 'Mineral processing plant and thickener tanks in Zacatecas highlands',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/mines-in-operation/saucito/',
  },
  {
    id: 'juanicipio',
    name: 'Juanicipio',
    state: 'Zacatecas',
    type: 'Underground',
    metals: 'Primary Silver (with gold, lead & zinc)',
    status: 'Operating',
    shortRole: 'Modern underground silver operation operated by Fresnillo in the Fresnillo District.',
    description:
      'Juanicipio is a high-grade underground silver-gold deposit situated in the Fresnillo District, Zacatecas, operated by Fresnillo plc as a joint venture with MAG Silver.',
    highlights: [
      'Dedicated 4,000 tpd flotation plant',
      'High-grade Valdecañas vein system',
      'Key contributor to Group primary silver output',
    ],
    coordinates: { x: 45.8, y: 55.2 },
    image: MEDIA_ASSETS.undergroundSilver,
    imageAlt: 'Modern underground mining vehicle operating along mineralised vein drift',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/mines-in-operation/juanicipio/',
  },
  {
    id: 'san-julian',
    name: 'San Julián',
    state: 'Chihuahua / Durango',
    type: 'Underground',
    metals: 'Silver & Gold',
    status: 'Operating',
    shortRole: 'Underground silver-gold vein complex in the Sierra Madre Occidental.',
    description:
      'Straddling the border of Chihuahua and Durango states, San Julián operates underground vein systems following the scheduled completion of its disseminated ore body (DOB).',
    highlights: [
      'Located in the prolific Sierra Madre gold-silver belt',
      'High-grade epithermal vein mining',
      'Dedicated leaching and flotation processing facilities',
    ],
    coordinates: { x: 37.8, y: 38.2 },
    image: MEDIA_ASSETS.processingPlant,
    imageAlt: 'Highland precious metals milling and flotation facility',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/mines-in-operation/san-julian/',
  },
  {
    id: 'cienega',
    name: 'Ciénega Mine',
    state: 'Durango',
    type: 'Underground',
    metals: 'Gold & Silver',
    status: 'Operating',
    shortRole: 'Long-standing underground gold and silver mine in Durango.',
    description:
      'Located in Santiago Papasquiaro, Durango, Ciénega is an underground gold and silver mine supported by satellite deposits and continuous district exploration.',
    highlights: [
      'Underground vein operations with satellite ore zones',
      'Gold-silver doré and concentrate production',
      'Long-established community engagement in Durango',
    ],
    coordinates: { x: 41.2, y: 45.4 },
    image: MEDIA_ASSETS.engineersSafety,
    imageAlt: 'Mining geologists and engineers reviewing mine survey maps on site',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/mines-in-operation/cienega/',
  },
  {
    id: 'herradura',
    name: 'Herradura Mine',
    state: 'Sonora',
    type: 'Open-Pit',
    metals: 'Primary Gold (with silver)',
    status: 'Operating',
    shortRole: 'One of Mexico’s largest open-pit gold operations in northwestern Sonora.',
    description:
      'Situated in the Caborca desert corridor of northwestern Sonora, Herradura is Fresnillo’s flagship open-pit gold mine utilising dynamic leaching and heap-leach processing.',
    highlights: [
      'Large-scale open-pit mining fleet and dynamic leaching plant',
      'Cornerstone of Fresnillo’s gold production portfolio',
      'Extensive desert environmental rehabilitation programmes',
    ],
    coordinates: { x: 22.8, y: 20.5 },
    image: MEDIA_ASSETS.heroOpenPit,
    imageAlt: 'Aerial view of open-pit gold mining terraces and haulage fleet in Sonora',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/mines-in-operation/herradura/',
  },
  {
    id: 'noche-buena',
    name: 'Noche Buena',
    state: 'Sonora',
    type: 'Open-Pit',
    metals: 'Gold',
    status: 'Closure Phase',
    shortRole: 'Mature open-pit gold mine transitioning through mine closure and rehabilitation.',
    description:
      'Located near Herradura in Sonora, Noche Buena is an open-pit heap-leach gold mine that has completed active mining and is advancing through residual leaching and planned closure.',
    highlights: [
      'Integrated within the Penmont regional cluster',
      'Active residual gold recovery from leach pads',
      'Structured environmental reclamation and biodiversity restoration',
    ],
    coordinates: { x: 24.4, y: 18.8 },
    image: MEDIA_ASSETS.rehabilitation,
    imageAlt: 'Revegetated terraced mine slopes with native desert flora in Sonora',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/mines-in-operation/noche-buena/',
  },
  {
    id: 'soledad-dipolos',
    name: 'Soledad-Dipolos',
    state: 'Sonora',
    type: 'Open-Pit',
    metals: 'Gold',
    status: 'Suspended',
    shortRole: 'Open-pit gold asset in Sonora where mining operations remain suspended.',
    description:
      'Located in the Herradura corridor of Sonora, Soledad-Dipolos is an open-pit gold operation currently suspended pending resolution of land access and legal matters.',
    highlights: [
      'Operations currently suspended',
      'Located in the prospective Caborca gold belt',
      'Ongoing dialogue and legal review reported in disclosures',
    ],
    coordinates: { x: 21.3, y: 22.1 },
    image: MEDIA_ASSETS.heroOpenPit,
    imageAlt: 'Open-pit mining benches in the Sonoran desert corridor',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/mines-in-operation/soledad-dipolos/',
  },
  {
    id: 'orisyvo',
    name: 'Orisyvo',
    state: 'Chihuahua',
    type: 'Development Project',
    metals: 'Gold & Silver',
    status: 'Development',
    shortRole: 'World-class high-sulphidation epithermal gold project in the Sierra Madre.',
    description:
      'Located in the Sierra Madre mountains of Chihuahua, Orisyvo hosts a major gold and silver mineral resource currently advancing through technical engineering, geotechnical work, and community programmes.',
    highlights: [
      'Large-scale gold resource base in Chihuahua',
      'Pre-feasibility engineering and infrastructure studies',
      'Dedicated social and environmental baseline initiatives',
    ],
    coordinates: { x: 33.6, y: 31.4 },
    image: MEDIA_ASSETS.engineersSafety,
    imageAlt: 'Geotechnical and exploration team reviewing mountain terrain mapping',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/exploration-pipeline/',
  },
  {
    id: 'tajitos',
    name: 'Tajitos',
    state: 'Sonora',
    type: 'Development Project',
    metals: 'Gold',
    status: 'Development',
    shortRole: 'Low strip-ratio open-pit gold project in the Herradura Corridor.',
    description:
      'Situated in northwestern Sonora near the Herradura processing hub, Tajitos is an advanced disseminated gold project undergoing core drilling, metallurgical testing, and economic assessment.',
    highlights: [
      'Synergistic proximity to Penmont regional infrastructure',
      'Ongoing resource expansion drilling in western zones',
      'Heap-leach metallurgical evaluation',
    ],
    coordinates: { x: 25.9, y: 21.8 },
    image: MEDIA_ASSETS.rehabilitation,
    imageAlt: 'Sonoran desert ridge surrounding exploration project zone',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/exploration-pipeline/',
  },
  {
    id: 'rodeo',
    name: 'Rodeo',
    state: 'Durango',
    type: 'Exploration Project',
    metals: 'Gold',
    status: 'Exploration',
    shortRole: 'Advanced gold exploration project in central Durango.',
    description:
      'Located in central Durango, Rodeo is an advanced exploration target evaluated for initial open-pit configuration, continuing resource definition, and regional infrastructure planning.',
    highlights: [
      'Strategic northern cluster gold target',
      'Metallurgical testing and resource definition',
      'Integrated regional community outreach',
    ],
    coordinates: { x: 43.0, y: 47.9 },
    image: MEDIA_ASSETS.engineersSafety,
    imageAlt: 'Exploration geologists evaluating drill core targets in northern Mexico',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/exploration-pipeline/',
  },
  {
    id: 'guanajuato',
    name: 'Guanajuato District',
    state: 'Guanajuato',
    type: 'Exploration Project',
    metals: 'Silver & Gold',
    status: 'Exploration',
    shortRole: 'Historic epithermal silver-gold vein district spanning over 40 km.',
    description:
      'In central Mexico’s historic Guanajuato mining district, Fresnillo is conducting targeted step-out core drilling across southern vein corridors, building significant silver and gold resources.',
    highlights: [
      'Classic epithermal silver-gold vein systems',
      'Multi-year core drilling and conceptual mine studies',
      'Environmental baseline and local stakeholder engagement',
    ],
    coordinates: { x: 52.8, y: 63.0 },
    image: MEDIA_ASSETS.bullionOre,
    imageAlt: 'Silver-gold mineralised ore specimen alongside refined silver bullion',
    officialUrl: 'https://www.fresnilloplc.com/what-we-do/exploration-pipeline/',
  },
];

export const HISTORICAL_MILESTONES: TimelineMilestone[] = [
  {
    year: '1554',
    title: 'Discovery of Silver in the Fresnillo District',
    description:
      'Silver mineral veins are documented in the Proaño hill area of Zacatecas, establishing one of the world’s longest-running precious metals districts.',
  },
  {
    year: '1887',
    title: 'Foundations of Industrias Peñoles',
    description:
      'Mining operations commence under Peñoles in northern Mexico, forming the industrial heritage and technical foundation from which Fresnillo plc traces its origins.',
  },
  {
    year: '2008',
    title: 'IPO on London & Mexican Stock Exchanges',
    description:
      'Fresnillo plc completes its landmark Initial Public Offering in May 2008 on the London Stock Exchange alongside a secondary listing on the Mexican Stock Exchange (Ticker: FRES).',
  },
  {
    year: '2011',
    title: 'Saucito Commercial Production',
    description:
      'The Saucito underground primary silver mine in Zacatecas commences commercial production, reinforcing the Group’s leading global silver output.',
  },
  {
    year: '2016',
    title: 'San Julián Expansion Milestone',
    description:
      'Commissioning begins at the San Julián silver-gold complex on the Chihuahua-Durango border, expanding Fresnillo’s presence in the Sierra Madre Occidental.',
  },
  {
    year: '2023',
    title: 'Juanicipio Plant Commissioning & Ramp-Up',
    description:
      'The Juanicipio underground silver-gold facility in Zacatecas transitions from commissioning to commercial production ramp-up at its dedicated processing plant.',
  },
  {
    year: '2026',
    title: 'Executive Finance Succession Plan',
    description:
      'Long-serving CFO Mario Arreguín announces planned retirement after a 37-year career with the Group, with Rodrigo Sandoval appointed CFO Designate.',
  },
];

export const FINANCIAL_PERFORMANCE_DATA: FinancialYearData[] = [
  {
    year: 'FY 2023',
    revenueUsdM: 2708.5,
    ebitdaUsdM: 655.7,
    silverMoz: 56.3,
    goldKoz: 610.6,
    note: 'Total revenue US$2,708.5m; EBITDA US$655.7m; Attributable silver 56.3 moz (incl. Silverstream); Gold 610.6 koz.',
  },
  {
    year: 'FY 2024',
    revenueUsdM: 3496.4,
    ebitdaUsdM: 1547.3,
    silverMoz: 56.3,
    goldKoz: 631.6,
    note: 'Total revenue US$3,496.4m (Adjusted US$3,640m); EBITDA US$1,547.3m; Silver 56.3 moz; Gold 631.6 koz.',
  },
  {
    year: 'FY 2025',
    revenueUsdM: 4561.2,
    ebitdaUsdM: 2637.0,
    silverMoz: 48.7,
    goldKoz: 600.3,
    note: 'Total revenue US$4,561.2m (Adjusted US$4,645.3m); EBITDA US$2,637.0m; Silver 48.7 moz; Gold 600.3 koz.',
  },
];

export const LEADERSHIP_PROFILES = [
  {
    name: 'Alejandro Baillères',
    role: 'Chairman of the Board',
    bio: 'Serves as Chairman of Fresnillo plc, providing strategic stewardship aligned with the long-term industrial governance tradition of Grupo BAL and Industrias Peñoles.',
  },
  {
    name: 'Octavio Alvídrez',
    role: 'Chief Executive Officer',
    bio: 'Appointed Chief Executive Officer in August 2012. Joined the Group in 1988 and has held senior operational, corporate, and financial leadership roles across Mexico and London.',
  },
  {
    name: 'Mario Arreguín / Rodrigo Sandoval',
    role: 'Chief Financial Officer Transition',
    bio: 'Following a 37-year career leading finance at Peñoles and Fresnillo plc since its 2008 IPO, Mario Arreguín announced planned retirement in 2026 with Rodrigo Sandoval appointed CFO Designate.',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'fy2025-preliminary-results',
    title: 'Full Year 2025 Financial & Production Summary',
    date: 'Reference Summary · FY 2025',
    category: 'Financial Results',
    summary:
      'Revenue reached US$4,561.2 million and EBITDA rose to US$2,637.0 million, supported by disciplined cost control and precious metals market strength.',
    content:
      'In full-year 2025 disclosures, Fresnillo plc reported total revenue of US$4,561.2 million (adjusted revenue US$4,645.3 million) and EBITDA of US$2,637.0 million. Attributable gold production of 600.3 koz exceeded full-year guidance, while attributable silver output (including Silverstream) totalled 48.7 moz following the scheduled cessation of the San Julián disseminated ore body.',
    image: MEDIA_ASSETS.bullionOre,
    imageAlt: 'Refined silver bullion bars and gold-bearing mineral specimen',
    isDemoSample: false,
    officialUrl: OFFICIAL_LINKS.reports,
  },
  {
    id: 'juanicipio-operational-integration',
    title: 'Juanicipio Sustains High-Grade Underground Contribution in Zacatecas',
    date: 'Reference Update · Operations',
    category: 'Production Updates',
    summary:
      'The Juanicipio underground primary silver complex continues to strengthen the Group’s flagship Fresnillo District production profile.',
    content:
      'Operating alongside the Fresnillo and Saucito mines in Zacatecas, Juanicipio’s dedicated processing facility reinforces district-wide operational resilience, ore blending flexibility, and infrastructure efficiency.',
    image: MEDIA_ASSETS.undergroundSilver,
    imageAlt: 'Underground mine haulage loader operating inside a Zacatecas silver drift',
    isDemoSample: true,
    officialUrl: OFFICIAL_LINKS.operations,
  },
  {
    id: 'renewable-energy-water-stewardship',
    title: 'Advancing Renewable Electricity & Closed-Circuit Water Recycling',
    date: 'Demonstration Showcase · Sustainability',
    category: 'Sustainability',
    summary:
      'Fresnillo’s environmental strategy emphasises high renewable electricity adoption, closed-circuit water recycling, and native flora rehabilitation.',
    content:
      'Across arid northern operations such as Herradura and highland complexes in Zacatecas and Durango, Fresnillo aligns climate reporting with TCFD frameworks, prioritising municipal wastewater reuse and progressive land reclamation.',
    image: MEDIA_ASSETS.rehabilitation,
    imageAlt: 'Restored desert hillside with native agave and vegetation near mining site',
    isDemoSample: true,
    officialUrl: OFFICIAL_LINKS.sustainability,
  },
  {
    id: 'cfo-succession-2026',
    title: 'Planned Chief Financial Officer Succession Announced',
    date: 'Reference Update · September 2026',
    category: 'Corporate News',
    summary:
      'After 37 years with the Group, Mario Arreguín transitions to senior advisor as Rodrigo Sandoval is appointed CFO Designate.',
    content:
      'Fresnillo plc announced a structured executive finance handover in September 2026, ensuring continuity across capital allocation, financial reporting, and investor engagement.',
    image: MEDIA_ASSETS.engineersSafety,
    imageAlt: 'Corporate technical and operations leadership reviewing site plans',
    isDemoSample: false,
    officialUrl: OFFICIAL_LINKS.investors,
  },
  {
    id: 'orisyvo-guanajuato-pipeline',
    title: 'Exploration Pipeline Focus: Orisyvo, Tajitos, Rodeo & Guanajuato',
    date: 'Demonstration Showcase · Exploration',
    category: 'Exploration and Development',
    summary:
      'Targeted drilling and pre-feasibility engineering across key Mexican gold and silver districts sustain long-term resource replacement.',
    content:
      'Fresnillo maintains disciplined greenfield and brownfield exploration programmes concentrated in Mexico’s premier epithermal and disseminated precious metals belts, advancing projects through rigorous economic and social feasibility gates.',
    image: MEDIA_ASSETS.processingPlant,
    imageAlt: 'Mineral processing facility supporting regional exploration clusters',
    isDemoSample: true,
    officialUrl: OFFICIAL_LINKS.exploration,
  },
];

export const REPORT_DOCUMENTS: ReportDocument[] = [
  {
    id: 'ar-2025',
    title: 'Annual Report & Accounts 2025',
    period: 'FY 2025',
    publishedDate: 'March 2026 (Official Archive)',
    category: 'Annual Reports',
    summary:
      'Comprehensive integrated report covering strategic priorities, mineral reserves & resources, financial statements, governance, and TCFD sustainability disclosures.',
    officialUrl: OFFICIAL_LINKS.reports,
  },
  {
    id: 'prelim-2025',
    title: 'Preliminary Financial Results FY 2025',
    period: 'FY 2025',
    publishedDate: 'Early 2026 (Official Archive)',
    category: 'Financial Results',
    summary:
      'Full-year audited financial highlights: US$4,561.2m revenue, US$2,637.0m EBITDA, balance sheet strength, and dividend distribution overview.',
    officialUrl: OFFICIAL_LINKS.reports,
  },
  {
    id: 'prod-2025',
    title: 'Full Year Production Report 2025',
    period: 'FY 2025',
    publishedDate: 'January 2026 (Official Archive)',
    category: 'Production Reports',
    summary:
      'Mine-by-mine silver and gold output summary: 48.7 moz attributable silver and 600.3 koz attributable gold, plus operational outlook.',
    officialUrl: OFFICIAL_LINKS.reports,
  },
  {
    id: 'sust-2025',
    title: 'Sustainability & HSECR Data Book',
    period: 'FY 2025',
    publishedDate: '2026 (Official Archive)',
    category: 'Sustainability Reports',
    summary:
      'Detailed Health, Safety, Environment and Community Relations metrics including TRIFR trends, Scope 1 & 2 emissions, renewable electricity, and water efficiency.',
    officialUrl: OFFICIAL_LINKS.sustainability,
  },
];

export const OFFICIAL_CONTACTS = [
  {
    id: 'mexico-hq',
    title: 'Corporate Headquarters – Mexico',
    entity: 'Fresnillo plc | Mexico City',
    address: [
      'Calzada Legaria, No. 549, Torre 2',
      'Colonia 10 de Abril, Delegación Miguel Hidalgo',
      '11250 México D.F., Mexico',
    ],
    phone: '+52 (55) 5279 3000',
    email: 'Refer to official contact portal',
    officialUrl: OFFICIAL_LINKS.contact,
  },
  {
    id: 'london-ir',
    title: 'Investor Relations – London',
    entity: 'Fresnillo Management Services Ltd',
    address: ['21 Upper Brook Street', 'London W1K 7PY', 'United Kingdom'],
    phone: '+44 (0) 20 7399 2470',
    email: 'IR@fresnilloplc.com',
    officialUrl: OFFICIAL_LINKS.investors,
  },
  {
    id: 'sustainability-dept',
    title: 'Sustainability Department',
    entity: 'HSECR & Community Relations',
    address: [
      'Calzada Legaria, No. 549, Torre 2',
      'Colonia 10 de Abril, 11250 Ciudad de México',
    ],
    phone: '+52 (55) 5279 3000',
    email: 'Refer to official sustainability disclosures',
    officialUrl: OFFICIAL_LINKS.sustainability,
  },
  {
    id: 'media-enquiries',
    title: 'Media Enquiries',
    entity: 'Corporate Communications & Press',
    address: ['London / Mexico City Press Desk', '21 Upper Brook Street, London W1K 7PY'],
    phone: '+44 (0) 20 7399 2470',
    email: 'Refer to official media centre',
    officialUrl: OFFICIAL_LINKS.media,
  },
  {
    id: 'general-enquiries',
    title: 'General Corporate Enquiries',
    entity: 'Corporate Administration',
    address: [
      'Calzada Legaria, No. 549, Torre 2',
      'Delegación Miguel Hidalgo, 11250 Ciudad de México',
    ],
    phone: '+52 (55) 5279 3000',
    email: 'Refer to www.fresnilloplc.com/contact-us/',
    officialUrl: OFFICIAL_LINKS.contact,
  },
];
