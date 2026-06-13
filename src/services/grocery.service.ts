import { Meal, UserPreferences, Ingredient } from '../types';
import { convertMealsToGroceryList } from '../utils/planner';

export const GroceryService = {
  calculateGroceryList(meals: Meal[], prefs: UserPreferences): Ingredient[] {
    return convertMealsToGroceryList(meals, prefs);
  }
};
export default GroceryService;
