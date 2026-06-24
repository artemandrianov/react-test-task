import dotsImage from '@/assets/dots.svg'

interface DotsDecorationProps {
  className?: string
}

export function DotsDecoration({ className }: DotsDecorationProps) {
  return <img src={dotsImage} alt="" className={className} aria-hidden="true" />
}
