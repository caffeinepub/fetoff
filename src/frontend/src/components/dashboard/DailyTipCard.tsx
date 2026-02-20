import { useGetDailyTip } from '@/hooks/useQueries';
import { Lightbulb } from 'lucide-react';

export function DailyTipCard() {
  const { data: tip } = useGetDailyTip();

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <Lightbulb className="h-4 w-4" />
        Daily Tip
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        {tip || 'Stay consistent with your nutrition and hydration goals.'}
      </p>
    </div>
  );
}
