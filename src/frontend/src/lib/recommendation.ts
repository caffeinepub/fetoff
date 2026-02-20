export interface RecommendedPlan {
  name: string;
  description: string;
}

export function getRecommendedPlan(bmi: number, goal: number, timelineWeeks: number): RecommendedPlan {
  // If BMI ≥ 30 OR (Goal ≥ 8kg AND timeline ≤ 6 weeks) → "The Rapid Melter"
  if (bmi >= 30 || (goal >= 8 && timelineWeeks <= 6)) {
    return {
      name: 'The Rapid Melter',
      description:
        'Based on your profile, we recommend our most aggressive PSMF protocol for rapid, dramatic results. This plan is designed for those who need significant transformation in a short timeframe.',
    };
  }

  // If BMI ≥ 25 OR Goal ≥ 5kg → "Metabolic Switch"
  if (bmi >= 25 || goal >= 5) {
    return {
      name: 'Metabolic Switch',
      description:
        'Your metabolic profile suggests our Keto/Carb Cycling approach will deliver optimal results. This plan balances aggressive fat loss with sustained energy and long-term sustainability.',
    };
  }

  // Otherwise → "Executive Balanced"
  return {
    name: 'Executive Balanced',
    description:
      'Perfect for your goals. Our Executive Balanced plan provides portion-controlled, office-friendly meals that fit seamlessly into your professional lifestyle while delivering consistent results.',
  };
}
