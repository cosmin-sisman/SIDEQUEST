// One block of a report, drawn by its kind. Every chart can be read as a table, and a value is never
// only in a tooltip.
import { reportRows, type ReportBlock } from '@sidequest/contracts'
import { useState, type CSSProperties } from 'react'
import { reportsCopy as copy } from '@/copy/reports'
import { Panel, WriteError } from './StaffFrame'
import './reports.css'

const number = new Intl.NumberFormat('en-GB')
const UNIT = { n: '', '%': '%', min: ' min', pts: ' pts' } as const
const isEmpty = (block: ReportBlock) =>
  block.kind === 'columns' ? block.items.every((i) => i.value === 0) : block.kind === 'grid' ? block.rows.every((r) => r.values.every((v) => v === 0)) : block.kind !== 'stats' && block.rows.length === 0

export function Block({ block, onDownload, downloading, error }: { block: ReportBlock; onDownload?: () => void; downloading: boolean; error: Error | null }) {
  const [table, setTable] = useState(false)
  const hasChart = block.kind !== 'stats' && block.kind !== 'table'
  return (
    <Panel
      eyebrow={block.title}
      aside={
        <div className="report__tools">
          {hasChart && !isEmpty(block) && (
            <button type="button" className="report__tool" onClick={() => setTable(!table)}>
              {table ? copy.asChart : copy.asTable}
            </button>
          )}
          {onDownload && (
            <button type="button" className="report__tool" disabled={downloading} onClick={onDownload} aria-label={`${copy.download}: ${block.title}`}>
              {copy.download}
            </button>
          )}
        </div>
      }
    >
      {isEmpty(block) ? <p className="Body-M console__muted">{copy.empty}</p> : table || block.kind === 'table' ? <Rows block={block} /> : <Chart block={block} />}
      {'hidden' in block && block.hidden > 0 && <p className="Body-S console__muted">{copy.hidden(block.hidden)}</p>}
      <WriteError error={error} />
      <details className="report__help">
        <summary className="Body-S console__muted">{copy.help}</summary>
        <p className="Body-S">{block.help}</p>
      </details>
    </Panel>
  )
}

function Rows({ block }: { block: ReportBlock }) {
  const [head, ...rows] = reportRows(block)
  return (
    <div className="matrix__scroll">
      <table className="report__table">
        <thead>
          <tr className="Body-S console__muted">
            {head!.map((c, i) => (
              <th key={i} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((c, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="Body-M">
                    {c}
                  </th>
                ) : (
                  <td key={j} className="Body-M">
                    {typeof c === 'number' ? number.format(c) : (c ?? '–')}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Chart({ block }: { block: ReportBlock }) {
  switch (block.kind) {
    case 'stats':
      return (
        <dl className="report__stats">
          {block.items.map((i) => (
            <div key={i.label}>
              <dt className="Body-S console__muted">{i.label}</dt>
              <dd className="report__value">{i.value === null ? '–' : `${number.format(i.value)}${UNIT[i.unit]}`}</dd>
              {i.note && <dd className="Body-S console__muted">{i.note}</dd>}
            </div>
          ))}
        </dl>
      )
    case 'bars': {
      const top = Math.max(1, ...block.rows.map((r) => r.value))
      return (
        <ul className="report__bars">
          {block.rows.map((r) => (
            <li key={r.label} tabIndex={0} data-tip={r.share === null ? undefined : `${number.format(r.value)} ${copy.fans}, ${r.share}%`}>
              <span className="Body-M">{r.label}</span>
              <span className="report__track">
                <span className="report__bar" style={{ width: `${(r.value / top) * 100}%` }} />
              </span>
              <span className="Body-Strong report__n">{number.format(r.value)}</span>
            </li>
          ))}
        </ul>
      )
    }
    case 'columns': {
      const top = Math.max(1, ...block.items.map((i) => i.value))
      return (
        <div className="matrix__scroll">
          <ol className="report__columns" style={{ '--n': block.items.length } as CSSProperties}>
            {block.items.map((i) => (
              <li key={i.label} tabIndex={0} data-tip={`${i.label}: ${number.format(i.value)}`}>
                <span className="Body-S report__cap">{i.value === top ? number.format(i.value) : ''}</span>
                <span className="report__column" style={{ height: `${(i.value / top) * 100}%` }} />
                <span className="Caption console__muted report__x">{i.label}</span>
              </li>
            ))}
          </ol>
        </div>
      )
    }
    case 'grid': {
      const top = Math.max(1, ...block.rows.flatMap((r) => r.values))
      return (
        <div className="matrix__scroll">
          <table className="report__grid">
            <thead>
              <tr className="Body-S console__muted">
                <td />
                {block.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="Body-M">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className="Body-S" data-strong={v / top > 0.55} style={{ '--heat': `${Math.round((v / top) * 100)}%` } as CSSProperties} title={`${r.label}, ${block.columns[i]}: ${v}${UNIT[block.unit]}`}>
                      {v === 0 ? '' : `${v}${UNIT[block.unit]}`}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
    case 'table':
      return <Rows block={block} />
  }
}
