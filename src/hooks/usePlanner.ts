import { useState, useEffect } from 'react';
import { UserPreferences, Meal, Ingredient, Substitution, BudgetResult, CookingStep, SavedPlan } from '../types';
import StorageService from '../services/storage.service';
import PlannerService from '../services/planner.service';
import GroceryService from '../services/grocery.service';
import BudgetService from '../services/budget.service';

const DEFAULT_PREFERENCES: UserPreferences = {
  peopleCount: 2,
  dietPreference: 'none',
  allergies: ['none'],
  cuisinePreference: 'all',
  budget: 45,
  cookingTime: 45,
  pantryItems: [
    { id: 'staple_1', name: 'Salt' },
    { id: 'staple_2', name: 'Water' },
    { id: 'staple_3', name: 'Black Pepper' }
  ],
  equipment: ['stove', 'microwave'],
  leftoversPreference: 'fresh-meals',
  skillLevel: 'beginner'
};

export function usePlanner() {
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [groceryList, setGroceryList] = useState<Ingredient[]>([]);
  const [budgetResult, setBudgetResult] = useState<BudgetResult | null>(null);
  const [substitutions, setSubstitutions] = useState<Substitution[]>([]);
  const [steps, setSteps] = useState<CookingStep[]>([]);
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  
  // UI Tabs & feedback logs
  const [activeTab, setActiveTab] = useState<'meals' | 'grocery' | 'budget' | 'sub' | 'steps' | 'saved'>('meals');
  const [generationLogs, setGenerationLogs] = useState<string[]>([]);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [notification, setNotification] = useState<{ text: string; type: 'success' | 'info' | 'error' } | null>(null);
  
  // Loading states
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');

  // Toast notifier helper
  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'info') => {
    setNotification({ text, type });
    setTimeout(() => {
      setNotification((prev) => prev?.text === text ? null : prev);
    }, 4000);
  };

  // Setup loader overlay helper
  const withLoader = async (message: string, action: () => void | Promise<void>) => {
    setIsLoading(true);
    setLoadingMessage(message);
    try {
      // Small delay for microinteraction polish
      await new Promise((resolve) => setTimeout(resolve, 600));
      await action();
    } catch (e) {
      console.error(e);
      showToast('Action failed', 'error');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  // Initialize and Hydrate
  useEffect(() => {
    StorageService.initializeStorage();

    const storedPrefs = StorageService.loadPreferences();
    let currentPrefs = DEFAULT_PREFERENCES;
    if (storedPrefs) {
      currentPrefs = storedPrefs;
      setPreferences(storedPrefs);
    }
    setWarnings(PlannerService.validatePreferences(currentPrefs));

    const storedSaves = StorageService.loadSavedPlans();
    setSavedPlans(storedSaves);

    const storedMeals = StorageService.loadMeals();
    if (storedMeals && storedMeals.length > 0) {
      setMeals(storedMeals);
      const storedSteps = StorageService.loadSteps();
      if (storedSteps && storedSteps.length > 0) {
        setSteps(storedSteps);
        
        const groc = GroceryService.calculateGroceryList(storedMeals, currentPrefs);
        setGroceryList(groc);
        setBudgetResult(BudgetService.calculateBudget(groc, currentPrefs));
        setSubstitutions(PlannerService.generateSubstitutions(storedMeals, currentPrefs));
      } else {
        recalculateAll(storedMeals, currentPrefs);
      }
    } else {
      // Hydrate with initial generate-plan on clean loads without overlay
      runNewGenerator(currentPrefs, false);
    }
  }, []);

  // Recalculates dependencies and saves block state to localStorage
  const recalculateAll = (currentMeals: Meal[], currentPrefs: UserPreferences) => {
    const groc = GroceryService.calculateGroceryList(currentMeals, currentPrefs);
    setGroceryList(groc);
    setBudgetResult(BudgetService.calculateBudget(groc, currentPrefs));
    setSubstitutions(PlannerService.generateSubstitutions(currentMeals, currentPrefs));
    
    const plainSteps = PlannerService.generateCookingSteps(currentMeals);
    setSteps(plainSteps);

    StorageService.saveMeals(currentMeals);
    StorageService.saveSteps(plainSteps);
  };

  // Preference configuration change
  const handlePreferencesChange = (newPrefs: UserPreferences) => {
    setPreferences(newPrefs);
    setWarnings(PlannerService.validatePreferences(newPrefs));
    StorageService.savePreferences(newPrefs);
  };

  // New plan generator
  const runNewGenerator = (prefsToUse: UserPreferences = preferences, showLoading = true) => {
    const action = () => {
      const { meals: generatedMeals, logs } = PlannerService.generateMealPlan(prefsToUse);
      setMeals(generatedMeals);
      setGenerationLogs(logs);
      recalculateAll(generatedMeals, prefsToUse);
      showToast('Weekly-grade cooking schedule generated successfully!', 'success');
      setActiveTab('meals');
    };

    if (showLoading) {
      withLoader('Generating Meal Plan...', action);
    } else {
      action();
    }
  };

  const handleUpdateMeal = (mealId: string, updatedMeal: Meal) => {
    const updated = meals.map(m => m.id === mealId ? updatedMeal : m);
    setMeals(updated);
    recalculateAll(updated, preferences);
    showToast('Recipe scaled and updated.', 'success');
  };

  const handleReplaceMeal = (mealId: string, type: 'breakfast' | 'lunch' | 'dinner', recipeBank: Meal[]) => {
    const fitsDiet = (meal: Meal, diet: string): boolean => {
      if (diet === 'none') return true;
      if (diet === 'vegan') return meal.dietType === 'vegan';
      if (diet === 'vegetarian') return meal.dietType === 'vegetarian' || meal.dietType === 'vegan';
      if (diet === 'keto') return meal.dietType === 'keto';
      if (diet === 'gluten-free') return !meal.allergens.includes('gluten');
      return true;
    };
    
    const fitsAllergies = (meal: Meal, userAllergies: string[]): boolean => {
      if (userAllergies.length === 0 || userAllergies.includes('none')) return true;
      return !meal.allergens.some(allergen => userAllergies.includes(allergen.toLowerCase()));
    };

    let bank = recipeBank.filter(m => 
      m.type === type && 
      fitsDiet(m, preferences.dietPreference) && 
      fitsAllergies(m, preferences.allergies)
    );

    if (bank.length <= 1) {
      bank = recipeBank.filter(m => m.type === type && fitsAllergies(m, preferences.allergies));
    }

    if (bank.length > 0) {
      const currentIdx = bank.findIndex(m => m.title === meals.find(am => am.id === mealId)?.title);
      const nextMeal = bank[(currentIdx + 1) % bank.length];
      
      const nextMeals = meals.map(m => m.id === mealId ? { ...nextMeal, id: `${nextMeal.id}_${Date.now()}` } : m);
      setMeals(nextMeals);
      recalculateAll(nextMeals, preferences);
      
      showToast(`Cycled to alternate dish: ${nextMeal.title}`, 'info');
    } else {
      showToast('No alternative matches found within allergy boundaries.', 'info');
    }
  };

  const handleApplySub = (sub: Substitution) => {
    const updatedMeals = meals.map(meal => {
      const hasOriginal = meal.ingredients.some(ing => ing.name.toLowerCase().includes(sub.originalName.toLowerCase()));
      if (!hasOriginal) return meal;

      const updatedIngredients = meal.ingredients.map(ing => {
        if (ing.name.toLowerCase().includes(sub.originalName.toLowerCase())) {
          return {
            ...ing,
            name: sub.substituteName,
            estimatedCostPerUnit: Math.max(0, ing.estimatedCostPerUnit + sub.costDifferenceUSD)
          };
        }
        return ing;
      });

      return {
        ...meal,
        title: meal.title.includes(`with ${sub.substituteName}`) ? meal.title : `${meal.title} (with ${sub.substituteName})`,
        ingredients: updatedIngredients
      };
    });

    setMeals(updatedMeals);
    recalculateAll(updatedMeals, preferences);
    showToast(`Applied swap: ${sub.originalName} replaced with ${sub.substituteName}`, 'success');
  };

  const handleUpdateGroceryItem = (updatedItem: Ingredient) => {
    const nextList = groceryList.map(item => item.id === updatedItem.id ? updatedItem : item);
    setGroceryList(nextList);
    setBudgetResult(BudgetService.calculateBudget(nextList, preferences));
  };

  const handleRemoveGroceryItem = (id: string) => {
    const nextList = groceryList.filter(item => item.id !== id);
    setGroceryList(nextList);
    setBudgetResult(BudgetService.calculateBudget(nextList, preferences));
    showToast('Item removed from shopping list.', 'info');
  };

  const handleToggleStep = (stepId: string) => {
    const nextSteps = steps.map(s => s.id === stepId ? { ...s, isCompleted: !s.isCompleted } : s);
    setSteps(nextSteps);
    StorageService.saveSteps(nextSteps);
  };

  const handleResetSteps = () => {
    const nextSteps = steps.map(s => ({ ...s, isCompleted: false }));
    setSteps(nextSteps);
    StorageService.saveSteps(nextSteps);
    showToast('Cooking checklist cleared.', 'info');
  };

  const handleSaveCurrentPlan = (name: string) => {
    withLoader('Saving Plan...', () => {
      const newSave: SavedPlan = {
        id: `save_${Date.now()}`,
        name: name,
        dateStr: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        preferences,
        meals,
        substitutions
      };

      const nextSaves = [newSave, ...savedPlans];
      setSavedPlans(nextSaves);
      StorageService.saveSavedPlans(nextSaves);
      showToast('Plan Saved Successfully', 'success');
    });
  };

  const handleLoadSavedPlan = (plan: SavedPlan) => {
    withLoader('Loading Saved Plans...', () => {
      setPreferences(plan.preferences);
      setMeals(plan.meals);
      recalculateAll(plan.meals, plan.preferences);
      showToast(`Restored: "${plan.name}"`, 'success');
      setActiveTab('meals');
    });
  };

  const handleDeleteSavedPlan = (id: string) => {
    const nextSaves = savedPlans.filter(p => p.id !== id);
    setSavedPlans(nextSaves);
    StorageService.saveSavedPlans(nextSaves);
    showToast('Plan Deleted', 'info');
  };

  const handleClearAllSaves = () => {
    if (confirm('Are you sure you want to permanently clear all saved plans from local browser storage?')) {
      setSavedPlans([]);
      StorageService.saveSavedPlans([]);
      showToast('Local database cleared.', 'info');
    }
  };

  // Export feature
  const handleExportPlan = () => {
    withLoader('Exporting ...', () => {
      try {
        const payload = {
          preferences,
          meals,
          steps
        };
        const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute('href', dataStr);
        downloadAnchor.setAttribute('download', 'meal-plan.json');
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        showToast('Export Complete', 'success');
      } catch (err) {
        console.error(err);
        showToast('Export failed', 'error');
      }
    });
  };

  // Import feature
  const handleImportPlan = (file: File) => {
    withLoader('Importing ...', () => {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const contents = event.target?.result as string;
          const parsed = JSON.parse(contents);
          
          if (parsed && typeof parsed === 'object') {
            if (parsed.preferences) {
              handlePreferencesChange(parsed.preferences);
            }
            if (parsed.meals && Array.isArray(parsed.meals)) {
              setMeals(parsed.meals);
              StorageService.saveMeals(parsed.meals);
            }
            if (parsed.steps && Array.isArray(parsed.steps)) {
              setSteps(parsed.steps);
              StorageService.saveSteps(parsed.steps);
            }
            
            // Recompute dynamic derived states
            const p = parsed.preferences || preferences;
            const m = parsed.meals || meals;
            recalculateAll(m, p);

            showToast('Import Successful', 'success');
            setActiveTab('meals');
          } else {
            showToast('Invalid file format. Ensure it is a valid meal plan.', 'error');
          }
        } catch (err) {
          console.error(err);
          showToast('Import failed', 'error');
        }
      };
      reader.readAsText(file);
    });
  };

  return {
    preferences,
    meals,
    groceryList,
    budgetResult,
    substitutions,
    steps,
    savedPlans,
    activeTab,
    setActiveTab,
    generationLogs,
    warnings,
    notification,
    isLoading,
    loadingMessage,
    handlePreferencesChange,
    runNewGenerator,
    handleUpdateMeal,
    handleReplaceMeal,
    handleApplySub,
    handleUpdateGroceryItem,
    handleRemoveGroceryItem,
    handleToggleStep,
    handleResetSteps,
    handleSaveCurrentPlan,
    handleLoadSavedPlan,
    handleDeleteSavedPlan,
    handleClearAllSaves,
    handleExportPlan,
    handleImportPlan
  };
}
