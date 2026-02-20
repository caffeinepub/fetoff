import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { getRecommendedPlan } from '@/lib/recommendation';
import type { CalculatorResults } from '@/lib/calculator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ResultsPanelProps {
  results: CalculatorResults;
}

export function ResultsPanel({ results }: ResultsPanelProps) {
  const navigate = useNavigate();
  const bmiCategory = results.bmiCategory;
  const recommendedPlan = getRecommendedPlan(results.bmi, results.goal, results.timelineWeeks);

  const getBmiCategoryColor = (category: string) => {
    switch (category) {
      case 'Underweight':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Normal':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Overweight':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Obese':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-3xl font-serif text-gray-900 mb-2">Your Health Profile</h3>
        <p className="text-gray-600">Personalized insights based on your data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="md:col-span-2 border-gray-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Body Mass Index</p>
                <p className="text-4xl font-bold text-gray-900">{results.bmi.toFixed(1)}</p>
              </div>
              <Badge className={`${getBmiCategoryColor(bmiCategory)} border`}>
                {bmiCategory}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm mb-1">Basal Metabolic Rate</p>
            <p className="text-3xl font-bold text-gray-900">{Math.round(results.bmr)}</p>
            <p className="text-gray-500 text-xs mt-1">kcal / day</p>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm mb-1">Total Daily Energy</p>
            <p className="text-3xl font-bold text-gray-900">{Math.round(results.tdee)}</p>
            <p className="text-gray-500 text-xs mt-1">kcal / day</p>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm mb-1">Target Calories</p>
            <p className="text-3xl font-bold text-gray-900">{Math.round(results.targetCalories)}</p>
            <p className="text-gray-500 text-xs mt-1">kcal / day</p>
          </CardContent>
        </Card>

        <Card className="border-gray-200">
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm mb-1">Ideal Weight</p>
            <p className="text-3xl font-bold text-gray-900">{results.idealWeight.toFixed(1)}</p>
            <p className="text-gray-500 text-xs mt-1">kg</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-gray-900 bg-gray-50">
        <CardHeader className="text-center">
          <Badge className="mx-auto mb-2 bg-gray-900 text-white">Recommended For You</Badge>
          <CardTitle className="text-3xl font-serif">{recommendedPlan.name}</CardTitle>
          <CardDescription className="text-base">{recommendedPlan.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Button size="lg" onClick={() => navigate({ to: '/plans' })}>
            View This Plan
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
