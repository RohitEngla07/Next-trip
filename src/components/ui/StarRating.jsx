import { Star } from 'lucide-react'

export default function StarRating({ rating = 5, size = 18 }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? 'fill-orange text-orange' : 'text-gray-300'}
        />
      ))}
    </div>
  )
}
