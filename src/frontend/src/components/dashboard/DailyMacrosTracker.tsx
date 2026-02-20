import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

export function DailyMacrosTracker() {
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fats, setFats] = useState('');
  const [fiber, setFiber] = useState('');
  const [sugar, setSugar] = useState('');

  const targetCalories = 2000;
  const targetProtein = 150;
  const targetCarbs = 225;
  const targetFats = 70;

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Daily Macros</h3>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <Label htmlFor="calories" className="text-xs">Calories</Label>
          <Input
            id="calories"
            type="number"
            placeholder={`Target: ${targetCalories}`}
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            className="mt-1 h-8 text-sm"
          />
        </div>
        <div>
          <Label htmlFor="protein" className="text-xs">Protein (g)</Label>
          <Input
            id="protein"
            type="number"
            placeholder={`Target: ${targetProtein}`}
            value={protein}
            onChange={(e) => setProtein(e.target.value)}
            className="mt-1 h-8 text-sm"
          />
        </div>
        <div>
          <Label htmlFor="carbs" className="text-xs">Carbs (g)</Label>
          <Input
            id="carbs"
            type="number"
            placeholder={`Target: ${targetCarbs}`}
            value={carbs}
            onChange={(e) => setCarbs(e.target.value)}
            className="mt-1 h-8 text-sm"
          />
        </div>
        <div>
          <Label htmlFor="fats" className="text-xs">Fats (g)</Label>
          <Input
            id="fats"
            type="number"
            placeholder={`Target: ${targetFats}`}
            value={fats}
            onChange={(e) => setFats(e.target.value)}
            className="mt-1 h-8 text-sm"
          />
        </div>
        <div>
          <Label htmlFor="fiber" className="text-xs">Fiber (g)</Label>
          <Input
            id="fiber"
            type="number"
            placeholder="30"
            value={fiber}
            onChange={(e) => setFiber(e.target.value)}
            className="mt-1 h-8 text-sm"
          />
        </div>
        <div>
          <Label htmlFor="sugar" className="text-xs">Sugar (g)</Label>
          <Input
            id="sugar"
            type="number"
            placeholder="0"
            value={sugar}
            onChange={(e) => setSugar(e.target.value)}
            className="mt-1 h-8 text-sm"
          />
          {sugar === '0' && (
            <p className="text-xs text-green-600 mt-1">Sugar: 0g ✓</p>
          )}
        </div>
      </div>
    </div>
  );
}
