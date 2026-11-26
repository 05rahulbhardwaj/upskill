import React, { useEffect, useMemo, useState } from 'react'
import { Loader2, RefreshCw } from 'lucide-react'
import { useAuth } from './hooks/useAuth'
import { useCourses } from './hooks/useCourses'
import { LoginPage } from './components/auth/LoginPage'
import { Sidebar } from './components/layout/Sidebar'
import { FilterBar } from './components/common/FilterBar'
import { BoardView } from './components/views/BoardView'
import { TimelineView } from './components/views/TimelineView'
import { TableView } from './components/views/TableView'
import { DashboardView } from './components/views/DashboardView'
import { CourseDrawer } from './components/course/CourseDrawer'
import { NewCourseModal } from './components/course/NewCourseModal'
import type { CourseStatus, Priority, ViewMode } from './lib/types'

export default function App() {
  const { user, loading: authLoading, signIn, signUp, signOut } = useAuth()
  const {
    courses,
    tracks,
    weeklyGoals,
    loading: dataLoading,
    error,
    refresh,
    createCourse,
    updateCourse,
    deleteCourse,
    toggleModule,
    addModule,
    deleteModule,
    addWeeklyGoal,
    toggleWeeklyGoal,
    deleteWeeklyGoal,
  } = useCourses(user?.id)

  const [view, setView] = useState<ViewMode>('board')
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark')
  const [search, setSearch] = useState('')
  const [trackFilter, setTrackFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<CourseStatus | 'all'>('all')
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null)
  const [newCourseOpen, setNewCourseOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      if (trackFilter !== 'all' && c.track_id !== trackFilter) return false
      if (priorityFilter !== 'all' && c.priority !== priorityFilter) return false
      if (statusFilter !== 'all' && c.status !== statusFilter) return false
      if (search.trim()) {
        const q = search.toLowerCase()
        const inTitle = c.title.toLowerCase().includes(q)
        const inDeliverable = (c.deliverable || '').toLowerCase().includes(q)
        const inProvider = (c.provider || '').toLowerCase().includes(q)
        if (!inTitle && !inDeliverable && !inProvider) return false
      }
      return true
    })
  }, [courses, trackFilter, priorityFilter, statusFilter, search])

  const selectedCourse = useMemo(
    () => courses.find((c) => c.id === selectedCourseId) || null,
    [courses, selectedCourseId],
  )

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ tracks, courses, weeklyGoals }, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `upskill-roadmap-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-notion-blue" />
      </div>
    )
  }

  if (!user) {
    return <LoginPage onSignIn={signIn} onSignUp={signUp} />
  }

  return (
    <div className="min-h-screen flex bg-notion-bg dark:bg-notion-bg-dark">
      <Sidebar
        view={view}
        onViewChange={setView}
        tracks={tracks}
        selectedTrack={trackFilter}
        onSelectTrack={setTrackFilter}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(!darkMode)}
        userEmail={user.email}
        onSignOut={signOut}
        onExportJson={handleExportJson}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <header className="px-6 py-4 border-b flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">
              {view === 'dashboard' && 'Overview & Weekly Focus'}
              {view === 'board' && 'Course Board'}
              {view === 'timeline' && '12-Week Execution Roadmap'}
              {view === 'table' && 'Courses Database'}
            </h1>
            <p className="text-xs text-notion-text-secondary">
              AI Solutions Architecture, MLOps, RAG & Technical Product Management
            </p>
          </div>
          <button
            onClick={refresh}
            className="notion-btn border flex items-center gap-1.5 text-xs"
            title="Sync with Supabase"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${dataLoading ? 'animate-spin' : ''}`} />
            Sync
          </button>
        </header>

        {view !== 'dashboard' && (
          <FilterBar
            search={search}
            onSearchChange={setSearch}
            trackFilter={trackFilter}
            onTrackFilterChange={setTrackFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            tracks={tracks}
            onAddCourse={() => setNewCourseOpen(true)}
          />
        )}

        {error && (
          <div className="m-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
            <strong>Database Error:</strong> {error}. Make sure you have run the SQL migration in your Supabase dashboard!
          </div>
        )}

        {dataLoading && courses.length === 0 ? (
          <div className="flex-1 flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-notion-blue" />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            {view === 'dashboard' && (
              <DashboardView
                courses={courses}
                tracks={tracks}
                weeklyGoals={weeklyGoals}
                onSelectCourse={(c) => setSelectedCourseId(c.id)}
                onAddGoal={addWeeklyGoal}
                onToggleGoal={toggleWeeklyGoal}
                onDeleteGoal={deleteWeeklyGoal}
              />
            )}
            {view === 'board' && (
              <BoardView
                courses={filteredCourses}
                onSelectCourse={(c) => setSelectedCourseId(c.id)}
                onMoveStatus={(id, status) => updateCourse(id, { status })}
              />
            )}
            {view === 'timeline' && (
              <TimelineView
                courses={filteredCourses}
                onSelectCourse={(c) => setSelectedCourseId(c.id)}
              />
            )}
            {view === 'table' && (
              <TableView
                courses={filteredCourses}
                onSelectCourse={(c) => setSelectedCourseId(c.id)}
              />
            )}
          </div>
        )}
      </main>

      <CourseDrawer
        course={selectedCourse}
        tracks={tracks}
        onClose={() => setSelectedCourseId(null)}
        onUpdate={updateCourse}
        onDelete={deleteCourse}
        onToggleModule={toggleModule}
        onAddModule={addModule}
        onDeleteModule={deleteModule}
      />

      <NewCourseModal
        open={newCourseOpen}
        tracks={tracks}
        onClose={() => setNewCourseOpen(false)}
        onCreate={createCourse}
      />
    </div>
  )
}
