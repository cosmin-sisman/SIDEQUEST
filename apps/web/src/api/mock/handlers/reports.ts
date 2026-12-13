// The detailed reports (reports slice): the domain checks which of them the role was given.
import { ExportReportRequest, ReportFilter, type ReportName } from '@sidequest/contracts'
import { actorOf, mockApp } from '../host'
import { parseBody } from '../parse'
import { defineHandlers } from '../registry'

const filterOf = (query: URLSearchParams) => parseBody(ReportFilter, Object.fromEntries(query))

export const handlers = defineHandlers({
  'GET /api/reports/fans': (c) => mockApp().reports.fans(actorOf(c), filterOf(c.query)),
  'GET /api/reports/behaviour': (c) => mockApp().reports.behaviour(actorOf(c), filterOf(c.query)),
  'GET /api/reports/festival': (c) => mockApp().reports.festival(actorOf(c), filterOf(c.query)),
  'GET /api/reports/people': (c) => mockApp().reports.people(actorOf(c), filterOf(c.query)),
  'POST /api/reports/people/:fanId/open': (c) => mockApp().reports.openFan(actorOf(c), { fanId: c.params.fanId! }),
  'POST /api/reports/:report/export': (c) => mockApp().reports.exportReport(actorOf(c), { ...parseBody(ExportReportRequest, c.body), report: c.params.report as ReportName }),
})
