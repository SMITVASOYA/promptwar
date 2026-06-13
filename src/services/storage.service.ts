import { STORAGE_KEYS } from '../constants/storageKeys';
import { APP_STORAGE_VERSION } from '../constants/version';
import { UserPreferences, Meal, SavedPlan, CookingStep } from '../types';

export const StorageService = {
  getAppVersion(): number {
    const v = localStorage.getItem('cooking_planner_version');
    return v ? parseInt(v, 10) : 0;
  },

  setAppVersion(version: number): void {
    localStorage.setItem('cooking_planner_version', version.toString());
  },

  initializeStorage(): void {
    try {
      const currentVersion = this.getAppVersion();
      if (currentVersion < APP_STORAGE_VERSION) {
        // Run migration logic if needed in the future
        this.setAppVersion(APP_STORAGE_VERSION);
      }
    } catch (e) {
      console.error('Failed to initialize storage:', e);
    }
  },

  savePreferences(prefs: UserPreferences): void {
    try {
      localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify(prefs));
    } catch (e) {
      console.error('Error saving user preferences to localStorage', e);
    }
  },

  loadPreferences(): UserPreferences | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PREFS);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Error loading user preferences from localStorage', e);
      return null;
    }
  },

  saveMeals(meals: Meal[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.MEALS, JSON.stringify(meals));
    } catch (e) {
      console.error('Error saving meals to localStorage', e);
    }
  },

  loadMeals(): Meal[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MEALS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error loading meals from localStorage', e);
      return [];
    }
  },

  saveSteps(steps: CookingStep[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.STEPS, JSON.stringify(steps));
    } catch (e) {
      console.error('Error saving steps to localStorage', e);
    }
  },

  loadSteps(): CookingStep[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.STEPS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error loading steps from localStorage', e);
      return [];
    }
  },

  saveSavedPlans(plans: SavedPlan[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVES, JSON.stringify(plans));
    } catch (e) {
      console.error('Error saving plans list to localStorage', e);
    }
  },

  loadSavedPlans(): SavedPlan[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SAVES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error loading plans list from localStorage', e);
      return [];
    }
  },

  clearActivePlan(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.MEALS);
      localStorage.removeItem(STORAGE_KEYS.STEPS);
    } catch (e) {
      console.error('Error clearing active plan from localStorage', e);
    }
  }
};
export default StorageService;
