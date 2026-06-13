import React, { useState } from 'react';
import { Meal, Ingredient } from '../types';
import { Clock, Wrench, Edit2, Check, RotateCcw, ChevronDown, ChevronUp, Plus, Trash } from 'lucide-react';
import { RECIPES_DATABASE } from '../data';

interface MealPlanTabsProps {
  meals: Meal[];
  onUpdateMeal: (mealId: string, updatedMeal: Meal) => void;
  onReplaceMeal: (mealId: string, type: 'breakfast' | 'lunch' | 'dinner') => void;
}

export default function MealPlanTabs({ meals, onUpdateMeal, onReplaceMeal }: MealPlanTabsProps) {
  const [expandedId, setExpandedId] = useState<string | null>('b1');
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Temporary edit states
  const [tempTitle, setTempTitle] = useState('');
  const [tempDescription, setTempDescription] = useState('');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const startEditing = (meal: Meal) => {
    setEditingId(meal.id);
    setTempTitle(meal.title);
    setTempDescription(meal.description);
  };

  const saveMealHeader = (meal: Meal) => {
    onUpdateMeal(meal.id, {
      ...meal,
      title: tempTitle,
      description: tempDescription
    });
    setEditingId(null);
  };

  const handleIngredientQuantityChange = (meal: Meal, ingIndex: number, newQty: number) => {
    const updatedIngredients = [...meal.ingredients];
    updatedIngredients[ingIndex] = {
      ...updatedIngredients[ingIndex],
      quantity: Math.max(0, newQty)
    };
    onUpdateMeal(meal.id, {
      ...meal,
      ingredients: updatedIngredients
    });
  };

  const handleIngredientNameChange = (meal: Meal, ingIndex: number, newName: string) => {
    const updatedIngredients = [...meal.ingredients];
    updatedIngredients[ingIndex] = {
      ...updatedIngredients[ingIndex],
      name: newName
    };
    onUpdateMeal(meal.id, {
      ...meal,
      ingredients: updatedIngredients
    });
  };

  const handleIngredientUnitChange = (meal: Meal, ingIndex: number, newUnit: string) => {
    const updatedIngredients = [...meal.ingredients];
    updatedIngredients[ingIndex] = {
      ...updatedIngredients[ingIndex],
      unit: newUnit
    };
    onUpdateMeal(meal.id, {
      ...meal,
      ingredients: updatedIngredients
    });
  };

  const deleteIngredient = (meal: Meal, ingIndex: number) => {
    const updatedIngredients = meal.ingredients.filter((_, idx) => idx !== ingIndex);
    onUpdateMeal(meal.id, {
      ...meal,
      ingredients: updatedIngredients
    });
  };

  const addIngredientPlaceholder = (meal: Meal) => {
    const newIng: Ingredient = {
      id: `ing_new_${Date.now()}`,
      name: 'New Custom Ingredient',
      quantity: 1,
      unit: 'servings',
      category: 'Other',
      estimatedCostPerUnit: 0.50
    };
    onUpdateMeal(meal.id, {
      ...meal,
      ingredients: [...meal.ingredients, newIng]
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-display font-semibold text-gray-900">Your Generated Daily Meal Plan</h3>
          <p className="text-xs text-gray-500 mt-0.5">Click any card to inspect recipe, edit ingredients, or replace with other dishes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {meals.map((meal) => {
          const isExpanded = expandedId === meal.id;
          const isEditing = editingId === meal.id;
          const totalCookTime = meal.prepTime + meal.cookTime;

          return (
            <div
              key={meal.id}
              id={`meal_card_${meal.id}`}
              className={`bg-white rounded-xl border transition-all ${
                isExpanded ? 'border-emerald-200 ring-2 ring-emerald-500/5 shadow-md' : 'border-gray-100 hover:border-gray-200 shadow-xs'
              }`}
            >
              {/* Card Header clickable for toggle */}
              <div
                className="p-5 flex items-start justify-between cursor-pointer select-none"
                onClick={() => toggleExpand(meal.id)}
              >
                <div className="space-y-1.5 flex-1 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800">
                      {meal.type}
                    </span>
                    <span className="text-xs text-gray-400 capitalize font-medium font-mono">
                      {meal.cuisine} • {meal.dietType === 'none' ? 'Standard' : meal.dietType}
                    </span>
                  </div>

                  {isEditing ? (
                    <div className="space-y-2 mt-2" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="text"
                        id={`edit_meal_title_${meal.id}`}
                        value={tempTitle}
                        onChange={(e) => setTempTitle(e.target.value)}
                        className="w-full text-md font-semibold px-2.5 py-1 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                      />
                      <textarea
                        id={`edit_meal_desc_${meal.id}`}
                        value={tempDescription}
                        onChange={(e) => setTempDescription(e.target.value)}
                        className="w-full text-xs text-gray-600 px-2.5 py-1.5 border border-gray-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                        rows={2}
                      />
                      <div className="flex gap-2 justify-end">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 text-xs text-gray-500 hover:text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          id={`btn_save_meal_header_${meal.id}`}
                          onClick={() => saveMealHeader(meal)}
                          className="px-3 py-1.5 text-xs text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg flex items-center gap-1 font-medium"
                        >
                          <Check className="w-3.5 h-3.5" /> Save Changes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h4 className="text-lg font-display font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">
                        {meal.title}
                      </h4>
                      <p className="text-sm text-gray-500 line-clamp-2 mt-1">{meal.description}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                  <div className="text-right text-gray-400 text-xs font-mono pr-2 border-r border-gray-100 hidden sm:block">
                    <p className="font-semibold text-gray-700">{totalCookTime}m</p>
                    <p>Total time</p>
                  </div>
                  
                  {/* Action buttons */}
                  {!isEditing && (
                    <button
                      type="button"
                      id={`btn_edit_meal_header_${meal.id}`}
                      onClick={() => startEditing(meal)}
                      className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-gray-50 rounded-lg"
                      title="Edit general details"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  )}

                  {!meal.id.endsWith('_leftover') && (
                    <button
                      type="button"
                      id={`btn_regenerate_meal_${meal.id}`}
                      onClick={() => onReplaceMeal(meal.id, meal.type)}
                      className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-gray-50 rounded-lg"
                      title="Swap or cycle dish"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleExpand(meal.id)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg"
                  >
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-600" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Collapsible Details */}
              {isExpanded && (
                <div className="px-5 pb-6 pt-2 border-t border-gray-50 space-y-6 bg-slate-50/20">
                  
                  {/* Leftovers explanation banner */}
                  {meal.id.endsWith('_leftover') && (
                    <div className="bg-emerald-50/70 border border-emerald-100 text-emerald-800 p-3.5 rounded-xl text-xs flex flex-col gap-1">
                      <p className="font-semibold">💡 Leftover Portions Integration</p>
                      <p className="text-emerald-700 font-sans leading-relaxed">
                        To save you cooking time and food wastage, this dinner portion utilizes excess meals prepared during lunchtime. Ingredients are aggregated and prep steps are concentrated together for maximal efficiency.
                      </p>
                    </div>
                  )}

                  {/* Cooking Stats / Equipment */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                    <div className="bg-white p-2.5 rounded-lg border border-gray-100">
                      <p className="text-gray-400 uppercase tracking-wide text-[9px] font-semibold font-mono">Prep Duration</p>
                      <p className="font-semibold text-gray-800 text-sm mt-0.5">{meal.prepTime} mins</p>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-gray-100">
                      <p className="text-gray-400 uppercase tracking-wide text-[9px] font-semibold font-mono">Active Heating</p>
                      <p className="font-semibold text-gray-800 text-sm mt-0.5">{meal.cookTime} mins</p>
                    </div>
                    <div className="bg-white p-2.5 rounded-lg border border-gray-100 col-span-2">
                      <p className="text-gray-400 uppercase tracking-wide text-[9px] font-semibold font-mono">Required Tools</p>
                      <p className="font-semibold text-emerald-700 mt-0.5 flex items-center gap-1">
                        <Wrench className="w-3.5 h-3.5" />
                        {meal.equipmentUsed.join(', ') || 'No specialist tools'}
                      </p>
                    </div>
                  </div>

                  {/* Ingredients Section (With direct edit controls) */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h5 className="text-sm font-semibold text-gray-800">Ingredients (Scale variables per dish)</h5>
                      {!meal.id.endsWith('_leftover') && (
                        <button
                          type="button"
                          id={`btn_add_meal_ing_${meal.id}`}
                          onClick={() => addIngredientPlaceholder(meal)}
                          className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-lg font-medium flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" /> Insert Ingredient
                        </button>
                      )}
                    </div>

                    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-xs">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 font-medium">
                            <th className="p-3 pl-4">Ingredient Name</th>
                            <th className="p-3 w-28">Quantity</th>
                            <th className="p-3 w-24">Unit</th>
                            {!meal.id.endsWith('_leftover') && <th className="p-3 w-12 text-center">Delete</th>}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {meal.ingredients.map((ing, ingIdx) => (
                            <tr key={ing.id} className="hover:bg-gray-50/50">
                              <td className="p-2.5 pl-4">
                                <input
                                  type="text"
                                  value={ing.name}
                                  id={`input_ing_name_${meal.id}_${ingIdx}`}
                                  onChange={(e) => handleIngredientNameChange(meal, ingIdx, e.target.value)}
                                  className="w-full bg-transparent border-0 hover:border hover:border-gray-200 hover:bg-white focus:bg-white focus:ring-1 focus:ring-emerald-500 rounded px-2 py-1 text-gray-800 text-xs font-sans"
                                  placeholder="Ingredient name"
                                />
                              </td>
                              <td className="p-2.5">
                                <input
                                  type="number"
                                  id={`input_ing_qty_${meal.id}_${ingIdx}`}
                                  value={ing.quantity}
                                  step="0.1"
                                  onChange={(e) => handleIngredientQuantityChange(meal, ingIdx, parseFloat(e.target.value) || 0)}
                                  className="w-full py-1 px-2 border border-gray-100 hover:border-gray-200 rounded text-center bg-transparent focus:bg-white focus:ring-1 focus:ring-emerald-500 font-mono text-xs text-gray-800"
                                />
                              </td>
                              <td className="p-2.5">
                                <input
                                  type="text"
                                  value={ing.unit}
                                  id={`input_ing_unit_${meal.id}_${ingIdx}`}
                                  onChange={(e) => handleIngredientUnitChange(meal, ingIdx, e.target.value)}
                                  className="w-full bg-transparent border-0 hover:border hover:border-gray-200 hover:bg-white focus:bg-white focus:ring-1 focus:ring-emerald-500 rounded px-2 py-1 text-gray-600 text-xs font-mono"
                                  placeholder="unit"
                                />
                              </td>
                              {!meal.id.endsWith('_leftover') && (
                                <td className="p-2.5 text-center">
                                  <button
                                    type="button"
                                    id={`btn_delete_ing_${meal.id}_${ingIdx}`}
                                    onClick={() => deleteIngredient(meal, ingIdx)}
                                    className="p-1 hover:bg-rose-50 hover:text-rose-600 text-gray-300 rounded-md"
                                  >
                                    <Trash className="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Preparation Instructions */}
                  <div className="space-y-2">
                    <h5 className="text-sm font-semibold text-gray-800 font-sans">Preparation Instructions</h5>
                    <ol className="space-y-2 text-xs text-gray-600 leading-relaxed list-decimal list-inside pl-1">
                      {meal.instructions.map((inst, idx) => (
                        <li key={idx} className="marker:text-emerald-600 marker:font-bold pl-1 font-sans">
                          {inst}
                        </li>
                      ))}
                    </ol>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
