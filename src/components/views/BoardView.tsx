import React, { useState } from 'react'
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
  type DragEndEvent,
} from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CourseCard } from '../course/CourseCard'
import { STATUS_CONFIG, type Course, type CourseStatus } from '../../lib/types'

const COLUMNS: CourseStatus[] = ['backlog', 'in_progress', 'hands_on', 'completed']

function KanbanColumn({
  status,
  courses,
  onSelectCourse,
}: {
  status: CourseStatus
  courses: Course[]
  onSelectCourse: (c: Course) => void
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status })
  const cfg = STATUS_CONFIG[status]

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col rounded-xl p-3 min-h-[500px] bg-notion-sidebar/70 dark:bg-notion-sidebar-dark/50 border transition-colors ${
        isOver ? 'ring-2 ring-notion-blue/50' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-3 px-1">
        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${cfg.bg} ${cfg.color}`}>
          {cfg.label}
        </span>
        <span className="text-xs text-notion-text-secondary font-medium">{courses.length}</span>
      </div>

      <SortableContext items={courses.map((c) => c.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2.5 flex-1">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} onClick={() => onSelectCourse(course)} />
          ))}
        </div>
      </SortableContext>
    </div>
  )
}

interface BoardViewProps {
  courses: Course[]
  onSelectCourse: (c: Course) => void
  onMoveStatus: (courseId: string, newStatus: CourseStatus) => Promise<void>
}

export function BoardView({ courses, onSelectCourse, onMoveStatus }: BoardViewProps) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }))
  const [, setActiveId] = useState<string | null>(null)

  const handleDragEnd = async (event: DragEndEvent) => {
    setActiveId(null)
    const { active, over } = event
    if (!over) return

    const draggedId = String(active.id)
    const overId = String(over.id)

    let targetStatus: CourseStatus | undefined
    if (COLUMNS.includes(overId as CourseStatus)) {
      targetStatus = overId as CourseStatus
    } else {
      const overCourse = courses.find((c) => c.id === overId)
      if (overCourse) targetStatus = overCourse.status
    }

    const draggedCourse = courses.find((c) => c.id === draggedId)
    if (draggedCourse && targetStatus && draggedCourse.status !== targetStatus) {
      await onMoveStatus(draggedId, targetStatus)
    }
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={(e) => setActiveId(String(e.active.id))}
      onDragEnd={handleDragEnd}
    >
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {COLUMNS.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            courses={courses.filter((c) => c.status === status)}
            onSelectCourse={onSelectCourse}
          />
        ))}
      </div>
    </DndContext>
  )
}
