import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useSubmitMealRequest } from '@/hooks/useQueries';
import { toast } from 'sonner';

export function MealSwapRequest() {
  const [request, setRequest] = useState('');
  const submitRequest = useSubmitMealRequest();

  const handleSubmit = async () => {
    if (!request.trim()) {
      toast.error('Please enter a request');
      return;
    }

    try {
      await submitRequest.mutateAsync({ mealType: 'General', request });
      toast.success('Request submitted');
      setRequest('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit request');
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Meal Swap Request</h3>
      <Textarea
        placeholder="Request a meal change for tomorrow..."
        value={request}
        onChange={(e) => setRequest(e.target.value)}
        className="text-sm min-h-[60px]"
      />
      <Button size="sm" onClick={handleSubmit} disabled={submitRequest.isPending} className="w-full">
        Submit Request
      </Button>
    </div>
  );
}
