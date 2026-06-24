import type { FilterOption } from '@/types/course'
import { cn } from '@/utils/classNames'
import './FilterTabs.css'

interface FilterTabsProps {
  filters: FilterOption[]
  activeFilter: string
  onFilterChange: (label: string) => void
}

export function FilterTabs({
  filters,
  activeFilter,
  onFilterChange,
}: FilterTabsProps) {
  return (
    <nav className="filter-tabs" aria-label="Filter courses by category">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.label
        return (
          <button
            key={filter.label}
            type="button"
            className={cn('filter-tabs__tab', isActive && 'filter-tabs__tab--active')}
            onClick={() => onFilterChange(filter.label)}
            aria-pressed={isActive}
          >
            {filter.label}
            <sup className="filter-tabs__count">{filter.count}</sup>
          </button>
        )
      })}
    </nav>
  )
}
