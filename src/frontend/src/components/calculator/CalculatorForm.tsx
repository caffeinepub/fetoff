import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { calculateMetrics, type CalculatorResults } from '@/lib/calculator';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { useSaveCallerUserProfile } from '@/hooks/useQueries';
import { toast } from 'sonner';

interface FormData {
  age: string;
  weight: string;
  height: string;
  gender: string;
  activityLevel: string;
  goal: string;
}

interface CalculatorFormProps {
  onResults: (results: CalculatorResults) => void;
}

export function CalculatorForm({ onResults }: CalculatorFormProps) {
  const { identity } = useInternetIdentity();
  const saveProfile = useSaveCallerUserProfile();

  const [formData, setFormData] = useState<FormData>({
    age: '',
    weight: '',
    height: '',
    gender: '',
    activityLevel: '',
    goal: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (
      !formData.age ||
      !formData.weight ||
      !formData.height ||
      !formData.gender ||
      !formData.activityLevel ||
      !formData.goal
    ) {
      setError('Please fill in all required fields');
      return;
    }

    const age = parseInt(formData.age);
    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height);
    const goal = parseFloat(formData.goal);

    if (age < 18 || age > 80) {
      setError('Age must be between 18 and 80');
      return;
    }
    if (weight < 30 || weight > 200) {
      setError('Weight must be between 30 and 200 kg');
      return;
    }
    if (height < 100 || height > 230) {
      setError('Height must be between 100 and 230 cm');
      return;
    }
    if (goal < 1 || goal > 80) {
      setError('Goal must be between 1 and 80 kg');
      return;
    }

    setIsProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 800));

    const results = calculateMetrics({
      age,
      weight,
      height,
      gender: formData.gender as 'Male' | 'Female',
      activityLevel: formData.activityLevel,
      goal,
    });

    if (identity) {
      try {
        await saveProfile.mutateAsync({
          bmi: results.bmi,
          bmr: results.bmr,
          tdee: results.tdee,
          metabolicAge: BigInt(Math.round(age + (results.bmi - 22) * 0.5)),
        });
        toast.success('Profile saved successfully');
      } catch (err: any) {
        console.error('Failed to save profile:', err);
      }
    }

    setIsProcessing(false);
    onResults(results);

    setTimeout(() => {
      const resultsElement = document.getElementById('results');
      if (resultsElement) {
        resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800">
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="age">Age *</Label>
          <Input
            id="age"
            type="number"
            placeholder="18-80"
            min="18"
            max="80"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="weight">Weight (kg) *</Label>
          <Input
            id="weight"
            type="number"
            placeholder="30-200"
            min="30"
            max="200"
            step="0.1"
            value={formData.weight}
            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="height">Height (cm) *</Label>
          <Input
            id="height"
            type="number"
            placeholder="100-230"
            min="100"
            max="230"
            value={formData.height}
            onChange={(e) => setFormData({ ...formData, height: e.target.value })}
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="gender">Gender *</Label>
          <Select value={formData.gender} onValueChange={(v) => setFormData({ ...formData, gender: v })}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="activity">Activity Level *</Label>
          <Select
            value={formData.activityLevel}
            onValueChange={(v) => setFormData({ ...formData, activityLevel: v })}
          >
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="Select activity level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Sedentary">Sedentary (Desk Job)</SelectItem>
              <SelectItem value="Lightly Active">Lightly Active (1-3 days)</SelectItem>
              <SelectItem value="Moderately Active">Moderately Active (3-5 days)</SelectItem>
              <SelectItem value="Very Active">Very Active (6-7 days)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="goal">Goal (kg to lose) *</Label>
          <Input
            id="goal"
            type="number"
            placeholder="1-80"
            min="1"
            max="80"
            step="0.1"
            value={formData.goal}
            onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
            className="mt-2"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isProcessing}
        className="w-full"
        size="lg"
      >
        {isProcessing ? 'Analyzing Your Profile...' : 'Calculate My Metrics'}
      </Button>
    </form>
  );
}
