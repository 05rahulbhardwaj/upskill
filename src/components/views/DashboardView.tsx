import React, { useState } from 'react'
import { Target, Clock, CheckCircle2, Flame, Plus, Trash2, Circle } from 'lucide-react'
import { ProgressBar } from '../common/Badges'
import { getCourseCompletion, useProgress } from '../../hooks/useProgress'
import type { Course, Track, WeeklyGoal } from '../../lib/types'

interface DashboardViewProps {
  courses: Course[]
  tracks: Track[]
  weeklyGoals: WeeklyGoal[]
  onSelectCourse: (c: Course) => void
  onAddGoal: (text: string) => Promise<void>
  onToggleGoal: (id: string, completed: boolean) => Promise<void>
  onDeleteGoal: (id: string) => Promise<void>
}

export function DashboardView({
  courses,
  tracks,
  weeklyGoals,
  onSelectCourse,
  onAddGoal,
  onToggleGoal,
  onDeleteGoal,
}: DashboardViewProps) {
  const stats = useProgress(courses)
  const [goalInput, setGoalInput] = useState('')

  const handleAddGoal = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!goalInput.trim()) return
    await onAddGoal(goalInput.trim())
    setGoalInput('')
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border bg-notion-bg dark:bg-notion-sidebar-dark">
          <div className="flex items-center justify-between text-xs text-notion-text-secondary mb-2">
            <span>Overall Completion</span>
            <Target className="w-4 h-4 text-notion-blue" />
          </div>
          <div className="text-2xl font-bold mb-2">{stats.overallCompletion}%</div>
          <ProgressBar value={stats.overallCompletion} />
        </div>

        <div className="p-4 rounded-xl border bg-notion-bg dark:bg-notion-sidebar-dark">
          <div className="flex items-center justify-between text-xs text-notion-text-secondary mb-2">
            <span>Courses Completed</span>
            <CheckCircle2 className="w-4 h-4 text-notion-green" />
          </div>
          <div className="text-2xl font-bold">
            {stats.completedCourses} <span className="text-sm font-normal text-notion-text-secondary">/ {stats.totalCourses}</span>
          </div>
          <p className="text-xs text-notion-text-secondary mt-1">
            {stats.inProgressCourses} currently active
          </p>
        </div>

        <div className="p-4 rounded-xl border bg-notion-bg dark:bg-notion-sidebar-dark">
          <div className="flex items-center justify-between text-xs text-notion-text-secondary mb-2">
            <span>Hours Logged</span>
            <Clock className="w-4 h-4 text-notion-purple" />
          </div>
          <div className="text-2xl font-bold">
            {stats.totalLoggedHours}h <span className="text-sm font-normal text-notion-text-secondary">/ {stats.totalEstimatedHours}h</span>
          </div>
          <p className="text-xs text-notion-text-secondary mt-1">Target: ~20 hrs/week</p>
        </div>

        <div className="p-4 rounded-xl border bg-notion-bg dark:bg-notion-sidebar-dark">
          <div className="flex items-center justify-between text-xs text-notion-text-secondary mb-2">
            <span>Active Tracks</span>
            <Flame className="w-4 h-4 text-notion-orange" />
          </div>
          <div className="text-2xl font-bold">{tracks.length}</div>
          <p className="text-xs text-notion-text-secondary mt-1">AI, MLOps, Architecture & EU</p>
        </div>
      </div>

      {/* Track Progress + Weekly Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Track Breakdown */}
        <div className="p-5 rounded-xl border bg-notion-bg dark:bg-notion-sidebar-dark space-y-4">
          <h3 className="text-base font-semibold">Track Progress</h3>
          <div className="space-y-3">
            {tracks.map((t) => {
              const trackCourses = courses.filter((c) => c.track_id === t.id)
              const pct =
                trackCourses.length === 0
                  ? 0
                  : Math.round(
                      trackCourses.reduce((s, c) => s + getCourseCompletion(c), 0) /
                        trackCourses.length,
                    )
              return (
                <div key={t.id} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span>
                      {t.emoji} {t.name}
                    </span>
                    <span className="text-xs text-notion-text-secondary">
                      {pct}% ({trackCourses.length} courses)
                    </span>
                  </div>
                  <ProgressBar value={pct} />
                </div>
              )
            })}
          </div>
        </div>

        {/* Weekly Focus Goals */}
        <div className="p-5 rounded-xl border bg-notion-bg dark:bg-notion-sidebar-dark space-y-4">
          <h3 className="text-base font-semibold">Weekly Focus Goals</h3>
          <form onSubmit={handleAddGoal} className="flex gap-2">
            <input
              type="text"
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              placeholder="Add a focus goal for this week..."
              className="notion-input py-1.5 text-xs"
            />
            <button type="submit" className="notion-btn-primary text-xs flex items-center gap-1 shrink-0">
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </form>

          <div className="space-y-1.5 max-h-60 overflow-y-auto">
            {weeklyGoals.length === 0 ? (
              <p className="text-xs text-notion-text-secondary py-4 text-center">
                No weekly goals yet. Add one above!
              </p>
            ) : (
              weeklyGoals.map((g) => (
                <div
                  key={g.id}
                  className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/5 group"
                >
                  <button
                    onClick={() => onToggleGoal(g.id, !g.completed)}
                    className="flex items-center gap-2 text-sm text-left flex-1"
                  >
                    {g.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-notion-green shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-notion-text-secondary shrink-0" />
                    )}
                    <span className={g.completed ? 'line-through text-notion-text-secondary' : ''}>
                      {g.goal_text}
                    </span>
                  </button>
                  <button
                    onClick={() => onDeleteGoal(g.id)}
                    className="opacity-0 group-hover:opacity-100 text-notion-text-secondary hover:text-red-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Active Courses Quick List */}
      <div className="p-5 rounded-xl border bg-notion-bg dark:bg-notion-sidebar-dark">
        <h3 className="text-base font-semibold mb-3">Currently Active</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {courses
            .filter((c) => c.status === 'in_progress' || c.status === 'hands_on')
            .map((c) => (
              <div
                key={c.id}
                onClick={() => onSelectCourse(c)}
                className="p-3 rounded-lg border hover:bg-notion-sidebar dark:hover:bg-white/5 cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{c.title}</div>
                  <div className="text-xs text-notion-text-secondary truncate">{c.deliverable}</div>
                </div>
                <span className="text-xs font-semibold text-notion-blue shrink-0">
                  {getCourseCompletion(c)}%
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
