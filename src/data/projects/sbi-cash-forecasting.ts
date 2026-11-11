import { ForecastIllustration } from '@/components/projects/illustrations/ForecastIllustration';
import type { CaseStudy } from './types';

export const sbiCashForecasting: CaseStudy = {
  slug: 'sbi-cash-forecasting',
  title: 'SBI Cash Demand Forecasting',
  subtitle: 'Time-Series Forecasting for Branch Cash Planning',
  status: 'Completed',
  statusNote: 'Internship project',
  category: 'Data Science · Forecasting',
  description:
    'Analyzing two years of branch cash records to find the branches that needed the most attention and forecasting their near-term cash demand.',
  tags: ['Time Series Forecasting', 'Deep Learning', 'Pandas', 'Exploratory Data Analysis', 'Outlier Detection'],
  accent: 'sage',
  Illustration: ForecastIllustration,
  overview: [
    'Bank branches need enough cash on hand to meet demand. Planning too little risks shortages, and planning too much ties up funds.',
    'During an internship at State Bank of India, I analyzed about 10 million records spanning two years across roughly 10 branches to find where cash demand was unusual and where planning needed the most attention.',
  ],
  approach: {
    intro: 'The work moved from raw branch records to a forecast for the branch that needed the most attention.',
    steps: ['Raw branch records', 'Cleaning and preprocessing', 'Exploratory analysis', 'Time-series and deep learning models', 'Branch-level forecast'],
    caption: 'Illustrative workflow. The visual shows example data, not real figures.',
  },
  contributions: [
    'Cleaned and preprocessed about 10 million records.',
    'Ran exploratory analysis and outlier detection to identify unusual cash patterns.',
    'Built forecasting models using time-series analysis and deep learning for the branch that needed greater attention.',
  ],
  challenges: [
    {
      title: 'Separating unusual demand from noise',
      detail: 'Outlier detection was needed so that one-off spikes did not drive the forecast.',
    },
    {
      title: 'Choosing where to focus',
      detail: 'The analysis had to surface the few branches that needed the most attention across roughly 10 branches.',
    },
  ],
  outcomes: {
    heading: 'Outcomes',
    intro: 'Qualitative outcomes only. No accuracy figures are published for this project.',
    items: [
      'Identified branches with critical cash requirements based on unusual demand and cash availability patterns.',
      'Produced a forecast that supports branch-level cash planning.',
    ],
  },
  learnings: [
    'Clean, well-understood data mattered as much as the choice of model.',
    'Explaining which branches need attention is as useful as the forecast itself.',
  ],
};
