import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
  starClassName?: string;
  showLabel?: boolean;
  reviewCount?: number;
}

export function Rating({ 
  rating, 
  totalStars = 5, 
  className, 
  starClassName,
  showLabel = false,
  reviewCount
}: RatingProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: totalStars }, (_, i) => (
          <Star
            key={i}
            className={cn(
              'size-4 stroke-1',
              rating > i ? 'text-amber-500 fill-amber-500' : 'text-muted-foreground/30',
              starClassName
            )}
          />
        ))}
      </div>
      {showLabel && reviewCount && (
        <span className="text-xs text-muted-foreground">({reviewCount})</span>
      )}
    </div>
  );
}
