import arrowsImg from '@/assets/arrows.svg'

interface ArrowsDecorationProps {
  className?: string
}

export function ArrowsDecoration({ className }: ArrowsDecorationProps) {
  return <img src={arrowsImg} alt="" className={className} aria-hidden="true" />
}

