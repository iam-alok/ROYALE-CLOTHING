interface RatingStarsProps {
  rating: number;
  size?: number;
  showValue?: boolean;
}

export default function RatingStars({
  rating,
  size = 14,
  showValue = true,
}: RatingStarsProps) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < full;
          const half = i === full && hasHalf;
          return (
            <svg
              key={i}
              width={size}
              height={size}
              viewBox="0 0 24 24"
              aria-hidden
            >
              <defs>
                <linearGradient id={`half-${i}`}>
                  <stop offset="50%" stopColor="#e8c87e" />
                  <stop offset="50%" stopColor="rgba(255,255,255,0.18)" />
                </linearGradient>
              </defs>
              <path
                d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.7L12 2z"
                fill={
                  filled
                    ? '#e8c87e'
                    : half
                      ? `url(#half-${i})`
                      : 'rgba(255,255,255,0.18)'
                }
              />
            </svg>
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs text-white/60">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
