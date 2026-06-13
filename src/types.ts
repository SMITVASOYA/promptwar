/**
 * Data structures for the Cooking To-Do List Planner
 * Handles preferences, meal plans, ingredients, substitutions, budget analysis, and persistence.
 */

export interface PantryItem {
  id: string;
  name: string;
  quantity?: number;
  unit?: string;
}

export interface UserPreferences {
  peopleCount: number;
  dietPreference: string; // 'none' | 'vegetarian' | 'vegan' | 'keto' | 'gluten-free'
  allergies: string[]; // 'nuts' | 'dairy' | 'seafood' | 'soy' | 'eggs' | 'none'
  cuisinePreference: string; // 'all' | 'italian' | 'mexican' | 'asian' | 'american' | 'mediterranean'
  budget: number; // Daily budget in dollars
  cookingTime: number; // Max total active cooking time in minutes (e.g., 30, 60, 90)
  pantryItems: PantryItem[]; // Pre-existing raw ingredients the user has
  equipment: string[]; // 'oven' | 'microwave' | 'stove' | 'blender' | 'air-fryer'
  leftoversPreference: 'cook-less' | 'fresh-meals'; // leftovers are cheaper and take less cooking time
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
}

export interface Ingredient {
  id: string;
  name: string;
  quantity: number; // numeric raw quantity
  unit: string; // e.g. 'g', 'ml', 'pcs', 'tbsp', 'cups'
  category: 'Produce' | 'Pantry/Dry' | 'Dairy/Cold' | 'Meat/Seafood' | 'Spices/Baking' | 'Other';
  estimatedCostPerUnit: number; // Cost in USD for 1 unit (e.g. $0.50 per cup)
  isPantryMatch?: boolean; // True if matches items in user pantry
}

export interface Meal {
  id: string;
  type: 'breakfast' | 'lunch' | 'dinner';
  title: string;
  description: string;
  ingredients: Ingredient[];
  prepTime: number; // in mins
  cookTime: number; // in mins
  instructions: string[]; // Step instructions (raw)
  equipmentUsed: string[]; // Equipment needed
  dietType: string; // 'none' | 'vegetarian' | 'vegan' | 'keto' | 'gluten-free'
  allergens: string[]; // Allergens this meal CONTAINS (e.g., 'nuts', 'dairy', 'seafood', 'soy', 'eggs', 'gluten')
  cuisine: string; // 'italian' | 'mexican' | 'asian' | 'american' | 'mediterranean'
  isLeftoverOptimized?: boolean; // Can be prepared faster or uses less active time
}

export interface Substitution {
  id: string;
  originalName: string;
  substituteName: string;
  reason: string; // 'diet-safe' | 'cheaper' | 'pantry-based' | 'allergen-free'
  costDifferenceUSD: number; // negative is savings, positive is extra
  category: string;
}

export interface BudgetResult {
  budgetLimit: number;
  estimatedTotal: number;
  difference: number; // budgetLimit - estimatedTotal
  status: 'within-budget' | 'over-budget' | 'not-feasible';
  breakdownText: string;
  suggestion: string;
}

export interface CookingStep {
  id: string;
  stepNumber: number;
  mealId: string;
  mealTitle: string;
  mealType: 'breakfast' | 'lunch' | 'dinner';
  instruction: string;
  timeInMins: number;
  isPrep: boolean;
  dependsOnStepId?: string;
  isCompleted?: boolean;
}

export interface SavedPlan {
  id: string;
  name: string;
  dateStr: string;
  preferences: UserPreferences;
  meals: Meal[];
  substitutions: Substitution[];
}
