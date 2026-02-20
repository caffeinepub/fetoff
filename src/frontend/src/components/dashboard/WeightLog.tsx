import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export function WeightLog() {
  const [weight, setWeight] = useState('');

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Weight Tracking</h3>
      <div>
        <Label htmlFor="weight" className="text-xs">Current Weight (kg)</Label>
        <div className="flex gap-2 mt-1">
          <Input
            id="weight"
            type="number"
            step="0.1"
            placeholder="Enter weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="h-8 text-sm"
          />
          <Button size="sm" variant="outline">Log</Button>
        </div>
      </div>
    </div>
  );
}
