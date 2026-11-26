import React from 'react'
import { Clock, ExternalLink, CheckSquare } from 'lucide-react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { PriorityBadge, ProgressBar } from '../common/Badges'
import { getCourseCompletion } from '../../hooks/useProgress'
import type { Course } from '../../lib/types'

interface CourseCardProps {
  course: Course
  onClick: () => void
}

export function CourseCard({ course, onClick }: CourseCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: course.id,
    data: { course },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const completion = getCourseCompletion(course)
  const modules = course.modules || []
  const doneModules = modules.filter((m) => m.completed).length

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className="notion-card space-y-2.5 select-none"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] text-notion-text-secondary truncate">
          {course.track ? `${course.track.emoji} ${course.track.name}` : 'General'}
        </span>
        <PriorityBadge priority={course.priority} />
      </div>

      <h4 className="text-sm font-medium leading-snug">{course.title}</h4>

      {course.deliverable && (
        <p className="text-xs text-notion-text-secondary line-clamp-2">{course.deliverable}</p>
      )}

      <div className="space-y-1">
        <div className="flex items-center justify-between text-[11px] text-notion-text-secondary">
          <span className="flex items-center gap-1">
            <CheckSquare className="w-3 h-3" />
            {doneModules}/{modules.length} modules
          </span>
          <span>{completion}%</span>
        </div>
        <ProgressBar value={completion} />
      </div>

      <div className="flex items-center justify-between pt-1 text-[11px] text-notion-text-secondary">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {course.logged_hours}/{course.estimated_hours}h
        </span>
        {course.github_repo && (
          <a
            href={course.github_repo}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 text-notion-blue hover:underline"
          >
            Repo <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  )
}
