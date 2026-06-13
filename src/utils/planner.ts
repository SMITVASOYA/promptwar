import { Meal, UserPreferences, Ingredient, Substitution, BudgetResult, CookingStep, SavedPlan } from '../types';
import { RECIPES_DATABASE } from '../data';

/**
 * 1. Checks inputs and generates user-friendly warning messages.
 */
export function validateUserPreferences(prefs: UserPreferences): string[] {
  const warnings: string[] = [];

  if (prefs.peopleCount <= 0) {
    warnings.push('The number of people must be at least 1.');
  }
  if (prefs.peopleCount > 20) {
    warnings.push('The planner works best for family sizes up to 20 people.');
  }
  if (prefs.budget <= 0) {
    warnings.push('Daily budget must be greater than $0.');
  }

  // Check budget feasibility warning thresholds ($3 per person per day is extremely tight, $6 is tight)
  const budgetPerPerson = prefs.budget / (prefs.peopleCount || 1);
  if (budgetPerPerson < 4) {
    warnings.push(`A budget of $${budgetPerPerson.toFixed(2)} per person is very tight. Consider adding pantry staples to reduce costs.`);
  }

  // Conflicting choices
  if (prefs.dietPreference === 'vegan' && prefs.allergies.includes('soy')) {
    warnings.push('Being Vegan and Soy-allergic can limit protein options (many soy alternatives are used). We will prioritize soy-free vegan options where possible.');
  }

  if (prefs.cookingTime < 15) {
    warnings.push('A maximum cooking time of less than 15 minutes is extremely fast. We will prioritize cold salads, smoothies, and quick reheats.');
  }

  return warnings;
}

/**
 * 2. Compares if an ingredient matches items in the user's pantry (case-insensitive, partial matching)
 */
export function matchesPantry(ingredientName: string, pantry: { name: string }[]): boolean {
  const target = ingredientName.toLowerCase().replace(/s$/, ''); // singularize loosely
  return pantry.some(p => {
    const pName = p.name.toLowerCase().replace(/s$/, '');
    return target.includes(pName) || pName.includes(target);
  });
}

/**
 * 3. Filters and selects the best breakfast, lunch, and dinner options based on preferences.
 * Implements fallback mechanisms so we never return an empty plan.
 */
