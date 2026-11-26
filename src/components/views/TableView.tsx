import React, { useState } from 'react'
import { ArrowUpDown, ExternalLink } from 'lucide-react'
import { PriorityBadge, ProgressBar, StatusBadge } from '../common/Badges'
import { getCourseCompletion } from '../../hooks/useProgress'
import type { Course } from '../../lib/types'

interface TableViewProps {
  courses: Course[]
  onSelectCourse: (c: Course) => void
}

type SortKey = 'title' | 'status' | 'priority' | 'estimated_hours' | 'completion'

export function TableView({ courses, onSelectCourse }: TableViewProps) {
  const [sortKey, setSortKey] = useState<SortKey>('title')
  const [asc, setAsc] = useState(true)

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setAsc(!asc)
    else {
      setSortKey(key)
      setAsc(true)
    }
  }

  const sorted = [...courses].sort((a, b) => {
    let cmp = 0
    if (sortKey === 'completion') {
      cmp = getCourseCompletion(a) - getCourseCompletion(b)
    } else if (sortKey === 'estimated_hours') {
      cmp = Number(a.estimated_hours) - Number(b.estimated_hours)
    } else {
      cmp = String(a[sortKey] || '').localeCompare(String(b[sortKey] || ''))
    }
    return asc ? cmp : -cmp
  })

  return (
    <div className="p-6 overflow-x-auto">
      <div className="border rounded-xl overflow-hidden bg-notion-bg dark:bg-notion-sidebar-dark">
        <table className="w-full text-sm text-left">
          <thead className="bg-notion-sidebar dark:bg-white/5 border-b text-xs text-notion-text-secondary">
            <tr>
              <th className="py-3 px-4 font-medium">
                <button onClick={() => toggleSort('title')} className="flex items-center gap-1">
                  Course <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 font-medium">Track</th>
              <th className="py-3 px-4 font-medium">
                <button onClick={() => toggleSort('status')} className="flex items-center gap-1">
                  Status <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 font-medium">
                <button onClick={() => toggleSort('priority')} className="flex items-center gap-1">
                  Priority <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 font-medium">
                <button onClick={() => toggleSort('estimated_hours')} className="flex items-center gap-1">
                  Hours <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 font-medium">
                <button onClick={() => toggleSort('completion')} className="flex items-center gap-1">
                  Progress <ArrowUpDown className="w-3 h-3" />
                </button>
              </th>
              <th className="py-3 px-4 font-medium">Repo</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {sorted.map((c) => {
              const pct = getCourseCompletion(c)
              return (
                <tr
                  key={c.id}
                  onClick={() => onSelectCourse(c)}
                  className="hover:bg-notion-sidebar/60 dark:hover:bg-white/5 cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 font-medium">
                    <div>{c.title}</div>
                    {c.provider && (
                      <div className="text-xs text-notion-text-secondary">{c.provider}</div>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs text-notion-text-secondary">
                    {c.track ? `${c.track.emoji} ${c.track.name}` : '—'}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="py-3 px-4">
                    <PriorityBadge priority={c.priority} />
                  </td>
                  <td className="py-3 px-4 text-xs text-notion-text-secondary">
                    {c.logged_hours}/{c.estimated_hours}h
                  </td>
                  <td className="py-3 px-4 w-36">
                    <div className="flex items-center gap-2">
                      <ProgressBar value={pct} />
                      <span className="text-xs w-8 text-right">{pct}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    {c.github_repo ? (
                      <a
                        href={c.github_repo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-notion-blue hover:underline inline-flex items-center gap-1 text-xs"
                      >
                        Link <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-xs text-notion-text-secondary">—</span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
