import React, { useState } from 'react'
import { X, Plus, Trash2, ExternalLink, CheckCircle2, Circle } from 'lucide-react'
import { ProgressBar, PriorityBadge, StatusBadge } from '../common/Badges'
import { getCourseCompletion } from '../../hooks/useProgress'
import type { Course, CourseStatus, NoteBlock, Priority, Track } from '../../lib/types'

interface CourseDrawerProps {
  course: Course | null
  tracks: Track[]
  onClose: () => void
  onUpdate: (courseId: string, updates: Partial<Course>) => Promise<void>
  onDelete: (courseId: string) => Promise<void>
  onToggleModule: (courseId: string, moduleId: string, completed: boolean) => Promise<void>
  onAddModule: (courseId: string, title: string) => Promise<void>
  onDeleteModule: (courseId: string, moduleId: string) => Promise<void>
}

export function CourseDrawer({
  course,
  tracks,
  onClose,
  onUpdate,
  onDelete,
  onToggleModule,
  onAddModule,
  onDeleteModule,
}: CourseDrawerProps) {
  const [newModuleTitle, setNewModuleTitle] = useState('')
  const [newNoteText, setNewNoteText] = useState('')

  if (!course) return null

  const completion = getCourseCompletion(course)
  const notes = Array.isArray(course.notes) ? course.notes : []

  const handleAddModule = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newModuleTitle.trim()) return
    await onAddModule(course.id, newModuleTitle.trim())
    setNewModuleTitle('')
  }

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newNoteText.trim()) return
    const updated: NoteBlock[] = [
      ...notes,
      { id: crypto.randomUUID(), type: 'text', content: newNoteText.trim() },
    ]
    await onUpdate(course.id, { notes: updated })
    setNewNoteText('')
  }

  const handleDeleteNote = async (noteId: string) => {
    const updated = notes.filter((n) => n.id !== noteId)
    await onUpdate(course.id, { notes: updated })
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-[1px]" onClick={onClose}>
      <div
        className="w-full max-w-2xl bg-notion-bg dark:bg-notion-bg-dark h-full shadow-2xl border-l flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StatusBadge status={course.status} />
            <PriorityBadge priority={course.priority} />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={async () => {
                if (confirm('Delete this course?')) {
                  await onDelete(course.id)
                  onClose()
                }
              }}
              className="p-1.5 rounded hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600"
              title="Delete course"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button onClick={onClose} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div>
            <input
              type="text"
              value={course.title}
              onChange={(e) => onUpdate(course.id, { title: e.target.value })}
              className="w-full text-2xl font-bold bg-transparent focus:outline-none"
            />
            <div className="mt-3 flex items-center gap-3">
              <ProgressBar value={completion} />
              <span className="text-xs font-medium text-notion-text-secondary shrink-0">
                {completion}% complete
              </span>
            </div>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-lg bg-notion-sidebar dark:bg-notion-sidebar-dark border text-sm">
            <div>
              <label className="text-xs text-notion-text-secondary block mb-1">Track</label>
              <select
                value={course.track_id || ''}
                onChange={(e) => onUpdate(course.id, { track_id: e.target.value || null })}
                className="notion-input py-1 text-xs"
              >
                <option value="">None</option>
                {tracks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.emoji} {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-notion-text-secondary block mb-1">Status</label>
              <select
                value={course.status}
                onChange={(e) => onUpdate(course.id, { status: e.target.value as CourseStatus })}
                className="notion-input py-1 text-xs"
              >
                <option value="backlog">Backlog</option>
                <option value="in_progress">In Progress</option>
                <option value="hands_on">Hands-On Project</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-notion-text-secondary block mb-1">Priority</label>
              <select
                value={course.priority}
                onChange={(e) => onUpdate(course.id, { priority: e.target.value as Priority })}
                className="notion-input py-1 text-xs"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-notion-text-secondary block mb-1">Roadmap Phase</label>
              <select
                value={course.phase || 1}
                onChange={(e) => onUpdate(course.id, { phase: Number(e.target.value) as 1 | 2 | 3 })}
                className="notion-input py-1 text-xs"
              >
                <option value={1}>Phase 1 (Weeks 1–4)</option>
                <option value={2}>Phase 2 (Weeks 5–8)</option>
                <option value={3}>Phase 3 (Weeks 9–12)</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-notion-text-secondary block mb-1">Provider</label>
              <input
                type="text"
                value={course.provider || ''}
                onChange={(e) => onUpdate(course.id, { provider: e.target.value })}
                placeholder="Coursera, DeepLearning.AI..."
                className="notion-input py-1 text-xs"
              />
            </div>

            <div>
              <label className="text-xs text-notion-text-secondary block mb-1">Target Date</label>
              <input
                type="date"
                value={course.target_date || ''}
                onChange={(e) => onUpdate(course.id, { target_date: e.target.value || null })}
                className="notion-input py-1 text-xs"
              />
            </div>

            <div>
              <label className="text-xs text-notion-text-secondary block mb-1">Logged Hours</label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={course.logged_hours}
                onChange={(e) => onUpdate(course.id, { logged_hours: Number(e.target.value) })}
                className="notion-input py-1 text-xs"
              />
            </div>

            <div>
              <label className="text-xs text-notion-text-secondary block mb-1">Estimated Hours</label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={course.estimated_hours}
                onChange={(e) => onUpdate(course.id, { estimated_hours: Number(e.target.value) })}
                className="notion-input py-1 text-xs"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs text-notion-text-secondary block mb-1">
                GitHub Repo / Proof-of-Work URL
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={course.github_repo || ''}
                  onChange={(e) => onUpdate(course.id, { github_repo: e.target.value })}
                  placeholder="https://github.com/username/project"
                  className="notion-input py-1 text-xs"
                />
                {course.github_repo && (
                  <a
                    href={course.github_repo}
                    target="_blank"
                    rel="noreferrer"
                    className="notion-btn border flex items-center gap-1 text-xs shrink-0"
                  >
                    Open <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs text-notion-text-secondary block mb-1">
                Capstone Deliverable (Proof of Work)
              </label>
              <input
                type="text"
                value={course.deliverable || ''}
                onChange={(e) => onUpdate(course.id, { deliverable: e.target.value })}
                placeholder="What tangible artifact will you ship?"
                className="notion-input py-1 text-xs"
              />
            </div>
          </div>

          {/* Syllabus Checklist */}
          <div>
            <h3 className="text-sm font-semibold mb-2">Syllabus Checklist</h3>
            <div className="space-y-1.5">
              {(course.modules || []).map((mod) => (
                <div
                  key={mod.id}
                  className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/5 group"
                >
                  <button
                    type="button"
                    onClick={() => onToggleModule(course.id, mod.id, !mod.completed)}
                    className="flex items-center gap-2.5 text-sm text-left flex-1"
                  >
                    {mod.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-notion-green shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-notion-text-secondary shrink-0" />
                    )}
                    <span className={mod.completed ? 'line-through text-notion-text-secondary' : ''}>
                      {mod.title}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteModule(course.id, mod.id)}
                    className="opacity-0 group-hover:opacity-100 text-notion-text-secondary hover:text-red-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddModule} className="flex gap-2 mt-2">
              <input
                type="text"
                value={newModuleTitle}
                onChange={(e) => setNewModuleTitle(e.target.value)}
                placeholder="Add module or sub-task..."
                className="notion-input py-1.5 text-xs"
              />
              <button type="submit" className="notion-btn border flex items-center gap-1 text-xs shrink-0">
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </form>
          </div>

          {/* Notes */}
          <div>
            <h3 className="text-sm font-semibold mb-2">Course Notes & Takeaways</h3>
            <div className="space-y-2">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="p-2.5 rounded-md border bg-notion-sidebar/50 dark:bg-white/5 flex items-start justify-between gap-2 group"
                >
                  <p className={`text-sm whitespace-pre-wrap ${note.type === 'heading' ? 'font-semibold' : ''}`}>
                    {note.content}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleDeleteNote(note.id)}
                    className="opacity-0 group-hover:opacity-100 text-notion-text-secondary hover:text-red-500 p-0.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <form onSubmit={handleAddNote} className="mt-2 flex gap-2">
              <textarea
                rows={2}
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                placeholder="Write a note, key takeaway, or architecture snippet..."
                className="notion-input text-xs"
              />
              <button type="submit" className="notion-btn-primary text-xs self-end shrink-0">
                Save Note
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
