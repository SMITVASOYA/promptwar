import React from 'react';
import { Substitution, Meal } from '../types';
import { Sparkles, ArrowRight, Check, CheckCircle2 } from 'lucide-react';

interface SubstitutionsSectionProps {
  substitutions: Substitution[];
  meals: Meal[];
  onApplySub: (sub: Substitution) => void;
}

export default function SubstitutionsSection({ substitutions, meals, onApplySub }: SubstitutionsSectionProps) {
  // Check if a swap target ingredient actually exists in current meals
  const hasSubMatch = (sub: Substitution) => {
    return meals.some(m => 
      m.ingredients.some(ing => ing.name.toLowerCase().includes(sub.originalName.toLowerCase()))
    );
  };

  const activeSubs = substitutions.filter(hasSubMatch);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-6 space-y-6 animate-fade-in">
      <div className="space-y-1">
        <h3 className="text-xl font-display font-semibold text-gray-900 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-600 fill-emerald-50" />
          Smart Ingredient Substitutions
        </h3>
        <p className="text-xs text-gray-400">Diet-safe, allergen-safe, or cost-saving swaps found specifically for your daily dishes.</p>
      </div>

      {activeSubs.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-gray-100 rounded-xl bg-slate-50/40">
          <p className="text-gray-400 text-sm font-semibold">No substitutions required.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeSubs.map(sub => {
            const isSavings = sub.costDifferenceUSD < 0;

            return (
              <div
                key={sub.id}
                id={`sub_card_${sub.id}`}
                className="bg-white border border-gray-100 rounded-xl p-4 flex flex-col justify-between gap-4 hover:border-emerald-300 transition-all shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold font-mono tracking-wider bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md uppercase">
                      {sub.category}
                    </span>
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                        isSavings ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {isSavings 
                        ? `Saves $${Math.abs(sub.costDifferenceUSD).toFixed(2)}/unit` 
                        : `+$${sub.costDifferenceUSD.toFixed(2)}/unit`
                      }
                    </span>
                  </div>

                  <div className="flex items-center gap-2 py-1 text-sm font-sans font-semibold text-gray-800">
                    <span className="text-gray-500 line-through font-normal">{sub.originalName}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-emerald-700 font-bold">{sub.substituteName}</span>
                  </div>

                  <p className="text-xs text-gray-500 font-sans leading-relaxed">{sub.reason}</p>
                </div>

                {/* Apply Button */}
                <button
                  type="button"
                  id={`btn_apply_sub_${sub.id}`}
                  onClick={() => onApplySub(sub)}
                  className="w-full py-1.5 bg-emerald-50 hover:bg-emerald-100/80 active:scale-98 text-emerald-800 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Swap Ingredients Instantly
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
