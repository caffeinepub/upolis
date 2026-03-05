import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetProductReviews, useAddReview } from '../../hooks/useQueries';
import { toast } from 'sonner';
import type { ProductId } from '../../backend';

interface ReviewsPanelProps {
  productId: ProductId;
}

export default function ReviewsPanel({ productId }: ReviewsPanelProps) {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: reviews } = useGetProductReviews(productId);
  const addReview = useAddReview();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [hoveredRating, setHoveredRating] = useState(0);

  const isAuthenticated = !!identity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to leave a review');
      navigate({ to: '/auth' });
      return;
    }

    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    try {
      await addReview.mutateAsync({
        productId,
        rating: BigInt(rating),
        comment: comment.trim(),
      });
      toast.success('Review added successfully');
      setRating(0);
      setComment('');
    } catch (error: any) {
      if (error.message?.includes('Unauthorized')) {
        toast.error('Please login to leave a review');
        navigate({ to: '/auth' });
      } else {
        toast.error('Failed to add review');
      }
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="mb-6 text-2xl font-bold">Customer Reviews</h2>

        {/* Review Form */}
        {isAuthenticated ? (
          <Card className="mb-8">
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Your Rating</Label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        className="transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-8 w-8 ${
                            star <= (hoveredRating || rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-muted-foreground'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="comment">Your Review</Label>
                  <Textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your thoughts about this product..."
                    rows={4}
                    required
                  />
                </div>
                <Button type="submit" disabled={addReview.isPending || rating === 0}>
                  {addReview.isPending ? 'Submitting...' : 'Submit Review'}
                </Button>
              </form>
            </CardContent>
          </Card>
        ) : (
          <Card className="mb-8">
            <CardContent className="py-8 text-center">
              <p className="mb-4 text-muted-foreground">Please login to leave a review</p>
              <Button onClick={() => navigate({ to: '/auth' })}>Login</Button>
            </CardContent>
          </Card>
        )}

        {/* Reviews List */}
        <div className="space-y-4">
          {reviews && reviews.length > 0 ? (
            reviews.map((review, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="mb-2 flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Number(review.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {new Date(Number(review.createdAt) / 1000000).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm">{review.comment}</p>
                </CardContent>
              </Card>
            ))
          ) : (
            <p className="text-center text-muted-foreground">No reviews yet. Be the first to review this product!</p>
          )}
        </div>
      </div>
    </div>
  );
}
