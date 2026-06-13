import React, { useState } from 'react';
import { UserPreferences, PantryItem } from '../types';
import { AVAILABLE_ALLERGIES, AVAILABLE_DIETS, AVAILABLE_CUISINES, AVAILABLE_EQUIPMENT } from '../data';
import { Plus, Trash, Users, Clock, DollarSign, ChefHat, Wrench, Sparkles, BookOpen } from 'lucide-react';

interface PreferencesFormProps {
  preferences: UserPreferences;
  onPreferencesChange: (prefs: UserPreferences) => void;
  onGenerate: () => void;
  warnings: string[];
}

export default function PreferencesForm({
  preferences,
  onPreferencesChange,
  onGenerate,
  warnings
}: PreferencesFormProps) {
  const [newPantryName, setNewPantryName] = useState('');

  // Local helper updater
  const updateField = <K extends keyof UserPreferences>(key: K, value: UserPreferences[K]) => {
    onPreferencesChange({
      ...preferences,
      [key]: value
    });
  };

  // Pantry item modifiers
  const addPantryItem = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newPantryName.trim();
    if (!name) return;
    
    // Prevent duplicate additions
    if (preferences.pantryItems.some(item => item.name.toLowerCase() === name.toLowerCase())) {
      setNewPantryName('');
      return;
    }

    const newItem: PantryItem = {
      id: `pantry_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      name: name
    };

    updateField('pantryItems', [...preferences.pantryItems, newItem]);
    setNewPantryName('');
  };

  const removePantryItem = (id: string) => {
    updateField('pantryItems', preferences.pantryItems.filter(item => item.id !== id));
  };

  // Quick preset suggestions for pantry
  const quickPantrySuggestions = ['Olive Oil', 'Garlic', 'Salt', 'Black Pepper', 'Water', 'Butter', 'Jasmine White Rice'];

  const addQuickPantryItem = (name: string) => {
    if (preferences.pantryItems.some(item => item.name.toLowerCase() === name.toLowerCase())) return;
    const newItem: PantryItem = {
      id: `pantry_${Date.now()}`,
      name
    };
    updateField('pantryItems', [...preferences.pantryItems, newItem]);
  };

  // Allergy toggle
  const toggleAllergy = (allergy: string) => {
    if (allergy === 'none') {
      updateField('allergies', ['none']);
      return;
    }
    const current = preferences.allergies.filter(a => a !== 'none');
    if (current.includes(allergy)) {
      const next = current.filter(a => a !== allergy);
      updateField('allergies', next.length === 0 ? ['none'] : next);
    } else {
      updateField('allergies', [...current, allergy]);
    }
  };

  // Equipment toggle
  const toggleEquipment = (eq: string) => {
    if (preferences.equipment.includes(eq)) {
      updateField('equipment', preferences.equipment.filter(item => item !== eq));
    } else {
      updateField('equipment', [...preferences.equipment, eq]);
    }
  };

  return (
    <div id="preferences_section" className="bg-white rounded-2xl border border-gray-100 shadow-xs p-6 md:p-8 space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-display font-semibold text-gray-900 flex items-center gap-2">
          <ChefHat className="text-emerald-500 w-6 h-6" />
          Plan Cooking Goals
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Customize your daily settings. The offline planning engine will instantly match the perfect recipes and calculate exact costs.
        </p>
      </div>

      {/* Warnings Banner */}
      {warnings.length > 0 && (
        <div id="form_warnings_banner" className="bg-amber-50/70 border border-amber-200/60 rounded-xl p-4 space-y-1.5">
          <p className="text-amber-800 text-xs font-semibold uppercase tracking-wider">Adjustment Indicators</p>
          <ul className="list-disc list-inside text-amber-700 text-xs space-y-1">
            {warnings.map((w, idx) => (
              <li key={idx}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Side: General Profile & Budget */}
        <div className="space-y-6">
          {/* People count */}
          <div>
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5 mb-2">
              <Users className="w-4 h-4 text-emerald-500" />
              Number of People
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                id="btn_people_dec"
                onClick={() => updateField('peopleCount', Math.max(1, preferences.peopleCount - 1))}
                className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center font-bold text-gray-600 hover:bg-gray-50 hover:border-gray-300 active:scale-95 transition-all"
              >
                -
              </button>
              <input
                type="number"
                id="input_people_count"
                value={preferences.peopleCount}
                onChange={e => updateField('peopleCount', Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 text-center py-2 text-md font-mono border border-gray-200 rounded-lg text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <button
                type="button"
                id="btn_people_inc"
                onClick={() => updateField('peopleCount', preferences.peopleCount + 1)}
                className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center font-bold text-gray-600 hover:bg-gray-50 hover:border-gray-300 active:scale-95 transition-all"
              >
                +
              </button>
              <span className="text-xs text-gray-400">Controls size-formulas</span>
            </div>
          </div>

          {/* Budget Limit */}
          <div>
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5 mb-2">
              <DollarSign className="w-4 h-4 text-emerald-500" />
              Target Daily Budget (USD)
            </label>
            <div className="relative max-w-xs">
              <span className="absolute left-3 top-2.5 text-gray-400 font-mono text-sm">$</span>
              <input
                type="number"
                id="input_budget"
                value={preferences.budget}
                min={1}
                onChange={e => updateField('budget', Math.max(1, parseFloat(e.target.value) || 1))}
                className="w-full pl-7 pr-3 py-2 text-md font-mono border border-gray-200 rounded-lg text-gray-800 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div className="mt-2 flex justify-between items-center text-xs text-gray-400">
              <span id="label_budget_per_person">Per person: ${(preferences.budget / (preferences.peopleCount || 1)).toFixed(2)}</span>
              <span>Flexible sliding target</span>
            </div>
          </div>

          {/* Maximum Cooking Time */}
          <div>
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5 mb-2">
              <Clock className="w-4 h-4 text-emerald-500" />
              Available Time per Meal (minutes)
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                id="slider_cooking_time"
                min="10"
                max="90"
                step="5"
                value={preferences.cookingTime}
                onChange={e => updateField('cookingTime', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <span className="text-md font-mono font-semibold text-gray-700 min-w-[3.5rem] text-right">
                {preferences.cookingTime}m
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">Filters meals needing longer active preparation</p>
          </div>

          {/* Dietary restriction */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">Diet Profile</label>
            <select
              id="select_diet"
              value={preferences.dietPreference}
              onChange={e => updateField('dietPreference', e.target.value)}
              className="w-full max-w-sm px-3 py-2 border border-gray-200 rounded-lg text-gray-700 bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            >
              {AVAILABLE_DIETS.map(diet => (
                <option key={diet} value={diet}>
                  {diet === 'none' ? 'No restrictions (Standard/Any)' : diet.charAt(0).toUpperCase() + diet.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Cuisine Preference */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">Cuisine Preference</label>
            <select
              id="select_cuisine"
              value={preferences.cuisinePreference}
              onChange={e => updateField('cuisinePreference', e.target.value)}
              className="w-full max-w-sm px-3 py-2 border border-gray-200 rounded-lg text-gray-700 bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
            >
              {AVAILABLE_CUISINES.map(cuisine => (
                <option key={cuisine} value={cuisine}>
                  {cuisine === 'all' ? 'All (Diverse selection)' : cuisine.charAt(0).toUpperCase() + cuisine.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Right Side: Pantry, Equipment, Allergies */}
        <div className="space-y-6">
          {/* Allergies Multi-select */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">Allergies (Exclusions)</label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                id="btn_allergy_none"
                onClick={() => toggleAllergy('none')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                  preferences.allergies.includes('none')
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
              >
                None
              </button>
              {AVAILABLE_ALLERGIES.map(allergy => {
                const isActive = preferences.allergies.includes(allergy);
                return (
                  <button
                    type="button"
                    key={allergy}
                    id={`btn_allergy_${allergy}`}
                    onClick={() => toggleAllergy(allergy)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all ${
                      isActive
                        ? 'bg-rose-50 text-rose-700 border-rose-300'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    No {allergy.charAt(0).toUpperCase() + allergy.slice(1)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kitchen Equipment List */}
          <div>
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-1.5 mb-2">
              <Wrench className="w-4 h-4 text-emerald-500" />
              Available Kitchen Equipment
            </label>
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_EQUIPMENT.map(eq => {
                const isSelected = preferences.equipment.includes(eq);
                return (
                  <button
                    type="button"
                    key={eq}
                    id={`btn_equipment_${eq}`}
                    onClick={() => toggleEquipment(eq)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-all flex items-center gap-1 ${
                      isSelected
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <span>{eq.charAt(0).toUpperCase() + eq.slice(1)}</span>
                    {isSelected && <span className="text-xs">✓</span>}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-gray-400 mt-1">If blank, standard stove is assumed as fallback.</p>
          </div>

          {/* Leftovers and Skill Level */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1.5 font-sans">Leftovers Strategy</label>
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  id="btn_leftovers_less"
                  onClick={() => updateField('leftoversPreference', 'cook-less')}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-all ${
                    preferences.leftoversPreference === 'cook-less'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  🌱 Cook Less (Leftovers)
                </button>
                <button
                  type="button"
                  id="btn_leftovers_fresh"
                  onClick={() => updateField('leftoversPreference', 'fresh-meals')}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-all ${
                    preferences.leftoversPreference === 'fresh-meals'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  🍳 Fresh Meals Everytime
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1.5 font-sans">Cooking Skill</label>
              <div className="flex flex-col gap-1.5">
                {(['beginner', 'intermediate', 'advanced'] as const).map(level => (
                  <button
                    type="button"
                    key={level}
                    id={`btn_skill_${level}`}
                    onClick={() => updateField('skillLevel', level)}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border text-left capitalize transition-all ${
                      preferences.skillLevel === level
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Pantry Tag Manager */}
          <div className="bg-gray-50/60 p-4 border border-gray-100 rounded-xl space-y-3">
            <label className="text-sm font-semibold text-gray-700 flex items-center justify-between">
              <span>My Pantry Specialties (Owned Foods)</span>
              <span className="text-xs font-mono text-emerald-600 font-semibold">{preferences.pantryItems.length} items</span>
            </label>
            
            <form onSubmit={addPantryItem} className="flex gap-2">
              <input
                type="text"
                id="input_pantry_item"
                placeholder="E.g., Olive Oil, Garlic, Eggs..."
                value={newPantryName}
                onChange={e => setNewPantryName(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs border border-gray-200 rounded-lg text-gray-700 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 bg-white"
              />
              <button
                type="submit"
                id="btn_add_pantry"
                className="px-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg flex items-center justify-center active:scale-95 transition-all"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>

            {/* Suggestions */}
            <div className="flex flex-wrap gap-1.5 items-center">
              <span className="text-[10px] text-gray-400 font-semibold">Quick Add:</span>
              {quickPantrySuggestions.map(item => {
                const alreadyHas = preferences.pantryItems.some(p => p.name.toLowerCase() === item.toLowerCase());
                if (alreadyHas) return null;
                return (
                  <button
                    key={item}
                    type="button"
                    id={`quick_pantry_${item.replace(/\s+/g, '')}`}
                    onClick={() => addQuickPantryItem(item)}
                    className="text-[10px] bg-white border border-gray-100 hover:border-emerald-300 hover:text-emerald-700 text-gray-500 px-2 py-0.5 rounded-md transition-all"
                  >
                    + {item}
                  </button>
                );
              })}
            </div>

            {/* List tags */}
            <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pt-1">
              {preferences.pantryItems.length === 0 ? (
                <span className="text-xs text-gray-400 italic">No pantry items listed yet. Enter staples to subtract cost!</span>
              ) : (
                preferences.pantryItems.map(item => (
                  <span
                    key={item.id}
                    id={`pantry_tag_${item.name.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 text-xs bg-emerald-50/50 border border-emerald-100 text-emerald-800 rounded-lg"
                  >
                    <span>{item.name}</span>
                    <button
                      type="button"
                      onClick={() => removePantryItem(item.id)}
                      className="text-emerald-500 hover:text-emerald-800 hover:bg-emerald-100/50 p-0.5 rounded-full"
                    >
                      ×
                    </button>
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Primary Action Button */}
      <div className="pt-4 flex justify-center border-t border-gray-100">
        <button
          type="button"
          id="btn_generate_meal_plan"
          onClick={onGenerate}
          className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-display font-medium text-md rounded-xl shadow-lg shadow-emerald-600/10 hover:shadow-emerald-600/25 flex items-center gap-2 transform transition-all cursor-pointer"
        >
          <Sparkles className="w-5 h-5 fill-white/10" />
          Generate Cooking & To-Do Plan
        </button>
      </div>
    </div>
  );
}
