// All the text on the site lives here. Edit this file to update the page.
import circana from './logos/circana.png'
import ipsos from './logos/ipsos.png'
import ycp from './logos/ycp.png'
import yougov from './logos/yougov.png'
import photo from './photo.jpg'

export const profile = {
  name: 'Benjamin Dang',
  title: 'Marketing Science & Insights',
  email: 'dangnhathoa01@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hoadang/',
  github: 'https://github.com/BenDang01',
  photo,
  intro: [
    'I turn research and data into commercial decisions, across brand tracking, campaign effectiveness, segmentation and driver modelling. I have worked in insights and consulting in Sydney and Ho Chi Minh City.',
    "Let's connect.",
  ],
}

export const cards = [
  {
    icon: '💼',
    label: 'PM @ Dynata',
    heading: 'Current Role',
    items: [
      'Project Manager, Marketing Science & Corporate Insights (ANZ).',
      'Campaign measurement, brand tracking and audience analysis.',
      'Tools: SQL, Python, Tableau, Power BI, SPSS and VBA.',
    ],
  },
  {
    icon: '🎓',
    label: 'UNSW Alumnus',
    heading: 'Education',
    items: [
      'Bachelor of Commerce, Finance and Business Analytics, December 2024.',
      'UNSW International Student Award.',
      'UNSW Business School International Pathways Award.',
      '1st Place: UNSW x EY Climate Ideation Case Competition (2023).',
      '1st Runner-up: ASEAN Case Competition (2022).',
      'Finalist: DoorDash Management Consulting Competition (2023).',
      'Finalist: P&G CEO Challenge (2022).',
    ],
  },
  {
    icon: '🌱',
    label: 'Current Sidequests',
    heading: 'Current Sidequests',
    items: ['Freelance Consultant', 'Bartender'],
  },
]

export const experience = [
  { company: 'YouGov', logo: yougov, title: 'Research Executive', dates: 'Jan 2025 – Mar 2026',
    summary: 'Managed 15 enterprise clients. Highlights: 10% uplift in brand awareness for a global travel agency, 15% lift in advertising awareness for a major QSR brand, and 8% ROI measured on a major bank’s AFL sponsorship.' },
  { company: 'Circana', logo: circana, title: 'Associate Consultant Intern', dates: 'Feb 2024 – Apr 2024',
    summary: 'Used SQL on FMCG retail scan data to find sales and pricing drivers, surfacing assortment, promotion and category growth opportunities.' },
  { company: 'Ipsos Strategy3', logo: ipsos, title: 'Associate Consultant · Vietnam', dates: 'Jan 2022 – Jan 2023',
    summary: 'Driver modelling and segmentation that contributed to a 10% NPS improvement, 4% retention uplift, 15% visitor growth post-COVID and 10% better conversion.' },
  { company: 'YCP', logo: ycp, title: 'Management Consulting Analyst · Vietnam', dates: 'Jan 2021 – Jan 2022',
    summary: 'Redesigned a life insurer’s CX measurement, securing a 3-year program extension, and identified up to 15% distribution upside for a snacks and beverages group.' },
]

export const projects = [
  { group: 'Marketing science', items: [
    'Marketing mix modelling for an alcoholic beverage brand',
    'Media ROI with CPG scan data for a grocery retailer',
  ] },
  { group: 'Customer & growth strategy', items: [
    'CX analytics and transformation for a leading retail bank',
    'Customer acquisition strategy for a resort and entertainment complex',
    'Full potential strategy for a regional coffee chain',
    'CX strategy transformation for a life insurer',
  ] },
  { group: 'Market entry & due diligence', items: [
    'APAC opportunity assessment and go-to-market for an industrial manufacturer',
    'Commercial due diligence and M&A target evaluation for private equity',
  ] },
]
