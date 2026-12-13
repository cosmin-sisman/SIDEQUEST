import { ExportReportRequest, ReportFilter } from '@sidequest/contracts';
import { get, post } from './route';

const ORGANIZER = ['organizer'] as const;

/** The detailed reports. The domain checks which of them the caller's role was given. */
export const reportRoutes = [
  get('/api/reports/fans', ORGANIZER, 'reports', 'fans', { query: ReportFilter }),
  get('/api/reports/behaviour', ORGANIZER, 'reports', 'behaviour', { query: ReportFilter }),
  get('/api/reports/festival', ORGANIZER, 'reports', 'festival', { query: ReportFilter }),
  get('/api/reports/people', ORGANIZER, 'reports', 'people', { query: ReportFilter }),
  post('/api/reports/people/:fanId/open', ORGANIZER, 'reports', 'openFan'),
  post('/api/reports/:report/export', ORGANIZER, 'reports', 'exportReport', { body: ExportReportRequest }),
];
