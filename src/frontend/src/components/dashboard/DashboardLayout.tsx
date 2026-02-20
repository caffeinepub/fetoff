import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HealthScoreCard } from './HealthScoreCard';
import { MacroBucketCard } from './MacroBucketCard';
import { DailyMacrosTracker } from './DailyMacrosTracker';
import { HydrationTracker } from './HydrationTracker';
import { WeightLog } from './WeightLog';
import { SubscriptionControls } from './SubscriptionControls';
import { DailyTipCard } from './DailyTipCard';
import { MealsLog } from './MealsLog';
import { MealSwapRequest } from './MealSwapRequest';
import { MealFeedbackStars } from './MealFeedbackStars';
import { SupplementChecklist } from './SupplementChecklist';
import type { UserProfile, SubscriptionOrder } from '@/backend';

interface DashboardLayoutProps {
  profile: UserProfile | null | undefined;
  subscription: SubscriptionOrder;
}

export function DashboardLayout({ profile, subscription }: DashboardLayoutProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif text-gray-900">Your Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your transformation journey</p>
        </div>
        <SubscriptionControls subscription={subscription} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl font-serif">Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {profile && <HealthScoreCard profile={profile} />}
              <MacroBucketCard />
              <WeightLog />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl font-serif">Today's Nutrition</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <DailyMacrosTracker />
              <HydrationTracker />
              <MealsLog />
              <MealSwapRequest />
              <MealFeedbackStars />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl font-serif">Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <SupplementChecklist />
              <DailyTipCard />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
