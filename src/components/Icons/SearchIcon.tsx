import searchImg from '@/assets/search.svg'

interface SearchIconProps {
  className?: string
}

export function SearchIcon({ className }: SearchIconProps) {
  return <img src={searchImg} alt="" className={className} aria-hidden="true" />
}
