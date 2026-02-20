import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { useCreateSubscription } from '@/hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { toast } from 'sonner';
import { SubscriptionPlan } from '@/backend';

export default function PlansPage() {
  const navigate = useNavigate();
  const { identity, login } = useInternetIdentity();
  const createSubscription = useCreateSubscription();

  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [isVeg, setIsVeg] = useState(false);
  const [address, setAddress] = useState('');
  const [breakfastTime, setBreakfastTime] = useState('');
  const [lunchTime, setLunchTime] = useState('');
  const [dinnerTime, setDinnerTime] = useState('');

  const plans = [
    {
      id: SubscriptionPlan.WeeklyTrial,
      name: 'Weekly Trial',
      price: '₹2,499',
      duration: '7 days',
      features: [
        '3 meals per day',
        'Macro-tracked nutrition',
        'Same-day delivery',
        'Flexible meal times',
      ],
    },
    {
      id: SubscriptionPlan.Days15Start,
      name: '15-Days Start',
      price: '₹4,999',
      duration: '15 days',
      features: [
        '3 meals per day',
        'Macro-tracked nutrition',
        'Same-day delivery',
        'Flexible meal times',
        'Progress tracking',
      ],
      popular: true,
    },
    {
      id: SubscriptionPlan.MonthlyTransformation,
      name: 'Monthly Transformation',
      price: '₹8,999',
      duration: '30 days',
      features: [
        '3 meals per day',
        'Macro-tracked nutrition',
        'Same-day delivery',
        'Flexible meal times',
        'Progress tracking',
        'Weekly check-ins',
      ],
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedPlan) {
      toast.error('Please select a plan');
      return;
    }

    if (!identity) {
      toast.info('Please sign in to continue');
      await login();
      return;
    }

    if (!address || !breakfastTime || !lunchTime || !dinnerTime) {
      toast.error('Please fill in all delivery details');
      return;
    }

    try {
      await createSubscription.mutateAsync({
        plan: selectedPlan,
        vegPref: isVeg,
        deliveryPrefs: {
          address,
          mealTimes: {
            breakfast: BigInt(parseInt(breakfastTime.replace(':', ''))),
            lunch: BigInt(parseInt(lunchTime.replace(':', ''))),
            dinner: BigInt(parseInt(dinnerTime.replace(':', ''))),
          },
        },
      });

      toast.success('Subscription created successfully!');
      navigate({ to: '/dashboard' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to create subscription');
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-gray-600 text-lg">
            Select the plan that fits your transformation goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative cursor-pointer transition-all ${
                selectedPlan === plan.id
                  ? 'border-gray-900 shadow-lg'
                  : 'border-gray-200 hover:border-gray-400'
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gray-900 text-white">
                  Most Popular
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="text-2xl font-serif">{plan.name}</CardTitle>
                <CardDescription>{plan.duration}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-gray-900 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  variant={selectedPlan === plan.id ? 'default' : 'outline'}
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPlan(plan.id);
                  }}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {selectedPlan && (
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Delivery Details</CardTitle>
              <CardDescription>
                Enter your delivery address and preferred meal times
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex items-center justify-between">
                  <Label htmlFor="veg-toggle" className="text-base">
                    Vegetarian Meals
                  </Label>
                  <Switch
                    id="veg-toggle"
                    checked={isVeg}
                    onCheckedChange={setIsVeg}
                  />
                </div>

                <div>
                  <Label htmlFor="address">Delivery Address *</Label>
                  <Input
                    id="address"
                    placeholder="Enter your complete delivery address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    className="mt-2"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="breakfast">Breakfast Time *</Label>
                    <Input
                      id="breakfast"
                      type="time"
                      value={breakfastTime}
                      onChange={(e) => setBreakfastTime(e.target.value)}
                      required
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lunch">Lunch Time *</Label>
                    <Input
                      id="lunch"
                      type="time"
                      value={lunchTime}
                      onChange={(e) => setLunchTime(e.target.value)}
                      required
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="dinner">Dinner Time *</Label>
                    <Input
                      id="dinner"
                      type="time"
                      value={dinnerTime}
                      onChange={(e) => setDinnerTime(e.target.value)}
                      required
                      className="mt-2"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={createSubscription.isPending}
                >
                  {createSubscription.isPending
                    ? 'Creating Subscription...'
                    : identity
                    ? 'Confirm Subscription'
                    : 'Sign In to Continue'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}
