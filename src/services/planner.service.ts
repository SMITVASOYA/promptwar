import { Meal, UserPreferences, Substitution, CookingStep } from '../types';
import {
  generateMealPlan,
  generateSubstitutions,
  generateCookingSteps,
  validateUserPreferences
} from '../utils/planner';

export const PlannerService = {
  generateMealPlan(prefs: UserPreferences): { meals: Meal[]; logs: string[] } {
    return generateMealPlan(prefs);
  },

  generateSubstitutions(meals: Meal[], prefs: UserPreferences): Substitution[] {
    return generateSubstitutions(meals, prefs);
  },

  generateCookingSteps(meals: Meal[]): CookingStep[] {
    return generateCookingSteps(meals);
  },

  validatePreferences(prefs: UserPreferences): string[] {
    return validateUserPreferences(prefs);
  }
};
export default PlannerService;
