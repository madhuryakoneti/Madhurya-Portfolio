import type { CaseStudy } from './types';
import { ontransMoveWithEase } from './ontrans-move-with-ease';
import { certskip } from './certskip';
import { ssisDotnetCloudMigration } from './ssis-dotnet-cloud-migration';
import { sbiCashForecasting } from './sbi-cash-forecasting';
import { intelligentErrorRecovery } from './intelligent-error-recovery';

export const PROJECTS: CaseStudy[] = [
  ontransMoveWithEase,
  certskip,
  ssisDotnetCloudMigration,
  sbiCashForecasting,
  intelligentErrorRecovery,
];

export function getProjectBySlug(slug: string): CaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
