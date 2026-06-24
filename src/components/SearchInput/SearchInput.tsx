import { type ChangeEvent } from 'react'
import { SearchIcon } from '@/components/Icons/SearchIcon'
import './SearchInput.css'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
}: SearchInputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  return (
    <div className="search-input">
      <input
        type="text"
        className="search-input__field"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <span className="search-input__icon" aria-hidden="true">
        <SearchIcon />
      </span>
    </div>
  )
}
