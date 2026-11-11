import { CertSkipIllustration } from '@/components/projects/illustrations/CertSkipIllustration';
import type { CaseStudy } from './types';

export const certskip: CaseStudy = {
  slug: 'certskip',
  title: 'CertSkip',
  subtitle: 'An Adaptive Index for Data That Is Known to Be Absent',
  status: 'In Progress',
  statusNote: 'Idea stage',
  category: 'Database Research · Adaptive Indexing',
  description:
    'An idea for an adaptive index that records value combinations proven absent from a data block, so queries can skip blocks that cannot match.',
  tags: ['Database Research', 'Indexing', 'Query Optimization', 'Data Structures'],
  accent: 'lavender',
  Illustration: CertSkipIllustration,
  overview: [
    'Query engines often read data blocks only to discover that no row satisfies the filter. Each of those reads is wasted I/O.',
    'Simple minimum and maximum ranges miss a key case: a specific combination of values that never appears together in a block.',
    'CertSkip proposes absence certificates, compact records that prove such combinations are missing, so the query planner can skip a block without reading it.',
  ],
  approach: {
    intro: 'Certificates are checked before any block is read. A block is skipped only when its absence is proven.',
    steps: ['Query arrives', 'Check absence certificates', 'Certified absent: skip block', 'Not certified: read and filter', 'Return matching rows'],
    caption: 'Proposed query path. The design is conceptual and has not been implemented.',
  },
  contributions: [
    'Defined the absence-certificate concept for skipping blocks during query execution.',
    'Made correctness the core constraint: no block is skipped without proof of absence.',
    'Identified the open questions around certificate maintenance, storage cost, and selection.',
  ],
  challenges: [
    {
      title: 'Keeping certificates correct under writes',
      detail: 'Inserts, updates, and deletes can invalidate an absence claim. Eager maintenance adds write latency, while lazy maintenance risks acting on stale claims.',
    },
    {
      title: 'Limiting certificate storage',
      detail: 'Tracking every value combination is too costly, so a bounded set would need to be chosen for each block.',
    },
    {
      title: 'Choosing what to certify',
      detail: 'The benefit depends on the workload. Unpredictable queries may gain little from certificates.',
    },
  ],
  outcomes: {
    heading: 'Expected evaluation',
    intro:
      'No prototype or benchmark exists yet, so no performance result is claimed. The planned evaluation will measure:',
    items: [
      'Certificate storage overhead compared with the reads it avoids.',
      'Performance against full scans and standard indexes on skewed data.',
      'Maintenance cost under frequent updates.',
    ],
  },
  learnings: [
    'Framing skipping around proof of absence makes correctness the central design constraint.',
    'The trade-off between metadata cost and avoided reads has to be measured, not assumed.',
  ],
};
