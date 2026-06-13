import React, { useState } from 'react';
import { Ingredient } from '../types';
import { ShoppingBag, CheckSquare, Square, Eye, EyeOff, Clipboard, RefreshCw, Archive, Check, Edit2, Trash2 } from 'lucide-react';

interface GroceryListSectionProps {
  groceryList: Ingredient[];
  onUpdateGroceryItem: (updated: Ingredient) => void;
  onRemoveGroceryItem: (id: string) => void;
}

export default function GroceryListSection({
  groceryList,
  onUpdateGroceryItem,
  onRemoveGroceryItem
}: GroceryListSectionProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [showOnlyUnowned, setShowOnlyUnowned] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Temp editing fields
  const [editName, setEditName] = useState('');
  const [editQty, setEditQty] = useState(0);
  const [editUnit, setEditUnit] = useState('');

  // Group by category helper
  const categories = ['Produce', 'Pantry/Dry', 'Dairy/Cold', 'Meat/Seafood', 'Spices/Baking', 'Other'] as const;

  const toggleCheck = (id: string) => {
    if (checkedIds.includes(id)) {
      setCheckedIds(checkedIds.filter(i => i !== id));
    } else {
      setCheckedIds([...checkedIds, id]);
    }
  };

  const startEdit = (item: Ingredient) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditQty(item.quantity);
    setEditUnit(item.unit);
  };

  const saveEdit = (item: Ingredient) => {
    onUpdateGroceryItem({
      ...item,
      name: editName,
      quantity: Math.max(0, editQty),
      unit: editUnit
    });
    setEditingId(null);
  };

  const toggleOwnedInPantry = (item: Ingredient) => {
    onUpdateGroceryItem({
      ...item,
      isPantryMatch: !item.isPantryMatch
    });
  };

  // Filtered list
  const filteredGroceries = showOnlyUnowned 
    ? groceryList.filter(item => !item.isPantryMatch) 
    : groceryList;

  // Render list per category
  const renderCategoryList = (category: typeof categories[number]) => {
    const items = filteredGroceries.filter(item => item.category === category);
    if (items.length === 0) return null;

    return (
      <div key={category} className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-mono flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          {category}
        </h4>
        <div className="bg-white border border-gray-100 rounded-xl divide-y divide-gray-50 overflow-hidden shadow-xs">
          {items.map(item => {
            const isChecked = checkedIds.includes(item.id);
            const isEditing = editingId === item.id;
            const isOwned = item.isPantryMatch;
            const displayCost = item.quantity * item.estimatedCostPerUnit;

            return (
              <div
                key={item.id}
                id={`grocery_row_${item.id}`}
                className={`p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                  isChecked ? 'bg-slate-50/70' : ''
                } ${isOwned ? 'bg-emerald-50/20' : ''}`}
              >
                {/* Left controls */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className="text-gray-400 hover:text-emerald-600 transition-colors cursor-pointer"
                  >
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5 text-emerald-600 fill-emerald-50" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>

                  {isEditing ? (
                    <div className="flex flex-wrap gap-2 items-center flex-1">
                      <input
                        type="text"
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                        className="px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-emerald-500"
                        placeholder="Name"
                      />
                      <input
                        type="number"
                        value={editQty}
                        onChange={e => setEditQty(parseFloat(e.target.value) || 0)}
                        className="w-16 px-1.5 py-1 text-xs border border-gray-300 rounded text-center focus:ring-1 focus:ring-emerald-500 font-mono"
                      />
                      <input
                        type="text"
                        value={editUnit}
                        onChange={e => setEditUnit(e.target.value)}
                        className="w-16 px-1.5 py-1 text-xs border border-gray-300 rounded text-center focus:ring-1 focus:ring-emerald-500 font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => saveEdit(item)}
                        className="p-1 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded"
                        title="Save item edits"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          isChecked ? 'line-through text-gray-400 font-normal shadow-xs' : 'text-gray-800'
                        } truncate font-sans`}
                      >
                        {item.name}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-400 font-mono">
                        <span className="font-semibold text-gray-500">
                          {item.quantity.toFixed(1).replace(/\.0$/, '')} {item.unit}
                        </span>
                        <span>•</span>
                        <span>Est. ${displayCost.toFixed(2)}</span>
                        {isOwned && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold uppercase">
                            Owned (Pantry Match)
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right controls */}
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  {/* Owned toggle switch */}
                  <button
                    type="button"
                    onClick={() => toggleOwnedInPantry(item)}
                    id={`btn_toggle_owned_${item.id}`}
                    className={`px-2.5 py-1 text-[11px] font-medium font-mono rounded-lg border transition-all ${
                      isOwned
                        ? 'bg-emerald-100/60 text-emerald-800 border-emerald-200'
                        : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                    }`}
                    title={isOwned ? 'Mark as Out of Stock' : 'Mark as Owned'}
                  >
                    {isOwned ? '✓ In Pantry' : '+ Owned'}
                  </button>

                  {!isEditing && (
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-slate-100 rounded"
                      title="Edit item attributes"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onRemoveGroceryItem(item.id)}
                    className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-slate-100 rounded"
                    title="Delete item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const hasItems = groceryList.length > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-xl font-display font-semibold text-gray-900 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600" />
            Aggregated Grocery Shopping List
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Ingredients are scaled dynamically by group size and nested duplicates are merged.</p>
        </div>

        {/* Filters */}
        {hasItems && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              id="btn_toggle_unowned"
              onClick={() => setShowOnlyUnowned(!showOnlyUnowned)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border flex items-center gap-1 transition-all ${
                showOnlyUnowned
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {showOnlyUnowned ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showOnlyUnowned ? 'Showing Shopping Only' : 'Show All Items'}
            </button>
          </div>
        )}
      </div>

      {!hasItems ? (
        <div className="text-center py-12 border border-dashed border-gray-200 rounded-2xl bg-slate-50/50">
          <p className="text-gray-400 text-sm font-semibold">Generate a plan to see groceries.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {categories.map(c => renderCategoryList(c))}

          {/* Quick Checklist Footer stats */}
          <div className="bg-slate-50 p-4 border border-gray-100 rounded-xl flex justify-between items-center text-xs">
            <span className="text-gray-500 font-sans">
              Completed:{' '}
              <strong className="text-emerald-700 font-mono">
                {checkedIds.length} of {filteredGroceries.length}
              </strong>{' '}
              rows
            </span>
            <button
              type="button"
              id="btn_clear_checked"
              onClick={() => setCheckedIds([])}
              className="text-gray-400 hover:text-gray-700 font-semibold"
            >
              Reset Checklist
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
