import { useMemo } from 'react'
import type { Course } from '../lib/types'

export function getCourseCompletion(course: Course): number {
  if (course.status === 'completed') return 100
  const modules = course.modules || []
  if (modules.length === 0) {
    if (course.status === 'hands_on') return 75
    if (course.status === 'in_progress') return 25
    return 0
  }
  const done = modules.filter((m) => m.completed).length
  return Math.round((done / modules.length) * 100)
}

export function useProgress(courses: Course[]) {
  return useMemo(() => {
    const totalCourses = courses.length
    const completedCourses = courses.filter((c) => c.status === 'completed').length
    const inProgressCourses = courses.filter(
      (c) => c.status === 'in_progress' || c.status === 'hands_on',
    ).length
    const totalEstimatedHours = courses.reduce((sum, c) => sum + Number(c.estimated_hours || 0), 0)
    const totalLoggedHours = courses.reduce((sum, c) => sum + Number(c.logged_hours || 0), 0)

    const overallCompletion =
      totalCourses === 0
        ? 0
        : Math.round(
            courses.reduce((sum, c) => sum + getCourseCompletion(c), 0) / totalCourses,
          )

    return {
      totalCourses,
      completedCourses,
      inProgressCourses,
      totalEstimatedHours,
      totalLoggedHours,
      overallCompletion,
    }
  }, [courses])
}
