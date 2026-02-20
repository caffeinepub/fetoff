import { useState } from 'react';
import { CalculatorForm } from '@/components/calculator/CalculatorForm';
import { ResultsPanel } from '@/components/calculator/ResultsPanel';
import type { CalculatorResults } from '@/lib/calculator';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export default function CalculatorPage() {
  const [results, setResults] = useState<CalculatorResults | null>(null);
  const { identity } = useInternetIdentity();

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-4">
              Health Calculator
            </h1>
            <p className="text-gray-600 text-lg">
              Get personalized insights based on your profile
            </p>
          </div>

          {!identity && (
            <Alert className="mb-8 bg-gray-50 border-gray-200">
              <Info className="h-4 w-4 text-gray-600" />
              <AlertDescription className="text-gray-700">
                You can use the calculator without logging in. To save your results and subscribe to a plan, please sign in.
              </AlertDescription>
            </Alert>
          )}

          <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
            <CalculatorForm onResults={setResults} />
          </div>

          {results && (
            <div id="results" className="scroll-mt-24">
              <ResultsPanel results={results} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
