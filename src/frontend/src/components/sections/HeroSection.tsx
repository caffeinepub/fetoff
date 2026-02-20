import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-white overflow-hidden">
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-block px-4 py-2 bg-gray-100 rounded-full border border-gray-200">
            <span className="text-gray-700 text-sm font-medium">
              Science-Backed Weight Loss
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif text-gray-900 leading-tight">
            Transform Your Body with{' '}
            <span className="text-gray-600 italic">Precision Nutrition</span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Macro-tracked meals delivered fresh to your door. No guesswork, no cooking, just results.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={() => navigate({ to: '/calculator' })}
              className="gap-2"
            >
              Get Started <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate({ to: '/plans' })}
            >
              View Plans
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
