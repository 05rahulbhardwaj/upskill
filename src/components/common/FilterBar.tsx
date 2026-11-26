import React from 'react'
import { Search, Plus } from 'lucide-react'
import type { CourseStatus, Priority, Track } from '../../lib/types'

interface FilterBarProps {
  search: string
  onSearchChange: (val: string) => void
  trackFilter: string
  onTrackFilterChange: (val: string) => void
  priorityFilter: Priority | 'all'
  onPriorityFilterChange: (val: Priority | 'all') => void
  statusFilter: CourseStatus | 'all'
  onStatusFilterChange: (val: CourseStatus | 'all') => void
  tracks: Track[]
  onAddCourse: () => void
}

export function FilterBar({
  search,
  onSearchChange,
  trackFilter,
  onTrackFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  statusFilter,
  onStatusFilterChange,
  tracks,
  onAddCourse,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 py-3 px-6 border-b bg-notion-bg dark:bg-notion-bg-dark">
      <div className="relative flex-1 min-w-[200px] max-w-xs">
        <Search className="w-4 h-4 text-notion-text-secondary absolute left-2.5 top-2" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search courses or deliverables..."
          className="notion-input pl-8 py-1.5 text-xs"
        />
      </div>

      <select
        value={trackFilter}
        onChange={(e) => onTrackFilterChange(e.target.value)}
        className="notion-input w-auto py-1.5 text-xs"
      >
        <option value="all">All Tracks</option>
        {tracks.map((t) => (
          <option key={t.id} value={t.id}>
            {t.emoji} {t.name}
          </option>
        ))}
      </select>

      <select
        value={priorityFilter}
        onChange={(e) => onPriorityFilterChange(e.target.value as Priority | 'all')}
        className="notion-input w-auto py-1.5 text-xs"
      >
        <option value="all">All Priorities</option>
        <option value="high">High Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="low">Low Priority</option>
      </select>

      <select
        value={statusFilter}
        onChange={(e) => onStatusFilterChange(e.target.value as CourseStatus | 'all')}
        className="notion-input w-auto py-1.5 text-xs"
      >
        <option value="all">All Statuses</option>
        <option value="backlog">Backlog</option>
        <option value="in_progress">In Progress</option>
        <option value="hands_on">Hands-On Project</option>
        <option value="completed">Completed</option>
      </select>

      <button
        onClick={onAddCourse}
        className="ml-auto notion-btn-primary flex items-center gap-1.5 text-xs py-1.5"
      >
        <Plus className="w-3.5 h-3.5" />
        New Course
      </button>
    </div>
  )
}
