export const SEARCH_PAGE_CONTENT = {
  eyebrow: 'Enjoy your studying!',
  title: 'Our online courses',
  searchPlaceholder: 'Search course...',
  loadMoreLabel: 'Load more',
  emptyState: 'No courses found. Try changing the filter or search query.',
} as const

export const SEARCH_PAGE_ARIA = {
  filterNav: 'Filter courses by category',
  courseList: 'Course list',
  courseImageAlt: (author: string) => `${author} — course instructor`,
} as const
