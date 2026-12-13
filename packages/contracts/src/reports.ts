import { z } from 'zod';
import { Genre, Id, IsoDateTime } from './content';
import { JourneyPhase, MoodWord } from './journey';

// The detailed reports (admin). A report is a list of blocks; each block carries its own definition,
// so a number never travels without what it means. The same block is drawn, read as a table and downloaded.

/** The four reports, each opened by its own permission: `report_<name>.view`, and `.export` to download. */
export const ReportName = z.enum(['fans', 'behaviour', 'festival', 'people']);
export type ReportName = z.infer<typeof ReportName>;
/** Who is counted, and in which part of the road. */
export const ReportFilter = z.object({
  who: z.enum(['all', 'real', 'simulated']).default('all'),
  part: z.enum(['all', ...JourneyPhase.options]).default('all'),
});
export type ReportFilter = z.infer<typeof ReportFilter>;

const Unit = z.enum(['n', '%', 'min', 'pts']);
const head = { id: z.string(), title: z.string(), help: z.string() };
/** Groups under 10 people are left out, never shown; `hidden` says how many. */
const hidden = z.number().int().nonnegative();
const Cell = z.union([z.string(), z.number(), z.null()]);
export const ReportBlock = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('stats'), ...head, items: z.array(z.object({ label: z.string(), value: z.number().nullable(), unit: Unit, note: z.string().nullable() })) }),
  /** `share`: the value as a percent of everyone counted, or `null` when that means nothing here. */
  z.object({ kind: z.literal('bars'), ...head, rows: z.array(z.object({ label: z.string(), value: z.number(), share: z.number().nullable() })), hidden }),
  /** Ordered along time or size. */
  z.object({ kind: z.literal('columns'), ...head, items: z.array(z.object({ label: z.string(), value: z.number() })), hidden }),
  z.object({ kind: z.literal('grid'), ...head, columns: z.array(z.string()), rows: z.array(z.object({ label: z.string(), values: z.array(z.number()) })), unit: Unit, hidden }),
  z.object({ kind: z.literal('table'), ...head, columns: z.array(z.string()), rows: z.array(z.array(Cell)) }),
]);
export type ReportBlock = z.infer<typeof ReportBlock>;
/** GET /api/reports/{fans|behaviour|festival} */
export const Report = z.object({
  at: IsoDateTime,
  fans: z.object({ counted: z.number().int(), simulated: z.number().int() }),
  blocks: z.array(ReportBlock),
});
export type Report = z.infer<typeof Report>;

/** Any block as plain rows, the header first: the table view and the download read the same. */
export function reportRows(block: ReportBlock): z.infer<typeof Cell>[][] {
  switch (block.kind) {
    case 'stats':
      return [['Measure', 'Value', 'Unit', 'Note'], ...block.items.map((i) => [i.label, i.value, i.unit === 'n' ? '' : i.unit, i.note])];
    case 'bars':
      return block.rows.some((r) => r.share !== null) ? [['', 'Count', '% of fans'], ...block.rows.map((r) => [r.label, r.value, r.share])] : [['', 'Count'], ...block.rows.map((r) => [r.label, r.value])];
    case 'columns':
      return [['', 'Count'], ...block.items.map((i) => [i.label, i.value])];
    case 'grid':
      return [['', ...block.columns], ...block.rows.map((r) => [r.label, ...r.values])];
    case 'table':
      return [block.columns, ...block.rows];
  }
}

// ─── One fan at a time ──────────────────────────────────────────────────────

export const FanRow = z.object({
  id: Id,
  nickname: z.string(),
  simulated: z.boolean(),
  /** An email or a social account, or only a nickname. The address is never shown. */
  account: z.boolean(),
  points: z.number().int(),
  quests: z.number().int(),
  /** What the fan did, without what merely reached them. */
  actions: z.number().int(),
  lastAt: IsoDateTime.nullable(),
  parts: z.array(JourneyPhase),
  segments: z.array(z.string()),
});
export type FanRow = z.infer<typeof FanRow>;
/** GET /api/reports/people */
export const FanRows = z.array(FanRow);
/** POST /api/reports/people/{fanId}/open: a command, because opening one person's file leaves a line in the audit log. */
export const FanFile = z.object({
  fan: FanRow,
  adult: z.boolean(),
  genres: z.array(Genre),
  foundGenres: z.array(Genre),
  planned: z.array(z.string()),
  zones: z.array(z.string()),
  crew: z.string().nullable(),
  met: z.string().nullable(),
  mood: z.array(MoodWord),
  next: z.string().nullable(),
  /** Newest first. */
  timeline: z.array(z.object({ at: IsoDateTime, part: JourneyPhase, text: z.string(), points: z.number().int().nullable() })),
});
export type FanFile = z.infer<typeof FanFile>;

/** POST /api/reports/{report}/export. `block`: one block of the report; the fan list has only itself. */
export const ExportReportRequest = ReportFilter.extend({ block: z.string().min(1) });
export type ExportReportRequest = z.infer<typeof ExportReportRequest>;
export const ExportReportResponse = z.object({ fileName: z.string(), csv: z.string() });
export type ExportReportResponse = z.infer<typeof ExportReportResponse>;
