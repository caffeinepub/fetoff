export interface CalculatorInput {
  age: number;
  weight: number;
  height: number;
  gender: 'Male' | 'Female';
  activityLevel: string;
  goal: number;
}

export interface CalculatorResults {
  bmi: number;
  bmiCategory: string;
  bmr: number;
  tdee: number;
  targetCalories: number;
  idealWeight: number;
  proteinGrams: number;
  waterLiters: number;
  macros: {
    protein: number;
    carbs: number;
    fats: number;
  };
  timelineWeeks: number;
  goal: number;
}

const ACTIVITY_FACTORS: Record<string, number> = {
  'Sedentary': 1.2,
  'Lightly Active': 1.375,
  'Moderately Active': 1.55,
  'Very Active': 1.725,
};

export function calculateMetrics(input: CalculatorInput): CalculatorResults {
  const heightInMeters = input.height / 100;

  const bmi = input.weight / (heightInMeters * heightInMeters);

  let bmiCategory = 'Normal';
  if (bmi < 18.5) bmiCategory = 'Underweight';
  else if (bmi >= 25 && bmi < 30) bmiCategory = 'Overweight';
  else if (bmi >= 30) bmiCategory = 'Obese';

  let bmr: number;
  if (input.gender === 'Male') {
    bmr = 10 * input.weight + 6.25 * input.height - 5 * input.age + 5;
  } else {
    bmr = 10 * input.weight + 6.25 * input.height - 5 * input.age - 161;
  }

  const activityFactor = ACTIVITY_FACTORS[input.activityLevel] || 1.2;
  const tdee = bmr * activityFactor;

  const targetCalories = Math.max(tdee - 500, 1200);

  const idealWeight = 22 * (heightInMeters * heightInMeters);

  const proteinGrams = Math.round(input.weight * 1.8);

  const waterLiters = input.weight / 20;

  const proteinCalories = proteinGrams * 4;
  const fatsGrams = Math.round((targetCalories * 0.3) / 9);
  const fatsCalories = fatsGrams * 9;
  const carbsGrams = Math.round((targetCalories - proteinCalories - fatsCalories) / 4);

  const timelineWeeks = Math.ceil(input.goal / 0.7);

  return {
    bmi,
    bmiCategory,
    bmr,
    tdee,
    targetCalories,
    idealWeight,
    proteinGrams,
    waterLiters,
    macros: {
      protein: proteinGrams,
      carbs: carbsGrams,
      fats: fatsGrams,
    },
    timelineWeeks,
    goal: input.goal,
  };
}
