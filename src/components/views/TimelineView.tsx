import React from 'react'
import { Clock, CheckCircle2 } from 'lucide-react'
import { PHASE_CONFIG, type Course } from '../../lib/types'
import { PriorityBadge, ProgressBar, StatusBadge } from '../common/Badges'
import { getCourseCompletion } from '../../hooks/useProgress'

interface TimelineViewProps {
  courses: Course[]
  onSelectCourse: (c: Course) => void
}

export function TimelineView({ courses, onSelectCourse }: TimelineViewProps) {
  const phases: (1 | 2 | 3)[] = [1, 2, 3]

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      {phases.map((phase) => {
        const cfg = PHASE_CONFIG[phase]
        const phaseCourses = courses.filter((c) => (c.phase || 1) === phase)
        const totalHours = phaseCourses.reduce((s, c) => s + Number(c.estimated_hours || 0), 0)
        const avgCompletion =
          phaseCourses.length === 0
            ? 0
            : Math.round(
                phaseCourses.reduce((s, c) => s + getCourseCompletion(c), 0) / phaseCourses.length,
              )

        return (
          <div key={phase} className="border rounded-xl bg-notion-bg dark:bg-notion-sidebar-dark p-5">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <span className="inline-block px-2 py-0.5 rounded bg-notion-blue/10 text-notion-blue text-xs font-semibold mb-1">
                  {cfg.weeks}
                </span>
                <h3 className="text-lg font-semibold">{cfg.title}</h3>
                <p className="text-xs text-notion-text-secondary">{cfg.subtitle}</p>
              </div>
              <div className="text-right min-w-[140px]">
                <div className="text-xs text-notion-text-secondary mb-1">
                  {avgCompletion}% complete • {totalHours}h est.
                </div>
                <ProgressBar value={avgCompletion} />
              </div>
            </div>

            <div className="space-y-2.5">
              {phaseCourses.length === 0 ? (
                <p className="text-sm text-notion-text-secondary py-4 text-center">
                  No courses assigned to this phase.
                </p>
              ) : (
                phaseCourses.map((course) => {
                  const pct = getCourseCompletion(course)
                  return (
                    <div
                      key={course.id}
                      onClick={() => onSelectCourse(course)}
                      className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border hover:bg-notion-sidebar dark:hover:bg-white/5 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            course.status === 'completed'
                              ? 'text-notion-green'
                              : 'text-notion-text-secondary/40'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">{course.title}</div>
                          <div className="text-xs text-notion-text-secondary truncate">
                            {course.track?.emoji} {course.track?.name} • {course.deliverable}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <StatusBadge status={course.status} />
                        <PriorityBadge priority={course.priority} />
                        <span className="text-xs text-notion-text-secondary flex items-center gap-1 ml-1">
                          <Clock className="w-3 h-3" /> {course.estimated_hours}h
                        </span>
                        <span className="text-xs font-medium w-9 text-right">{pct}%</span>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
