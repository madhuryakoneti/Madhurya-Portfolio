import type { LucideIcon } from 'lucide-react';
import { Braces, Cloud, Code2, Layers, Palette, Server, TrendingUp, Wrench } from 'lucide-react';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
] as const;

export const EMAIL_ADDRESS = 'madhurya.koneti28@gmail.com';

export const SOCIALS = {
  linkedin: 'https://www.linkedin.com/in/madhurya-koneti-15b2aa217/',
  email: `mailto:${EMAIL_ADDRESS}`,
};

export interface ExperiencePosition {
  title: string;
  dates: string;
  summary: string;
  points: string[];
  tags: string[];
  caseStudySlug?: string;
}

export interface ExperienceItem {
  company: string;
  meta: string;
  icon: LucideIcon;
  positions: ExperiencePosition[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Ingram Micro Platform Technology India Pvt. Ltd.',
    meta: 'Mumbai, India | July 2024 – July 2026',
    icon: Server,
    positions: [
      {
        title: 'Software Engineer',
        dates: 'August 2025 – July 2026',
        summary:
          'Modernizing enterprise data workflows, developing cloud-based integrations, and supporting business-critical CRM applications.',
        points: [
          'Migrated legacy SSIS packages into C#/.NET 8 console applications, using Google BigQuery as the primary data source.',
          'Developed and deployed GCP Cloud Run Jobs for enterprise data integration and automated processing.',
          'Built Microsoft Dynamics 365 and Dataverse integrations using C# and the Dataverse SDK.',
          'Implemented batch processing, parallel execution, and SQL-based data partitioning to improve processing throughput.',
          'Provided L3 support, performing code-level debugging and resolving complex production issues.',
        ],
        tags: ['C#', '.NET 8', 'Google Cloud Platform', 'BigQuery', 'Cloud Run Jobs', 'SSIS', 'SQL', 'Dataverse', 'Dynamics 365', 'Bitbucket'],
        caseStudySlug: 'ssis-dotnet-cloud-migration',
      },
      {
        title: 'Trainee Software Developer',
        dates: 'July 2024 – July 2025',
        summary: 'Developing enterprise CRM solutions and supporting global business operations.',
        points: [
          'Developed and enhanced Microsoft Dynamics 365 and Dataverse solutions.',
          'Provided L2 support by investigating functional issues and troubleshooting user problems.',
          'Managed support requests through ServiceNow and Jira while collaborating with global technical teams.',
        ],
        tags: ['Microsoft Dynamics 365', 'Dataverse', 'ServiceNow', 'Jira'],
      },
    ],
  },
  {
    company: 'State Bank of India',
    meta: 'Navi Mumbai, India',
    icon: TrendingUp,
    positions: [
      {
        title: 'Data Analyst Intern',
        dates: 'April 2024 – June 2024',
        summary:
          'Worked with large-scale banking data at SBI, one of India’s largest banks, with a nationwide network of 23,000+ domestic branches.',
        points: [
          'Analyzed approximately 10 million records spanning two years across 10 branches to identify historical cash demand patterns.',
          'Explored time-series forecasting approaches to predict branch-level cash requirements.',
          'Developed predictive models to support more efficient cash planning and allocation.',
          'Evaluated model performance and refined forecasting approaches to improve prediction accuracy.',
        ],
        tags: ['Python', 'Pandas', 'Time Series Forecasting', 'Deep Learning', 'Machine Learning', 'Data Analysis'],
        caseStudySlug: 'sbi-cash-forecasting',
      },
    ],
  },
  {
    company: 'GST Logistics Pvt. Ltd.',
    meta: 'Mumbai, India',
    icon: Code2,
    positions: [
      {
        title: 'Front-End Developer Intern',
        dates: 'April 2023 – March 2024',
        summary:
          'Contributing to a logistics management platform that improves shipment visibility and operational workflows.',
        points: [
          'Contributed to a logistics management application supporting shipment tracking and operational workflows.',
          'Developed interfaces for clients, freight forwarders, and administrators.',
          'Contributed to application features involving machine learning, chatbot functionality, and analytics dashboards.',
        ],
        tags: ['React.js', 'Node.js', 'Bootstrap', 'PostgreSQL', 'Machine Learning', 'Analytics'],
      },
    ],
  },
  {
    company: 'Lab Systems Pvt. Ltd.',
    meta: 'Mumbai, India',
    icon: Palette,
    positions: [
      {
        title: 'UX Design Intern',
        dates: 'August 2022 – October 2022',
        summary: 'Designing accessible and intuitive digital experiences for public-facing government services.',
        points: [
          'Designed mobile and web interfaces for government-led emergency utility services.',
          'Created Figma prototypes to communicate user journeys and application workflows.',
          'Contributed UX design work for public-facing Maharashtra State Government applications.',
        ],
        tags: ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping', 'User Workflows'],
      },
    ],
  },
];

export const CERTIFICATIONS: string[] = [
  'IBM Data Science Professional Certificate',
  'Programming Foundations with JavaScript, HTML and CSS',
  'Introduction to Web Development',
];

export const PUBLICATION = {
  title: 'Enhanced Logistics Management Through Predictive Modelling and Analysis Framework',
  conference: 'ICISC 2024',
  year: '2024',
  doi: '10.1109/ICISC62624.2024.00051',
  url: 'https://doi.org/10.1109/ICISC62624.2024.00051',
  relatedProjectSlug: 'ontrans-move-with-ease',
};

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const SKILLS: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: ['Python', 'SQL', 'C#', 'JavaScript'],
  },
  {
    title: 'Software Development',
    icon: Braces,
    skills: ['.NET', 'React.js', 'Node.js', 'REST APIs'],
  },
  {
    title: 'Enterprise Platforms',
    icon: Layers,
    skills: ['Microsoft Dynamics 365', 'Dataverse', 'SSIS'],
  },
  {
    title: 'Data Science & Analytics',
    icon: TrendingUp,
    skills: [
      'Machine Learning',
      'Time Series Forecasting',
      'Data Cleaning',
      'Data Preprocessing',
      'Exploratory Data Analysis',
      'Data Visualization',
      'Pandas',
    ],
  },
  {
    title: 'Databases & Cloud',
    icon: Cloud,
    skills: ['Google BigQuery', 'PostgreSQL', 'Amazon Redshift', 'Google Cloud Platform', 'Cloud Run'],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    skills: ['Git', 'Bitbucket', 'Azure DevOps', 'Jira', 'DBeaver', 'Power BI', 'Excel', 'Figma'],
  },
];

export interface EducationItem {
  degree: string;
  school: string;
  date: string;
  details: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Science in Computer Science',
    school: 'Stony Brook University',
    date: 'August 2026 – May 2028',
    details: [
      'Concentration: Data Science',
      'Relevant Coursework: Human-Computer Interaction, Data Science Fundamentals, Database Systems',
    ],
  },
  {
    degree: 'Bachelor of Engineering in Information Technology',
    school: 'University of Mumbai',
    date: 'August 2020 – June 2024',
    details: ['Honours: Artificial Intelligence and Machine Learning', 'GPA: 9.62/10'],
  },
];
