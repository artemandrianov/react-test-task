import type { Course } from '@/types/course'
import { CategoryBadge } from '@/components/CategoryBadge/CategoryBadge'
import { formatPrice } from '@/utils/formatPrice'
import { SEARCH_PAGE_ARIA } from '@/data/content'
import './CourseCard.css'

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="course-card">
      <div className="course-card__image-wrap">
        <img
          src={course.image}
          alt={SEARCH_PAGE_ARIA.courseImageAlt(course.author)}
          className="course-card__photo"
          loading="lazy"
        />
      </div>

      <div className="course-card__body">
        <CategoryBadge category={course.category} />
        <h3 className="course-card__title">{course.title}</h3>
        <div className="course-card__meta">
          <span className="course-card__price">{formatPrice(course.price)}</span>
          <span className="course-card__divider" aria-hidden="true">|</span>
          <span className="course-card__author">by {course.author}</span>
        </div>
      </div>
    </article>
  )
}
