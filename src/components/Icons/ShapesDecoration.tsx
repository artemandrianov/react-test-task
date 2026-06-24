import shapesImg from '@/assets/shapes.svg'

interface ShapesDecorationProps {
  className?: string
}

export function ShapesDecoration({ className }: ShapesDecorationProps) {
  return <img src={shapesImg} alt="" className={className} aria-hidden="true" />
}