export function generateMealPlan(prefs: UserPreferences): { meals: Meal[]; logs: string[] } {
  const logs: string[] = [];
  
  // Create a clean diet resolver
  const fitsDiet = (meal: Meal, diet: string): boolean => {
    if (diet === 'none') return true;
    if (diet === 'vegan') return meal.dietType === 'vegan';
    if (diet === 'vegetarian') return meal.dietType === 'vegetarian' || meal.dietType === 'vegan';
    if (diet === 'keto') return meal.dietType === 'keto';
    if (diet === 'gluten-free') return !meal.allergens.includes('gluten');
    return true;
  };

  // Filter out meals containing specified allergens
  const fitsAllergies = (meal: Meal, userAllergies: string[]): boolean => {
    if (userAllergies.length === 0 || userAllergies.includes('none')) return true;
    return !meal.allergens.some(allergen => userAllergies.includes(allergen.toLowerCase()));
  };

  // Step A: Full Filter
  let available = RECIPES_DATABASE.filter(m => fitsDiet(m, prefs.dietPreference) && fitsAllergies(m, prefs.allergies));
  logs.push(`Filtered recipe bank down to ${available.length} recipes fitting diet (${prefs.dietPreference}) and allergies (${prefs.allergies.join(', ') || 'none'}).`);

  // Step B: Filter by equipment if user specified preferred equipment
  if (prefs.equipment && prefs.equipment.length > 0) {
    const withEquipment = available.filter(m => 
      m.equipmentUsed.length === 0 || m.equipmentUsed.some(eq => prefs.equipment.includes(eq))
    );
    if (withEquipment.length > 0) {
      available = withEquipment;
      logs.push(`Matched available kitchen equipment: ${prefs.equipment.join(', ')}.`);
    } else {
      logs.push('Could not strictly match available equipment without leaving meals blank. Relaxing equipment filter.');
    }
  }

  // Step C: Filter by Cuisine if specified (and not 'all')
  if (prefs.cuisinePreference && prefs.cuisinePreference !== 'all') {
    const withCuisine = available.filter(m => m.cuisine === prefs.cuisinePreference);
    if (withCuisine.length > 0) {
      available = withCuisine;
      logs.push(`Filtered by preferred cuisine: ${prefs.cuisinePreference}.`);
    } else {
      logs.push(`No absolute matches for cuisine (${prefs.cuisinePreference}) within dietary restrictions. Relaxing cuisine filter.`);
    }
  }

  // Separate into Breakfast, Lunch, Dinner
  let breakfasts = available.filter(m => m.type === 'breakfast');
  let lunches = available.filter(m => m.type === 'lunch');
  let dinners = available.filter(m => m.type === 'dinner');

  // Fallbacks: If some categories are empty, pull from full database with relaxed diet constraints
  if (breakfasts.length === 0) {
    logs.push('No breakfasts fit strict settings. Falling back to simple breakfasts.');
    breakfasts = RECIPES_DATABASE.filter(m => m.type === 'breakfast' && fitsAllergies(m, prefs.allergies));
  }
  if (lunches.length === 0) {
    logs.push('No lunches fit strict settings. Falling back to simple lunches.');
    lunches = RECIPES_DATABASE.filter(m => m.type === 'lunch' && fitsAllergies(m, prefs.allergies));
  }
  if (dinners.length === 0) {
    logs.push('No dinners fit strict settings. Falling back to simple dinners.');
    dinners = RECIPES_DATABASE.filter(m => m.type === 'dinner' && fitsAllergies(m, prefs.allergies));
  }

  // Fallback to absolute basics if STILL empty (guarantees we always return a meal plan)
  if (breakfasts.length === 0) breakfasts = [RECIPES_DATABASE[0]];
  if (lunches.length === 0) lunches = [RECIPES_DATABASE[6]]; // Medi Chickpea Salad
  if (dinners.length === 0) dinners = [RECIPES_DATABASE[13]]; // Black bean tacos

  // Select the absolute best matches!
  // To make it fun, let's select a meal that matches cookingTime if possible, or just default to the first one
  const budgetPerPerson = prefs.budget / prefs.peopleCount;
  
  // Sort breakfast by cookTime (if user wants quick, pick lowest cookTime)
  const selectedBreakfast = [...breakfasts].sort((a, b) => a.cookTime - b.cookTime)[0];
  const selectedLunch = [...lunches].sort((a, b) => a.cookTime - b.cookTime)[0];
  
  let selectedDinner: Meal;

  // Handle Leftovers preference!
  if (prefs.leftoversPreference === 'cook-less') {
    logs.push('Leftovers optimized: Reusing lunch for dinner to minimize preparation and save active cooking time.');
    // Create a modified dinner copy of the lunch meal
    selectedDinner = {
      ...selectedLunch,
      id: `${selectedLunch.id}_leftover`,
      type: 'dinner',
      title: `${selectedLunch.title} (Leftover Portion)`,
      description: `Double-portion prepared during lunch, enjoyed as a zero-effort warm leftover for dinner.`,
      prepTime: 0,
      cookTime: 2, // Just quick reheat
      instructions: [
        'Retrieve the second portion of the meal stored during lunchtime.',
        'Place on a plate or bowl and reheat in a pan, oven, or microwave for 1-2 minutes until thoroughly warm.',
        'Garnish with Any remaining condiments and enjoy!'
      ]
    };
  } else {
    // Normal separate dinner
    selectedDinner = [...dinners].sort((a, b) => a.cookTime - b.cookTime)[0];
  }

  return {
    meals: [selectedBreakfast, selectedLunch, selectedDinner],
    logs
  };
}

/**
 * 4. Combines, aggregates, scales, and checks ingredients against pantry items.
 */
