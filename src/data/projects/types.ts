import type { ComponentType } from 'react';

export type ProjectStatus = 'Completed' | 'In Progress';

export type IllustrationComponent = ComponentType<{ className?: string }>;

export interface ProjectChallenge {
  title: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  statusNote: string;
  category: string;
  description: string;
  tags: string[];
  accent: 'lavender' | 'sage';
  Illustration: IllustrationComponent;
  overview: string[];
  highlights?: string[];
  approach: {
    intro: string;
    steps: string[];
    caption: string;
  };
  contributions: string[];
  challenges: ProjectChallenge[];
  outcomes: {
    heading: string;
    intro?: string;
    items: string[];
  };
  learnings: string[];
  relatedPublication?: boolean;
}
