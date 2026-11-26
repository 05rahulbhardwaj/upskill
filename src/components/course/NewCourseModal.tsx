import React, { useState } from 'react'
import { X } from 'lucide-react'
import type { Course, CourseStatus, Priority, Track } from '../../lib/types'

interface NewCourseModalProps {
  open: boolean
  tracks: Track[]
  onClose: () => void
  onCreate: (payload: Partial<Course>) => Promise<unknown>
}

export function NewCourseModal({ open, tracks, onClose, onCreate }: NewCourseModalProps) {
  const [title, setTitle] = useState('')
  const [trackId, setTrackId] = useState('')
  const [provider, setProvider] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [status, setStatus] = useState<CourseStatus>('backlog')
  const [phase, setPhase] = useState<1 | 2 | 3>(1)
  const [estimatedHours, setEstimatedHours] = useState(10)
  const [deliverable, setDeliverable] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!open) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    setSubmitting(true)
    try {
      await onCreate({
        title: title.trim(),
        track_id: trackId || tracks[0]?.id || null,
        provider: provider.trim() || null,
        priority,
        status,
        phase,
        estimated_hours: Number(estimatedHours),
        logged_hours: 0,
        deliverable: deliverable.trim() || null,
        notes: [],
      })
      setTitle('')
      setProvider('')
      setDeliverable('')
      onClose()
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={onClose}>
      <div
        className="w-full max-w-lg bg-notion-bg dark:bg-notion-sidebar-dark border rounded-xl p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Add New Course</h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-white/10">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-notion-text-secondary mb-1">Course Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Fine-Tuning Open-Source LLMs"
              className="notion-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-notion-text-secondary mb-1">Track</label>
              <select
                value={trackId || tracks[0]?.id || ''}
                onChange={(e) => setTrackId(e.target.value)}
                className="notion-input"
              >
                {tracks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.emoji} {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-notion-text-secondary mb-1">Provider</label>
              <input
                type="text"
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                placeholder="DeepLearning.AI, Coursera..."
                className="notion-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-notion-text-secondary mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="notion-input"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-notion-text-secondary mb-1">Phase</label>
              <select
                value={phase}
                onChange={(e) => setPhase(Number(e.target.value) as 1 | 2 | 3)}
                className="notion-input"
              >
                <option value={1}>Phase 1 (Wks 1–4)</option>
                <option value={2}>Phase 2 (Wks 5–8)</option>
                <option value={3}>Phase 3 (Wks 9–12)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-notion-text-secondary mb-1">Est. Hours</label>
              <input
                type="number"
                min={1}
                value={estimatedHours}
                onChange={(e) => setEstimatedHours(Number(e.target.value))}
                className="notion-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-notion-text-secondary mb-1">
              Target Deliverable (Proof of Work)
            </label>
            <input
              type="text"
              value={deliverable}
              onChange={(e) => setDeliverable(e.target.value)}
              placeholder="GitHub repo, architecture doc, deployed demo..."
              className="notion-input"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="notion-btn border">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="notion-btn-primary">
              {submitting ? 'Adding...' : 'Create Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
