import { useMemo, useState } from 'react'
import { COURSES, FILTERS } from '@/data/courses'
import { filterCourses } from '@/utils/filterCourses'

const INITIAL_VISIBLE = 9
const LOAD_MORE_STEP = 6

export function useCourseCatalog() {
  const [activeFilter, setActiveFilter] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE)

  const filteredCourses = useMemo(
    () => filterCourses(COURSES, activeFilter, searchQuery),
    [activeFilter, searchQuery],
  )

  const visibleCourses = filteredCourses.slice(0, visibleCount)
  const hasMore = visibleCount < filteredCourses.length

  const changeFilter = (label: string) => {
    setActiveFilter(label)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const changeSearchQuery = (value: string) => {
    setSearchQuery(value)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const loadMore = () => {
    setVisibleCount((prev) => prev + LOAD_MORE_STEP)
  }

  return {
    filters: FILTERS,
    activeFilter,
    searchQuery,
    visibleCourses,
    hasMore,
    changeFilter,
    changeSearchQuery,
    loadMore,
  }
}
