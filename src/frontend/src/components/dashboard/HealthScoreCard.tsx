import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { UserProfile } from '@/backend';

interface HealthScoreCardProps {
  profile: UserProfile;
}

export function HealthScoreCard({ profile }: HealthScoreCardProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Health Score Card</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">BMI</span>
          <span className="font-medium text-gray-900">{profile.bmi.toFixed(1)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">BMR</span>
          <span className="font-medium text-gray-900">{Math.round(profile.bmr)} kcal</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">TDEE</span>
          <span className="font-medium text-gray-900">{Math.round(profile.tdee)} kcal</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Metabolic Age (estimate)</span>
          <span className="font-medium text-gray-900">{Number(profile.metabolicAge)} years</span>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Non-medical heuristic estimate for informational purposes only.
      </p>
    </div>
  );
}
