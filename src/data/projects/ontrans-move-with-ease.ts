import { OntransIllustration } from '@/components/projects/illustrations/OntransIllustration';
import type { CaseStudy } from './types';

export const ontransMoveWithEase: CaseStudy = {
  slug: 'ontrans-move-with-ease',
  title: 'Ontrans',
  subtitle: 'Move with Ease',
  status: 'Completed',
  statusNote: 'Academic project',
  category: 'Logistics Technology · Predictive Modelling',
  description:
    'A full-stack logistics management platform developed as a final-year academic project in collaboration with GST Logistics Pvt. Ltd. The platform combines shipment tracking, role-based dashboards, predictive analytics, and chatbot functionality to support logistics operations.',
  tags: ['React.js', 'Node.js', 'Flask', 'PostgreSQL', 'Random Forest', 'Dialogflow', 'Power BI', 'Tableau'],
  accent: 'lavender',
  Illustration: OntransIllustration,
  overview: [],
  highlights: [
    'React.js frontend with role-based dashboards.',
    'Node.js and Flask backend components.',
    'PostgreSQL data storage.',
    'Random Forest customer-behaviour prediction model with 84.27% accuracy.',
    'Dialogflow and Kommunicate chatbot functionality.',
    'Power BI and Tableau analytics.',
  ],
  approach: {
    intro: 'The platform brings shipment tracking, role-based dashboards, predictive analytics, and a chatbot into one system.',
    steps: ['React.js dashboards', 'Node.js and Flask services', 'PostgreSQL storage', 'Random Forest prediction', 'Dialogflow and Kommunicate chatbot', 'Power BI and Tableau analytics'],
    caption: 'Components of the platform.',
  },
  contributions: [
    'Contributed to logistics management and shipment-tracking workflows.',
    'Developed interfaces supporting three user roles.',
    'Worked on predictive analytics, including the Random Forest model that achieved 84.27% accuracy.',
    'Contributed to chatbot functionality and analytics integration.',
  ],
  challenges: [],
  outcomes: {
    heading: 'Outcomes',
    items: ['The Random Forest customer-behaviour model achieved 84.27% accuracy.'],
  },
  learnings: [],
  relatedPublication: true,
};
