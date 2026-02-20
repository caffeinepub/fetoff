import { useState } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { CalculatorForm } from '@/components/calculator/CalculatorForm';
import { ResultsPanel } from '@/components/calculator/ResultsPanel';
import type { CalculatorResults } from '@/lib/calculator';

const features = [
  { icon: '📊', text: 'Real-Time BMI & BMR' },
  { icon: '🔥', text: 'TDEE Calculation' },
  { icon: '💎', text: 'Macro Blueprint' },
  { icon: '🎯', text: 'Plan Recommendation' },
];

export function CalculatorSection() {
  const [results, setResults] = useState<CalculatorResults | null>(null);

  return (
    <section id="calculator" className="py-24 scroll-mt-24 bg-deep-black/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal>
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif text-cream mb-4">
                  Discover Your{' '}
                  <span className="text-antique-gold italic">Metabolic Truth</span>
                </h2>
                <p className="text-cream/70 text-lg leading-relaxed">
                  Our advanced calculator instantly analyzes your body metrics to calculate BMI, BMR,
                  and TDEE, then builds a personalized nutrition blueprint tailored to your fat-loss
                  goals.
                </p>
              </div>

              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-2xl">{feature.icon}</span>
                    <span className="text-cream/80">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div>
              <CalculatorForm onResults={setResults} />
            </div>
          </Reveal>
        </div>

        <div id="results" className="scroll-mt-24">
          {results && (
            <Reveal delay={0.3}>
              <div className="mt-16">
                <ResultsPanel results={results} />
              </div>
            </Reveal>
          )}
          {!results && (
            <div className="mt-16 text-center">
              <p className="text-cream/50 text-sm italic">
                Complete the form above to see your personalized results
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