export function convertMealsToGroceryList(meals: Meal[], prefs: UserPreferences): Ingredient[] {
  const mergedMap = new Map<string, Ingredient>();

  meals.forEach(meal => {
    // Leftover meals do not require additional groceries (their ingredients are already in lunch)
    if (meal.id.endsWith('_leftover')) return;

    meal.ingredients.forEach(ing => {
      // Scale quantities and costs by peopleCount
      const scaledQty = ing.quantity * prefs.peopleCount;
      const scaledCost = (ing.quantity * ing.estimatedCostPerUnit) * prefs.peopleCount;

      const key = ing.name.toLowerCase().trim();
      const existing = mergedMap.get(key);

      if (existing) {
        existing.quantity += scaledQty;
        // Total cost sum
        existing.estimatedCostPerUnit = (existing.quantity > 0) 
          ? (existing.estimatedCostPerUnit * (existing.quantity - scaledQty) + scaledCost) / existing.quantity 
          : ing.estimatedCostPerUnit;
      } else {
        const isMatch = matchesPantry(ing.name, prefs.pantryItems);
        mergedMap.set(key, {
          ...ing,
          // Generate realistic random unique IDs for the grocery list so edits work nicely
          id: `grocery_${ing.id}_${Math.random().toString(36).substr(2, 5)}`,
          quantity: scaledQty,
          isPantryMatch: isMatch
        });
      }
    });
  });

  return Array.from(mergedMap.values());
}

/**
 * 5. Compares estimated grocery shopping list against budget, handles pantry savings.
 */
export function calculateBudgetStatus(groceryList: Ingredient[], prefs: UserPreferences): BudgetResult {
  let totalCost = 0;
  let pantrySavings = 0;

  groceryList.forEach(item => {
    const rawCost = item.quantity * item.estimatedCostPerUnit;
    if (item.isPantryMatch) {
      pantrySavings += rawCost;
    } else {
      totalCost += rawCost;
    }
  });

  const difference = prefs.budget - totalCost;
  let status: 'within-budget' | 'over-budget' | 'not-feasible' = 'within-budget';

  if (difference < -10) {
    status = 'over-budget';
  } else if (difference < 0) {
    status = 'within-budget'; // soft grace range
  }
  
  if (prefs.budget < 5 * prefs.peopleCount) {
    status = 'not-feasible';
  }

  let breakdownText = `Estimated shopping cost is $${totalCost.toFixed(2)} for ${prefs.peopleCount} people ($${(totalCost / prefs.peopleCount).toFixed(2)}/person). `;
  if (pantrySavings > 0) {
    breakdownText += `By matching your pantry, you saved an estimated $${pantrySavings.toFixed(2)}!`;
  } else {
    breakdownText += `No existing pantry matches were detected for this ingredient list.`;
  }

  let suggestion = 'You are perfectly within your budget. Smooth sailing!';
  if (status === 'over-budget') {
    suggestion = `You are exceeding your budget by $${Math.abs(difference).toFixed(2)}. Try adjusting expensive items (like Salmon or fresh berries) with cheaper substitutions shown in the Substitutions tab.`;
  } else if (status === 'not-feasible') {
    suggestion = `Your budget is extremely low for a group of ${prefs.peopleCount}. Replace premium proteins with beans/tofu, buy frozen produce, or mark more items as owned in your pantry.`;
  }

  return {
    budgetLimit: prefs.budget,
    estimatedTotal: totalCost,
    difference,
    status,
    breakdownText,
    suggestion
  };
}

/**
 * 6. Generates smart food/ingredient substitutions based on cost & diet constraints.
 */
