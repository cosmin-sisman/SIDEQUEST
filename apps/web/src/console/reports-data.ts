// The detailed reports: reads that follow the filter, and the two writes that leave a line in the audit log.
import { ExportReportResponse, FanFile, FanRows, Report, type ReportFilter, type ReportName } from '@sidequest/contracts'
import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query'
import { api } from '@/api/client'

const as = 'organizer' as const
const query = (filter: ReportFilter) => new URLSearchParams(filter).toString()
/** Live enough to follow a demo; the previous numbers stay on screen while the next ones load. */
const LIVE = { refetchInterval: 5_000, placeholderData: keepPreviousData, retry: false } as const

export const useReport = (name: Exclude<ReportName, 'people'>, filter: ReportFilter) =>
  useQuery({ queryKey: ['reports', name, filter], queryFn: () => api.get(`/api/reports/${name}?${query(filter)}`, Report, { as }), ...LIVE })

export const useFanRows = (filter: ReportFilter) => useQuery({ queryKey: ['reports', 'people', filter], queryFn: () => api.get(`/api/reports/people?${query(filter)}`, FanRows, { as }), ...LIVE })

/** A write, not a read: the server notes who looked at whom. */
export const useOpenFan = () => useMutation({ mutationFn: (fanId: string) => api.post(`/api/reports/people/${encodeURIComponent(fanId)}/open`, {}, FanFile, { as }) })

export const useExport = (report: ReportName, filter: ReportFilter) =>
  useMutation({
    mutationFn: (block: string) => api.post(`/api/reports/${report}/export`, { ...filter, block }, ExportReportResponse, { as }),
    onSuccess: ({ fileName, csv }) => {
      // The mark at the start tells a spreadsheet the text is UTF-8.
      const url = URL.createObjectURL(new Blob(['﻿', csv], { type: 'text/csv;charset=utf-8' }))
      const link = document.createElement('a')
      link.href = url
      link.download = fileName
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 10_000)
    },
  })
