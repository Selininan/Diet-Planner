import type { UserProfile, Macros, ActivityLevel, Goal } from '../types';

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

const GOAL_ADJUSTMENTS: Record<Goal, number> = {
  lose: -500,
  maintain: 0,
  gain: 300,
};

export function calcBMR(profile: UserProfile): number {
  // Mifflin-St Jeor
  const base = 10 * profile.weightKg + 6.25 * profile.heightCm - 5 * profile.age;
  return profile.gender === 'male' ? base + 5 : base - 161;
}

export function calcTDEE(profile: UserProfile): number {
  return calcBMR(profile) * ACTIVITY_MULTIPLIERS[profile.activityLevel];
}

export function calcTargetMacros(profile: UserProfile): Macros {
  const tdee = calcTDEE(profile);
  const targetCalories = Math.round(tdee + GOAL_ADJUSTMENTS[profile.goal]);

  // Protein: 2g/kg, Fat: 25% of calories, rest carbs
  const proteinG = Math.round(profile.weightKg * 2);
  const fatG = Math.round((targetCalories * 0.25) / 9);
  const carbsG = Math.round((targetCalories - proteinG * 4 - fatG * 9) / 4);

  return { calories: targetCalories, proteinG, carbsG, fatG };
}

export function sumMacros(entries: { calories: number; proteinG: number; carbsG: number; fatG: number }[]): Macros {
  return entries.reduce(
    (acc, e) => ({
      calories: acc.calories + e.calories,
      proteinG: acc.proteinG + e.proteinG,
      carbsG: acc.carbsG + e.carbsG,
      fatG: acc.fatG + e.fatG,
    }),
    { calories: 0, proteinG: 0, carbsG: 0, fatG: 0 }
  );
}

export function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}
