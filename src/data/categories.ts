import type { Category } from '@/types/course'

export const CATEGORY_BADGE_COLOR: Record<Category, string> = {
  Marketing: 'var(--badge-marketing)',
  Management: 'var(--badge-management)',
  'HR & Recruiting': 'var(--badge-hr)',
  Design: 'var(--badge-design)',
  Development: 'var(--badge-development)',
}
