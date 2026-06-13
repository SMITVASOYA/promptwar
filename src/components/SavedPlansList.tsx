import React, { useState, useRef } from 'react';
import { SavedPlan } from '../types';
import { Bookmark, FolderHeart, Calendar, Trash2, FolderOpen, Download, Upload } from 'lucide-react';

interface SavedPlansListProps {
  savedPlans: SavedPlan[];
  onSaveCurrentPlan: (name: string) => void;
  onLoadPlan: (plan: SavedPlan) => void;
  onDeletePlan: (id: string) => void;
  onClearAll: () => void;
  onExportPlan: () => void;
  onImportPlan: (file: File) => void;
}

export default function SavedPlansList({
  savedPlans,
  onSaveCurrentPlan,
  onLoadPlan,
  onDeletePlan,
  onClearAll,
  onExportPlan,
  onImportPlan
}: SavedPlansListProps) {
  const [saveName, setSaveName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = saveName.trim();
    if (!cleanName) return;
    onSaveCurrentPlan(cleanName);
    setSaveName('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportPlan(file);
      // Reset the file input value so repeating imports works safely
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const triggerImport = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-6 space-y-6">
      
      {/* Header Panel */}
      <div className="space-y-1">
        <h3 className="text-xl font-display font-semibold text-gray-900 flex items-center gap-2">
          <FolderHeart className="w-5 h-5 text-emerald-600" />
          Saved Kitchen Archives
        </h3>
        <p className="text-xs text-gray-400">Save, export, or import your custom recipe assemblies securely inside your browser.</p>
      </div>

      {/* Save Draft Action Form */}
      <form onSubmit={handleSave} className="flex gap-2.5">
        <input
          type="text"
          id="input_save_plan_name"
          placeholder="E.g., Sunday Mealprep, Keto Family 4..."
          value={saveName}
          onChange={e => setSaveName(e.target.value)}
          className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-700 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 bg-white"
        />
        <button
          type="submit"
          id="btn_save_planning_archive"
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-semibold text-xs rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-1 cursor-pointer"
        >
          <Bookmark className="w-3.5 h-3.5" /> Save Plan
        </button>
      </form>

      {/* Export / Import backup controls */}
      <div className="grid grid-cols-2 gap-3 pb-2 border-b border-gray-100">
        <button
          type="button"
          onClick={onExportPlan}
          className="py-2 px-3 border border-gray-200 hover:border-emerald-200 hover:bg-emerald-50/10 text-slate-700 hover:text-emerald-800 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          id="btn_export_meal_plan"
        >
          <Download className="w-3.5 h-3.5 text-emerald-600" />
          Export Plan
        </button>

        <button
          type="button"
          onClick={triggerImport}
          className="py-2 px-3 border border-gray-200 hover:border-emerald-200 hover:bg-emerald-50/10 text-slate-700 hover:text-emerald-800 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          id="btn_import_meal_plan"
        >
          <Upload className="w-3.5 h-3.5 text-emerald-600" />
          Import Plan
        </button>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".json"
          className="hidden"
          id="input_import_file_hidden"
        />
      </div>

      {/* History List */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-xs text-gray-400 font-mono font-semibold">
          <span>{savedPlans.length} plans stored</span>
          {savedPlans.length > 0 && (
            <button
               type="button"
               id="btn_clear_all_saves"
               onClick={onClearAll}
               className="text-rose-500 hover:text-rose-700 font-bold"
            >
              Wipe Local Database
            </button>
          )}
        </div>

        {savedPlans.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-gray-100 rounded-xl bg-slate-50/30 text-gray-400 text-xs leading-relaxed space-y-1">
            <p className="font-semibold text-gray-500">No saved plans yet.</p>
            <p className="text-[11px] text-gray-400">Create your first meal plan.</p>
          </div>
        ) : (
          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {savedPlans.map(plan => (
              <div
                key={plan.id}
                id={`saved_plan_row_${plan.id}`}
                className="p-3 bg-slate-50/50 border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/10 rounded-xl flex items-center justify-between gap-3 transition-all"
              >
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-sm font-semibold text-gray-800 truncate font-sans">{plan.name}</p>
                  <p className="text-[10px] text-gray-400 font-mono flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-emerald-500" />
                    {plan.dateStr}
                    <span>•</span>
                    <span className="capitalize">{plan.preferences.peopleCount} people • {plan.preferences.dietPreference}</span>
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onLoadPlan(plan)}
                    id={`btn_load_saved_plan_${plan.id}`}
                    className="p-1 px-2.5 bg-white border border-gray-200 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50/30 text-xs text-gray-500 font-semibold rounded-lg flex items-center gap-1 transition-all cursor-pointer"
                    title="Restore save"
                  >
                    <FolderOpen className="w-3.5 h-3.5" /> Open
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeletePlan(plan.id)}
                    className="p-2 text-gray-400 hover:text-rose-600 hover:bg-white rounded-lg border border-transparent hover:border-gray-100 cursor-pointer"
                    title="Delete plan"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
