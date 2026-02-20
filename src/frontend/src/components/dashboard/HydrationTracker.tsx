import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Droplet } from 'lucide-react';

export function HydrationTracker() {
  const [glasses, setGlasses] = useState(0);
  const target = 12;

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Hydration</h3>
      <div className="flex items-center justify-between">
        <div className="text-sm">
          <p className="text-gray-600">
            {glasses} / {target} glasses
          </p>
          <p className="text-xs text-gray-500 mt-1">Target: 4 liters</p>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setGlasses(glasses + 1)}
          className="gap-2"
        >
          <Droplet className="h-4 w-4" />
          +1 Glass
        </Button>
      </div>
    </div>
  );
}
