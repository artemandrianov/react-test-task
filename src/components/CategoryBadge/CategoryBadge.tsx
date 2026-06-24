import type { Category } from '@/types/course'
import { CATEGORY_BADGE_COLOR } from '@/data/categories'
import './CategoryBadge.css'

interface CategoryBadgeProps {
  category: Category
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <span
      className="category-badge"
      style={{ backgroundColor: CATEGORY_BADGE_COLOR[category] }}
    >
      {category}
    </span>
  )
}
