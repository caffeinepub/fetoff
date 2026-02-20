import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useSubmitMealFeedback } from '@/hooks/useQueries';
import { toast } from 'sonner';
import { Star } from 'lucide-react';

export function MealFeedbackStars() {
  const [rating, setRating] = useState(0);
  const submitFeedback = useSubmitMealFeedback();

  const handleSubmit = async () => {
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }

    try {
      await submitFeedback.mutateAsync({ mealType: 'Today', rating: BigInt(rating) });
      toast.success('Feedback submitted');
      setRating(0);
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit feedback');
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Rate Today's Meals</h3>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => setRating(star)}
            className="focus:outline-none"
          >
            <Star
              className={`h-6 w-6 ${
                star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
      <Button size="sm" onClick={handleSubmit} disabled={submitFeedback.isPending} className="w-full">
        Submit Rating
      </Button>
    </div>
  );
}
