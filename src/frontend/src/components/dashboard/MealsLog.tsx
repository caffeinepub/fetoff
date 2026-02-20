import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLogMeal } from '@/hooks/useQueries';
import { toast } from 'sonner';
import { Variant_breakfast_lunch_dinner } from '@/backend';

export function MealsLog() {
  const [mealType, setMealType] = useState<string>('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState('');
  const logMeal = useLogMeal();

  const handleSubmit = async () => {
    if (!mealType || !description || !quantity) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await logMeal.mutateAsync({
        mealType: mealType as Variant_breakfast_lunch_dinner,
        description,
        quantity,
      });
      toast.success('Meal logged');
      setDescription('');
      setQuantity('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to log meal');
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Log Meal</h3>
      <div className="space-y-2">
        <Select value={mealType} onValueChange={setMealType}>
          <SelectTrigger className="h-8 text-sm">
            <SelectValue placeholder="Select meal" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="breakfast">Breakfast</SelectItem>
            <SelectItem value="lunch">Lunch</SelectItem>
            <SelectItem value="dinner">Dinner</SelectItem>
          </SelectContent>
        </Select>
        <Textarea
          placeholder="Meal description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="text-sm min-h-[60px]"
        />
        <input
          type="text"
          placeholder="Quantity (e.g., 200g)"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full h-8 px-3 text-sm border border-gray-200 rounded-md"
        />
        <Button size="sm" onClick={handleSubmit} disabled={logMeal.isPending} className="w-full">
          Log Meal
        </Button>
      </div>
    </div>
  );
}
