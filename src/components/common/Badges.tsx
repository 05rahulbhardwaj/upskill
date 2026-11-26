import React from 'react'
import { PRIORITY_CONFIG, STATUS_CONFIG, type CourseStatus, type Priority } from '../../lib/types'

export function PriorityBadge({ priority }: { priority: Priority }) {
  const cfg = PRIORITY_CONFIG[priority]
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
  )
}

export function StatusBadge({ status }: { status: CourseStatus }) {
  const cfg = STATUS_CONFIG[status]
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
  )
}

export function ProgressBar({ value, className = '' }: { value: number; className?: string }) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div className={`w-full h-1.5 bg-[#e5e2d9] dark:bg-white/10 rounded-full overflow-hidden ${className}`}>
      <div
        className={`h-full transition-all duration-300 rounded-full ${
          clamped === 100 ? 'bg-notion-green' : 'bg-[#b99174]'
        }`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  )
}
