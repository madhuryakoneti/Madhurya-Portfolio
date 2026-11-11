import { ErrorRecoveryIllustration } from '@/components/projects/illustrations/ErrorRecoveryIllustration';
import type { CaseStudy } from './types';

export const intelligentErrorRecovery: CaseStudy = {
  slug: 'intelligent-error-recovery',
  title: 'Intelligent Error Recovery',
  subtitle: 'Helping People Get Unstuck When Something Goes Wrong',
  status: 'In Progress',
  statusNote: 'Research and interface design',
  category: 'Human-Computer Interaction · Error Recovery',
  description:
    'A design concept that turns raw error messages into plain explanations and clear next steps.',
  tags: ['Human-Computer Interaction', 'Interface Design', 'Error Recovery', 'UX Research'],
  accent: 'lavender',
  Illustration: ErrorRecoveryIllustration,
  overview: [
    'Most error messages say what went wrong but not what to do next, which leaves people stuck or guessing.',
    'This project explores an interface that explains each error in plain language and offers specific actions for recovering from it.',
  ],
  approach: {
    intro: 'Each error is paired with a short explanation and a small set of actions the user can take.',
    steps: ['Error occurs', 'Plain-language message', 'Explanation of the cause', 'Suggested recovery actions', 'User chooses a path'],
    caption: 'Interface concept. Evaluation with users is planned and not yet complete.',
  },
  contributions: [
    'Researched common error-recovery patterns in interactive software.',
    'Designed the interface concept: the message, its explanation, and the recovery actions.',
  ],
  challenges: [
    {
      title: 'Explaining without overwhelming',
      detail: 'Explanations need to be short enough to read at the moment something fails.',
    },
    {
      title: 'Suggesting the right action',
      detail: 'Recovery actions must match the actual cause, or they waste the user\'s time.',
    },
  ],
  outcomes: {
    heading: 'Planned evaluation',
    intro: 'The concept has not yet been tested with users. The planned evaluation will look at:',
    items: [
      'Whether people recover from errors faster when explanations and actions are offered.',
      'Whether the explanations are understood without extra help.',
    ],
  },
  learnings: [
    'Error messages are part of the interaction design, not only engineering output.',
    'For most people, clear next steps matter more than detailed diagnostics.',
  ],
};
