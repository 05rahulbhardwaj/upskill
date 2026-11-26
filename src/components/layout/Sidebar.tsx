import React from 'react'
import {
  LayoutGrid,
  Calendar,
  Table as TableIcon,
  BarChart3,
  Sun,
  Moon,
  LogOut,
  Download,
  Rocket,
} from 'lucide-react'
import type { Track, ViewMode } from '../../lib/types'

interface SidebarProps {
  view: ViewMode
  onViewChange: (v: ViewMode) => void
  tracks: Track[]
  selectedTrack: string
  onSelectTrack: (id: string) => void
  darkMode: boolean
  onToggleDark: () => void
  userEmail: string | undefined
  onSignOut: () => void
  onExportJson: () => void
}

const NAV_ITEMS: { id: ViewMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Overview & KPIs', icon: BarChart3 },
  { id: 'board', label: 'Board (Kanban)', icon: LayoutGrid },
  { id: 'timeline', label: '12-Week Roadmap', icon: Calendar },
  { id: 'table', label: 'Table Database', icon: TableIcon },
]

export function Sidebar({
  view,
  onViewChange,
  tracks,
  selectedTrack,
  onSelectTrack,
  darkMode,
  onToggleDark,
  userEmail,
  onSignOut,
  onExportJson,
}: SidebarProps) {
  return (
    <aside className="w-60 shrink-0 border-r bg-notion-sidebar dark:bg-notion-sidebar-dark flex flex-col h-screen sticky top-0">
      <div className="p-4 flex items-center gap-2.5 border-b">
        <div className="w-7 h-7 rounded-md bg-notion-blue/15 text-notion-blue flex items-center justify-center">
          <Rocket className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold truncate">Upskill Tracker</div>
          <div className="text-[11px] text-notion-text-secondary truncate">{userEmail}</div>
        </div>
      </div>

      <div className="p-2 flex-1 overflow-y-auto space-y-5">
        <div>
          <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-notion-text-secondary">
            Views
          </div>
          <nav className="space-y-0.5 mt-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => onViewChange(id)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors ${
                  view === id
                    ? 'bg-gray-200/80 dark:bg-white/10 font-medium'
                    : 'text-notion-text-secondary hover:bg-gray-200/50 dark:hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div>
          <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-notion-text-secondary">
            Tracks
          </div>
          <div className="space-y-0.5 mt-1">
            <button
              onClick={() => onSelectTrack('all')}
              className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs transition-colors ${
                selectedTrack === 'all'
                  ? 'bg-gray-200/80 dark:bg-white/10 font-medium'
                  : 'text-notion-text-secondary hover:bg-gray-200/50 dark:hover:bg-white/5'
              }`}
            >
              <span>📚</span>
              <span className="truncate">All Tracks</span>
            </button>
            {tracks.map((t) => (
              <button
                key={t.id}
                onClick={() => onSelectTrack(t.id)}
                className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs transition-colors text-left ${
                  selectedTrack === t.id
                    ? 'bg-gray-200/80 dark:bg-white/10 font-medium'
                    : 'text-notion-text-secondary hover:bg-gray-200/50 dark:hover:bg-white/5'
                }`}
              >
                <span>{t.emoji}</span>
                <span className="truncate">{t.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-2 border-t space-y-1">
        <button
          onClick={onExportJson}
          className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs text-notion-text-secondary hover:bg-gray-200/50 dark:hover:bg-white/5"
        >
          <Download className="w-3.5 h-3.5" />
          Export JSON Backup
        </button>
        <button
          onClick={onToggleDark}
          className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs text-notion-text-secondary hover:bg-gray-200/50 dark:hover:bg-white/5"
        >
          {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button
          onClick={onSignOut}
          className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
