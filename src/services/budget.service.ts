import { Ingredient, UserPreferences, BudgetResult } from '../types';
import { calculateBudgetStatus } from '../utils/planner';

export const BudgetService = {
  calculateBudget(groceryList: Ingredient[], prefs: UserPreferences): BudgetResult {
    return calculateBudgetStatus(groceryList, prefs);
  },

  validateBudgetLimit(budget: number, peopleCount: number): boolean {
    return budget >= 5 * peopleCount;
  }
};
export default BudgetService;