export function generateSubstitutions(meals: Meal[], prefs: UserPreferences): Substitution[] {
  const substitutions: Substitution[] = [];

  // Flat scan of ingredients
  meals.forEach(meal => {
    meal.ingredients.forEach(ing => {
      const name = ing.name.toLowerCase();

      // Premium visual subst
      if (name.includes('salmon filet')) {
        substitutions.push({
          id: `sub_${ing.id}_1`,
          originalName: ing.name,
          substituteName: 'Firm Tofu blocks',
          reason: 'Save over 80% cost! Excellent vegetarian and heart-healthy alternative.',
          costDifferenceUSD: -2.30,
          category: 'Meat/Protein alternative'
        });
        substitutions.push({
          id: `sub_${ing.id}_2`,
          originalName: ing.name,
          substituteName: 'Canned Premium White Tuna',
          reason: 'High protein option while saving over 60% of fresh fish cost.',
          costDifferenceUSD: -1.50,
          category: 'Meat/Protein alternative'
        });
      }

      if (name.includes('fresh berries') || name.includes('sweet berries')) {
        substitutions.push({
          id: `sub_${ing.id}_berries`,
          originalName: ing.name,
          substituteName: 'Frozen Mixed Berries',
          reason: 'Frozen berries keep perfectly, cost 60% less, and are ideal for oatmeal/smoothies.',
          costDifferenceUSD: -0.65,
          category: 'Produce alternative'
        });
      }

      if (name.includes('almond milk') || name.includes('almond bowl')) {
        substitutions.push({
          id: `sub_${ing.id}_milk`,
          originalName: ing.name,
          substituteName: 'Whole Milk / Oat Milk',
          reason: 'Higher calorie density and usually cheaper in bulk standard gallons.',
          costDifferenceUSD: -0.10,
          category: 'Dairy alternative'
        });
      }

      if (name.includes('spinach') && prefs.budget < 15) {
        substitutions.push({
          id: `sub_${ing.id}_spinach`,
          originalName: ing.name,
          substituteName: 'Frozen Spinach or Kale sleeves',
          reason: 'Dramatically cheaper than fresh pre-washed baby spinach bags.',
          costDifferenceUSD: -0.40,
          category: 'Produce alternative'
        });
      }

      // Allergy substitutions
      if (prefs.allergies.includes('dairy') && name.includes('cheese') || name.includes('mozzarella') || name.includes('butter')) {
        substitutions.push({
          id: `sub_${ing.id}_dairy`,
          originalName: ing.name,
          substituteName: 'Vegan Dairy-free Cheese / Olive Oil',
          reason: 'Enables lactose & allergen free compatibility with exact texture matches.',
          costDifferenceUSD: 0.15,
          category: 'Allergy-Safe option'
        });
      }

      if (prefs.allergies.includes('gluten') && name.includes('bread') || name.includes('spaghetti') || name.includes('tortilla')) {
        substitutions.push({
          id: `sub_${ing.id}_gf`,
          originalName: ing.name,
          substituteName: 'Gluten-Free Rice Noodles / Corn Tortillas',
          reason: 'Allergen safety for those with celiac or gluten sensitivities matching similar cook profiles.',
          costDifferenceUSD: 0.20,
          category: 'Allergy-Safe option'
        });
      }
    });
  });

  return substitutions;
}

/**
 * 7. Interleaves and compiles all recipe instructions into a singular structured Cooking To-Do list.
 */
export function generateCookingSteps(meals: Meal[]): CookingStep[] {
  const steps: CookingStep[] = [];
  let index = 1;

  meals.forEach(meal => {
    meal.instructions.forEach((inst, stepIdx) => {
      // Deduce if it is a prep step
      const lower = inst.toLowerCase();
      const isPrep = lower.includes('wash') || lower.includes('chop') || lower.includes('dice') || lower.includes('slice') || lower.includes('preheat') || lower.includes('drain');

      // Guestimate step duration
      let time = 3;
      if (lower.includes('bake') || lower.includes('roast')) time = meal.cookTime;
      else if (lower.includes('simmer')) time = 10;
      else if (lower.includes('boil')) time = 8;
      else if (isPrep) time = 2;

      steps.push({
        id: `step_${meal.id}_${stepIdx}`,
        stepNumber: index++,
        mealId: meal.id,
        mealTitle: meal.title,
        mealType: meal.type,
        instruction: inst,
        timeInMins: time,
        isPrep,
        isCompleted: false
      });
    });
  });

  return steps;
}
