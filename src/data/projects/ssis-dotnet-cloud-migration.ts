import { MigrationIllustration } from '@/components/projects/illustrations/MigrationIllustration';
import type { CaseStudy } from './types';

export const ssisDotnetCloudMigration: CaseStudy = {
  slug: 'ssis-dotnet-cloud-migration',
  title: 'SSIS to .NET & Google Cloud',
  subtitle: 'Enterprise Data Migration',
  status: 'Completed',
  statusNote: 'Professional project',
  category: 'Data Engineering · Cloud Migration',
  description:
    'Migrating legacy SSIS data packages into C#/.NET 8 console applications that run as Google Cloud Run Jobs.',
  tags: ['C#', '.NET 8', 'Google BigQuery', 'Cloud Run Jobs', 'SSIS', 'Dataverse'],
  accent: 'sage',
  Illustration: MigrationIllustration,
  overview: [
    'Enterprise data integration was built on legacy SSIS packages. Moving that work onto cloud infrastructure meant rebuilding it in code.',
    'The target was a modern .NET codebase that reads from Google BigQuery as its primary data source and runs as scheduled cloud jobs.',
  ],
  approach: {
    intro: 'Each legacy package was rebuilt as a console application that reads from BigQuery and is deployed as a Cloud Run Job.',
    steps: ['BigQuery source', 'C#/.NET 8 console app', 'SQL partitioning and parallel batches', 'Cloud Run Job'],
    caption: 'Migration architecture: BigQuery to C#/.NET 8 console applications to Cloud Run Jobs.',
  },
  contributions: [
    'Migrated legacy SSIS packages into C#/.NET 8 console applications.',
    'Developed and deployed Cloud Run Jobs for enterprise data integration and automated processing.',
    'Added batch processing, parallel execution, and SQL-based partitioning to improve throughput.',
  ],
  challenges: [
    {
      title: 'Keeping results consistent through the migration',
      detail: 'Each package had to produce the same business results after it moved off SSIS.',
    },
    {
      title: 'Throughput on large loads',
      detail: 'Batching, parallel execution, and partitioning were introduced so processing stayed practical as data volume grew.',
    },
  ],
  outcomes: {
    heading: 'Outcomes',
    items: [
      'Legacy SSIS packages moved onto a modern .NET 8 codebase.',
      'Data integration now runs as automated cloud jobs on Google Cloud.',
    ],
  },
  learnings: [
    'A migration is mostly about preserving behavior. The new code has to match the old results before anything else matters.',
    'Partitioning data in the query is often the simplest route to better throughput.',
  ],
};
