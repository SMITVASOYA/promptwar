import React from 'react';
import { RECIPES_DATABASE } from './data';
import { usePlanner } from './hooks/usePlanner';
import ErrorBoundary from './components/ErrorBoundary';

// Components
import PreferencesForm from './components/PreferencesForm';
import MealPlanTabs from './components/MealPlanTabs';
import GroceryListSection from './components/GroceryListSection';
import BudgetSection from './components/BudgetSection';
import SubstitutionsSection from './components/SubstitutionsSection';
import StepsSection from './components/StepsSection';
import SavedPlansList from './components/SavedPlansList';

// Icons
import {
  ChefHat,
  ShoppingBag,
  Scale,
  Sparkles,
  ClipboardList,
  Layers,
  CheckCircle2,
  AlertOctagon,
  Loader2
} from 'lucide-react';

function AppContent() {
  const {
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
  } = usePlanner();

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Dynamic Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex flex-col items-center justify-center gap-4 animate-fade-in" id="loading-overlay">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shadow-2xl backdrop-blur-md border border-white/20">
            <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
          </div>
          <p className="text-white font-mono text-xs font-semibold uppercase tracking-widest">{loadingMessage}</p>
        </div>
      )}

      {/* Toast Alert Banner */}
      {notification && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-5 py-3 rounded-xl border font-sans text-xs font-semibold shadow-xl bg-slate-900 text-white border-slate-800 animate-slide-in" id="notification-toast">
          {notification.type === 'error' ? (
            <AlertOctagon className="w-4 h-4 text-rose-400" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          )}
          <span>{notification.text}</span>
        </div>
      )}

      {/* Primary Header Hero */}
      <header className="bg-white border-b border-gray-100 px-6 py-5 sticky top-0 z-45 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/15">
              <ChefHat className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-gray-900 tracking-tight flex items-center gap-2">
                Cooking To-Do List Planner
              </h1>
              <p className="text-xs text-gray-400 font-medium font-sans">
                Create optimal daily calorie maps, aggregate ingredient weights, check budgets, & track cooking step-times.
              </p>
            </div>
          </div>

          {/* Quick Stat Panel Cards */}
          <div className="flex gap-3 text-right">
            <div className="bg-slate-50 border border-gray-100/50 px-3 py-1.5 rounded-xl font-mono text-[11px] text-gray-500 leading-snug">
              <span className="block font-bold text-gray-800 text-sm">{preferences.peopleCount} People</span>
              Group Size
            </div>
            <div className="bg-slate-50 border border-gray-100/50 px-3 py-1.5 rounded-xl font-mono text-[11px] text-gray-500 leading-snug">
              <span className={`block font-bold text-sm ${budgetResult && budgetResult.difference >= 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                ${budgetResult?.estimatedTotal.toFixed(2) || '0.00'}/day
              </span>
              Shopping Cost
            </div>
            <div className="bg-slate-50 border border-gray-100/50 px-3 py-1.5 rounded-xl font-mono text-[11px] text-gray-500 leading-snug">
              <span className="block font-bold text-gray-800 text-sm font-mono">
                {steps.filter(s => s.isCompleted).length}/{steps.length}
              </span>
              Cook Steps
            </div>
          </div>
        </div>
      </header>

      {/* Main Split Grid Workstation Container */}
      <main className="max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1">
        
        {/* Left Side (Grid 1): Configuration panel */}
        <div className="space-y-8 lg:col-span-1">
          <PreferencesForm
            preferences={preferences}
            onPreferencesChange={handlePreferencesChange}
            onGenerate={() => runNewGenerator()}
            warnings={warnings}
          />

          <SavedPlansList
            savedPlans={savedPlans}
            onSaveCurrentPlan={handleSaveCurrentPlan}
            onLoadPlan={handleLoadSavedPlan}
            onDeletePlan={handleDeleteSavedPlan}
            onClearAll={handleClearAllSaves}
            onExportPlan={handleExportPlan}
            onImportPlan={handleImportPlan}
          />

          {/* Internal Logs Display Accordion */}
          {generationLogs.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">Engine Optimization Logs</h4>
              <div className="max-h-36 overflow-y-auto font-mono text-[10px] text-slate-300 space-y-1.5 leading-normal pr-1">
                {generationLogs.map((log, idx) => (
                  <p key={idx} className="border-l border-emerald-950 pl-2">
                    &gt; {log}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Side (Grid 2 & 3): tabbed active report display */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Tabs Navigation Rail */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-gray-100 rounded-2xl shadow-2xs">
            <button
              onClick={() => setActiveTab('meals')}
              id="tab_meals"
              className={`flex-1 min-w-[5.5rem] py-2.5 px-3 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'meals'
                  ? 'bg-emerald-500 text-white font-bold shadow-xs'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-slate-50'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Meal Plan
            </button>

            <button
              onClick={() => setActiveTab('grocery')}
              id="tab_grocery"
              className={`flex-1 min-w-[5.5rem] py-2.5 px-3 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'grocery'
                  ? 'bg-emerald-500 text-white font-bold shadow-xs'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-slate-50'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Grocery List
            </button>

            <button
              onClick={() => setActiveTab('budget')}
              id="tab_budget"
              className={`flex-1 min-w-[5.5rem] py-2.5 px-3 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'budget'
                  ? 'bg-emerald-500 text-white font-bold shadow-xs'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-slate-50'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              Budget Report
            </button>

            <button
              onClick={() => setActiveTab('sub')}
              id="tab_sub"
              className={`flex-1 min-w-[5.5rem] py-2.5 px-3 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'sub'
                  ? 'bg-emerald-500 text-white font-bold shadow-xs'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-slate-50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Substitutes
            </button>

            <button
              onClick={() => setActiveTab('steps')}
              id="tab_steps"
              className={`flex-1 min-w-[5.5rem] py-2.5 px-3 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'steps'
                  ? 'bg-emerald-500 text-white font-bold shadow-xs'
                  : 'text-gray-500 hover:text-gray-800 hover:bg-slate-50'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              Cooking Steps
            </button>
          </div>

          {/* Active Panel View */}
          <div className="transition-all duration-300">
            {activeTab === 'meals' && (
              <MealPlanTabs
                meals={meals}
                onUpdateMeal={handleUpdateMeal}
                onReplaceMeal={(mealId, type) => handleReplaceMeal(mealId, type, RECIPES_DATABASE)}
              />
            )}

            {activeTab === 'grocery' && (
              <GroceryListSection
                groceryList={groceryList}
                onUpdateGroceryItem={handleUpdateGroceryItem}
                onRemoveGroceryItem={handleRemoveGroceryItem}
              />
            )}

            {activeTab === 'budget' && budgetResult && (
              <BudgetSection
                budgetResult={budgetResult}
                pantryItemsCount={preferences.pantryItems.length}
              />
            )}

            {activeTab === 'sub' && (
              <SubstitutionsSection
                substitutions={substitutions}
                meals={meals}
                onApplySub={handleApplySub}
              />
            )}

            {activeTab === 'steps' && (
              <StepsSection
                steps={steps}
                onToggleStep={handleToggleStep}
                onResetSteps={handleResetSteps}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer Branding line */}
      <footer className="bg-white border-t border-gray-100 py-6 px-6 mt-12 text-center text-xs text-gray-400 font-mono">
        <p>Cooking To-Do List Planner © 2026. Local-first, Offline recipe scaling engine.</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
