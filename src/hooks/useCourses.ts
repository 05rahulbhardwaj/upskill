import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { seedUserCurriculum } from '../lib/seed-data'
import type { Course, Module, Track, WeeklyGoal } from '../lib/types'

export function useCourses(userId: string | undefined) {
  const [courses, setCourses] = useState<Course[]>([])
  const [tracks, setTracks] = useState<Track[]>([])
  const [weeklyGoals, setWeeklyGoals] = useState<WeeklyGoal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAll = useCallback(async () => {
    if (!userId) {
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    try {
      await seedUserCurriculum(userId)

      const [tracksRes, coursesRes, goalsRes] = await Promise.all([
        supabase.from('tracks').select('*').eq('user_id', userId).order('sort_order'),
        supabase
          .from('courses')
          .select('*, modules(*)')
          .eq('user_id', userId)
          .order('sort_order'),
        supabase.from('weekly_goals').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
      ])

      if (tracksRes.error) throw tracksRes.error
      if (coursesRes.error) throw coursesRes.error
      if (goalsRes.error) throw goalsRes.error

      const trackMap = new Map((tracksRes.data || []).map((t: Track) => [t.id, t]))
      const enrichedCourses = (coursesRes.data || []).map((c: Course) => ({
        ...c,
        modules: (c.modules || []).sort((a: Module, b: Module) => a.sort_order - b.sort_order),
        track: c.track_id ? trackMap.get(c.track_id) : undefined,
      }))

      setTracks(tracksRes.data || [])
      setCourses(enrichedCourses)
      setWeeklyGoals(goalsRes.data || [])
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : typeof err === 'object' && err !== null && 'message' in err
            ? String((err as { message: unknown }).message)
            : 'Failed to load roadmap data'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const createCourse = async (payload: Partial<Course>) => {
    if (!userId) return null
    const { data, error } = await supabase
      .from('courses')
      .insert({
        ...payload,
        user_id: userId,
        sort_order: courses.length + 1,
      })
      .select('*, modules(*)')
      .single()
    if (error) throw error
    const track = tracks.find((t) => t.id === data.track_id)
    const enriched = { ...data, modules: [], track }
    setCourses((prev) => [...prev, enriched])
    return enriched
  }

  const updateCourse = async (courseId: string, updates: Partial<Course>) => {
    const { track, modules, ...dbUpdates } = updates
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? {
              ...c,
              ...updates,
              track: updates.track_id !== undefined ? tracks.find((t) => t.id === updates.track_id) : c.track,
            }
          : c,
      ),
    )

    const { error } = await supabase
      .from('courses')
      .update({ ...dbUpdates, updated_at: new Date().toISOString() })
      .eq('id', courseId)

    if (error) {
      await fetchAll()
      throw error
    }
  }

  const deleteCourse = async (courseId: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== courseId))
    const { error } = await supabase.from('courses').delete().eq('id', courseId)
    if (error) {
      await fetchAll()
      throw error
    }
  }

  const toggleModule = async (courseId: string, moduleId: string, completed: boolean) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? {
              ...c,
              modules: (c.modules || []).map((m) =>
                m.id === moduleId ? { ...m, completed } : m,
              ),
            }
          : c,
      ),
    )
    const { error } = await supabase.from('modules').update({ completed }).eq('id', moduleId)
    if (error) {
      await fetchAll()
      throw error
    }
  }

  const addModule = async (courseId: string, title: string) => {
    const course = courses.find((c) => c.id === courseId)
    const sort_order = (course?.modules?.length || 0) + 1
    const { data, error } = await supabase
      .from('modules')
      .insert({ course_id: courseId, title, completed: false, sort_order })
      .select()
      .single()
    if (error) throw error
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId ? { ...c, modules: [...(c.modules || []), data] } : c,
      ),
    )
  }

  const deleteModule = async (courseId: string, moduleId: string) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? { ...c, modules: (c.modules || []).filter((m) => m.id !== moduleId) }
          : c,
      ),
    )
    const { error } = await supabase.from('modules').delete().eq('id', moduleId)
    if (error) {
      await fetchAll()
      throw error
    }
  }

  const addWeeklyGoal = async (goalText: string) => {
    if (!userId) return
    const today = new Date()
    const day = today.getDay()
    const diff = today.getDate() - day + (day === 0 ? -6 : 1)
    const weekStart = new Date(today.setDate(diff)).toISOString().split('T')[0]

    const { data, error } = await supabase
      .from('weekly_goals')
      .insert({ user_id: userId, week_start: weekStart, goal_text: goalText, completed: false })
      .select()
      .single()
    if (error) throw error
    setWeeklyGoals((prev) => [data, ...prev])
  }

  const toggleWeeklyGoal = async (goalId: string, completed: boolean) => {
    setWeeklyGoals((prev) => prev.map((g) => (g.id === goalId ? { ...g, completed } : g)))
    const { error } = await supabase.from('weekly_goals').update({ completed }).eq('id', goalId)
    if (error) {
      await fetchAll()
      throw error
    }
  }

  const deleteWeeklyGoal = async (goalId: string) => {
    setWeeklyGoals((prev) => prev.filter((g) => g.id !== goalId))
    const { error } = await supabase.from('weekly_goals').delete().eq('id', goalId)
    if (error) {
      await fetchAll()
      throw error
    }
  }

  return {
    courses,
    tracks,
    weeklyGoals,
    loading,
    error,
    refresh: fetchAll,
    createCourse,
    updateCourse,
    deleteCourse,
    toggleModule,
    addModule,
    deleteModule,
    addWeeklyGoal,
    toggleWeeklyGoal,
    deleteWeeklyGoal,
  }
}
