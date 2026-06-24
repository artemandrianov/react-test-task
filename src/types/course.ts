export type Category =
  | 'Marketing'
  | 'Management'
  | 'HR & Recruiting'
  | 'Design'
  | 'Development'

export interface Course {
  id: number
  category: Category
  title: string
  price: number
  author: string
  image: string
}

export interface FilterOption {
  label: 'All' | Category
  count: number
}