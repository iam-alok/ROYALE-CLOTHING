import RatingStars from '@/components/product/RatingStars';
import { getReviewsForProduct } from '@/data/reviews';

interface ReviewsProps {
  productId: string;
  rating: number;
}

export default function Reviews({ productId, rating }: ReviewsProps) {
  const list = getReviewsForProduct(productId);

  return (
    <section className="mt-16">
      <div className="mb-8 flex items-center gap-4">
        <h2 className="font-display text-3xl font-bold text-white">Reviews</h2>
        <div className="flex items-center gap-2">
          <RatingStars rating={rating} />
          <span className="text-sm text-white/50">({list.length})</span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {list.map((r) => (
          <div key={r.id} className="glass rounded-xl2 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-white">{r.author}</p>
              <span className="text-xs text-white/40">{r.date}</span>
            </div>
            <div className="mt-2">
              <RatingStars rating={r.rating} size={12} showValue={false} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{r.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
