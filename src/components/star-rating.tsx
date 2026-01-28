import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
  rating: number;
  totalStars?: number;
  className?: string;
  starClassName?: string;
};

export function StarRating({ rating, totalStars = 5, className, starClassName }: StarRatingProps) {
  const filledStars = Math.round(rating);

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {[...Array(totalStars)].map((_, i) => (
        <Star
          key={i}
          className={cn(
            'h-4 w-4',
            i < filledStars ? 'text-accent fill-accent' : 'text-muted-foreground/50',
            starClassName
          )}
        />
      ))}
    </div>
  );
}
