import type { Course } from '@/types/course'

export function filterCourses(
  courses: Course[],
  category: string,
  query: string,
): Course[] {
  const normalizedQuery = query.trim().toLowerCase()

  return courses.filter((course) => {
    const matchesCategory = category === 'All' || course.category === category

    const matchesQuery =
      !normalizedQuery ||
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.author.toLowerCase().includes(normalizedQuery) ||
      course.category.toLowerCase().includes(normalizedQuery)

    return matchesCategory && matchesQuery
  })
}
