export type CourseStatus = 'backlog' | 'in_progress' | 'hands_on' | 'completed'
export type Priority = 'high' | 'medium' | 'low'
export type ViewMode = 'board' | 'timeline' | 'table' | 'dashboard'

export interface Track {
  id: string
  user_id: string
  name: string
  emoji: string
  priority: Priority
  sort_order: number
  created_at: string
}

export interface Module {
  id: string
  course_id: string
  title: string
  completed: boolean
  sort_order: number
  created_at: string
}

export interface NoteBlock {
  id: string
  type: 'text' | 'heading' | 'bullet' | 'code'
  content: string
}

export interface Course {
  id: string
  user_id: string
  track_id: string | null
  title: string
  provider: string | null
  status: CourseStatus
  priority: Priority
  estimated_hours: number
  logged_hours: number
  target_date: string | null
  github_repo: string | null
  deliverable: string | null
  notes: NoteBlock[]
  phase: 1 | 2 | 3 | null
  sort_order: number
  created_at: string
  updated_at: string
  modules?: Module[]
  track?: Track
}

export interface WeeklyGoal {
  id: string
  user_id: string
  week_start: string
  goal_text: string
  completed: boolean
  created_at: string
}

export const STATUS_CONFIG: Record<CourseStatus, { label: string; color: string; bg: string }> = {
  backlog: {
    label: 'Backlog',
    color: 'text-[#6c6b63] dark:text-[#b5b4ab]',
    bg: 'bg-[#ebe9e1] dark:bg-white/10',
  },
  in_progress: {
    label: 'In Progress',
    color: 'text-[#5b6e15] dark:text-[#b6cc5a]',
    bg: 'bg-[#7e9622]/15 dark:bg-[#7e9622]/25',
  },
  hands_on: {
    label: 'Hands-On Project',
    color: 'text-[#875e43] dark:text-[#dfbaa0]',
    bg: 'bg-[#b99174]/20 dark:bg-[#b99174]/25',
  },
  completed: {
    label: 'Completed',
    color: 'text-[#4f6110] dark:text-[#c4da6b]',
    bg: 'bg-[#687e1b]/20 dark:bg-[#687e1b]/30',
  },
}

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; bg: string }> = {
  high: {
    label: 'High',
    color: 'text-[#875e43] dark:text-[#e4bfa5]',
    bg: 'bg-[#b99174]/25 dark:bg-[#b99174]/30',
  },
  medium: {
    label: 'Medium',
    color: 'text-[#5b6e15] dark:text-[#b6cc5a]',
    bg: 'bg-[#7e9622]/15 dark:bg-[#7e9622]/25',
  },
  low: {
    label: 'Low',
    color: 'text-[#6c6b63] dark:text-[#b5b4ab]',
    bg: 'bg-[#ebe9e1] dark:bg-white/10',
  },
}

export const PHASE_CONFIG: Record<1 | 2 | 3, { title: string; subtitle: string; weeks: string }> = {
  1: {
    title: 'Phase 1: Foundations & RAG',
    subtitle: 'Immediate impact — LangGraph Agents & Advanced RAG',
    weeks: 'Weeks 1–4',
  },
  2: {
    title: 'Phase 2: MLOps & Deployment',
    subtitle: 'Production & Cloud — Docker, FastAPI & MLOps Pipelines',
    weeks: 'Weeks 5–8',
  },
  3: {
    title: 'Phase 3: AI Governance & System Design',
    subtitle: 'Architecture & EU Readiness — System Design & EU AI Act',
    weeks: 'Weeks 9–12',
  },
}
