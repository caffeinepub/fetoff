import { useState } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'The Rapid Melter',
    subtitle: 'PSMF Protocol',
    description: 'Extreme results in 2–4 weeks',
    weeklyPrice: 3499,
    monthlyPrice: 10499,
    features: [
      '3 High-Protein Meals/Day',
      'Detox Morning Tea',
      'Weekly Macro Report',
      'Free Home Delivery',
      'WhatsApp Support',
    ],
    featured: false,
  },
  {
    name: 'Metabolic Switch',
    subtitle: 'Keto / Carb Cycling',
    description: 'Sustainable fat loss + energy',
    weeklyPrice: 4999,
    monthlyPrice: 14999,
    features: [
      '3 Keto-Optimized Meals/Day',
      'Healthy Snack Pack',
      'Weekly Progress Tracking',
      'Priority Delivery',
      'Nutritionist Consultation',
      'QR Meal Nutrition Scan',
    ],
    featured: true,
  },
  {
    name: 'Executive Balanced',
    subtitle: 'Portion Control',
    description: 'Office-friendly, ghar jaisa',
    weeklyPrice: 3999,
    monthlyPrice: 11999,
    features: [
      '3 Balanced Meals/Day',
      'Office Lunch Box Delivery',
      'Calorie Card Every Meal',
      'Free Home Delivery',
      'Weekend Menu Variety',
    ],
    featured: false,
  },
];

export function PricingSection() {
  const [isMonthly, setIsMonthly] = useState(false);

  return (
    <section id="pricing" className="py-24 scroll-mt-24">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif text-cream mb-4">
              Choose Your <span className="text-antique-gold italic">Transformation</span>
            </h2>
            <p className="text-cream/70 text-lg mb-8">
              Select the plan that fits your lifestyle and goals
            </p>

            <div className="flex items-center justify-center gap-4">
              <Label htmlFor="pricing-toggle" className={`text-lg ${!isMonthly ? 'text-antique-gold' : 'text-cream/60'}`}>
                Weekly
              </Label>
              <Switch
                id="pricing-toggle"
                checked={isMonthly}
                onCheckedChange={setIsMonthly}
              />
              <Label htmlFor="pricing-toggle" className={`text-lg ${isMonthly ? 'text-antique-gold' : 'text-cream/60'}`}>
                Monthly <span className="text-sm text-antique-gold/80">(25% off)</span>
              </Label>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <div
                className={`relative pricing-card rounded-lg border p-8 transition-all duration-300 ${
                  plan.featured
                    ? 'border-antique-gold bg-gradient-to-br from-antique-gold/10 to-deep-black/50 transform -translate-y-4 shadow-2xl shadow-antique-gold/20'
                    : 'border-antique-gold/20 bg-deep-black/30 hover:border-antique-gold/40'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="px-4 py-1 bg-antique-gold text-deep-black text-sm font-semibold rounded-full">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-serif text-antique-gold mb-1">{plan.name}</h3>
                  <p className="text-cream/60 text-sm mb-2">{plan.subtitle}</p>
                  <p className="text-cream/80 text-sm">{plan.description}</p>
                </div>

                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-cream mb-1">
                    ₹{isMonthly ? plan.monthlyPrice.toLocaleString() : plan.weeklyPrice.toLocaleString()}
                  </div>
                  <p className="text-cream/60 text-sm">{isMonthly ? 'per month' : 'per week'}</p>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-antique-gold flex-shrink-0 mt-0.5" />
                      <span className="text-cream/80 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className={plan.featured ? 'gold-filled-btn w-full' : 'gold-outline-btn w-full'}
                >
                  Get Started
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
