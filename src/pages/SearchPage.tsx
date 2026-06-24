import { FilterTabs } from '@/components/FilterTabs/FilterTabs'
import { SearchInput } from '@/components/SearchInput/SearchInput'
import { CourseCard } from '@/components/CourseCard/CourseCard'
import { Button } from '@/components/Button/Button'
import { RefreshIcon } from '@/components/Icons/RefreshIcon'
import { DotsDecoration } from '@/components/Icons/DotsDecoration'
import { ShapesDecoration } from '@/components/Icons/ShapesDecoration'
import { ArrowsDecoration } from '@/components/Icons/ArrowsDecoration'
import { useCourseCatalog } from '@/hooks/useCourseCatalog'
import { SEARCH_PAGE_CONTENT, SEARCH_PAGE_ARIA } from '@/data/content'
import './SearchPage.css'

export function SearchPage() {
  const {
    filters,
    activeFilter,
    searchQuery,
    visibleCourses,
    hasMore,
    changeFilter,
    changeSearchQuery,
    loadMore,
  } = useCourseCatalog()

  return (
    <div className="search-page">
      <DotsDecoration className="search-page__deco-dots" />
      <ShapesDecoration className="search-page__deco-shapes" />
      <ArrowsDecoration className="search-page__deco-arrows" />

      <div className="container">
        <header className="search-page__header">
          <p className="search-page__eyebrow">{SEARCH_PAGE_CONTENT.eyebrow}</p>
          <h1 className="search-page__title">{SEARCH_PAGE_CONTENT.title}</h1>
        </header>

        <div className="search-page__controls">
          <FilterTabs
            filters={filters}
            activeFilter={activeFilter}
            onFilterChange={changeFilter}
          />
          <SearchInput
            value={searchQuery}
            onChange={changeSearchQuery}
            placeholder={SEARCH_PAGE_CONTENT.searchPlaceholder}
          />
        </div>

        <section className="search-page__grid" aria-label={SEARCH_PAGE_ARIA.courseList}>
          {visibleCourses.length > 0 ? (
            visibleCourses.map((course) => <CourseCard key={course.id} course={course} />)
          ) : (
            <p className="search-page__empty">{SEARCH_PAGE_CONTENT.emptyState}</p>
          )}
        </section>

        {hasMore && (
          <div className="search-page__load-more">
            <Button variant="ghost" onClick={loadMore}>
              <RefreshIcon />
              {SEARCH_PAGE_CONTENT.loadMoreLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
