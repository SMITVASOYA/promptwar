import React from 'react';
import { BudgetResult } from '../types';
import { Scale, CheckCircle2, AlertTriangle, XCircle, Sparkles, TrendingDown } from 'lucide-react';

interface BudgetSectionProps {
  budgetResult: BudgetResult;
  pantryItemsCount: number;
}

export default function BudgetSection({ budgetResult, pantryItemsCount }: BudgetSectionProps) {
  const { budgetLimit, estimatedTotal, difference, status, breakdownText, suggestion } = budgetResult;

  // Percentage consumed calculation
  const percentageConsumed = budgetLimit > 0 ? (estimatedTotal / budgetLimit) * 100 : 0;
  const isOptimal = status === 'within-budget';
  const isOver = status === 'over-budget';
  const isNotFeasible = status === 'not-feasible';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-xl font-display font-semibold text-gray-900 flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-600" />
            Budget Feasibility Report
          </h3>
          <p className="text-xs text-gray-400">Compares estimated grocery item costs against your planned daily budget.</p>
        </div>

        {/* Status Badge */}
        <div>
          {isOptimal && (
            <span id="badge_budget_status" className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" /> Within Budget
            </span>
          )}
          {isOver && (
            <span id="badge_budget_status" className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-amber-50 text-amber-700 border border-amber-200">
              <AlertTriangle className="w-3.5 h-3.5" /> Budget Exceeded
            </span>
          )}
          {isNotFeasible && (
            <span id="badge_budget_status" className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-rose-50 text-rose-700 border border-rose-200">
              <XCircle className="w-3.5 h-3.5" /> High Deficit Warn
            </span>
          )}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-50/50 p-4 rounded-xl border border-gray-100 space-y-1">
          <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400 font-mono">Personal Target</p>
          <p className="text-2xl font-mono font-bold text-gray-800">${budgetLimit.toFixed(2)}</p>
          <p className="text-xs text-gray-400">User defined limit</p>
        </div>

        <div className="bg-slate-50/50 p-4 rounded-xl border border-gray-100 space-y-1">
          <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400 font-mono">Estimated Purchases</p>
          <p className="text-2xl font-mono font-bold text-gray-800">${estimatedTotal.toFixed(2)}</p>
          <p className="text-xs text-gray-400">Total recipe requirements</p>
        </div>

        <div className="bg-slate-50/55 p-4 rounded-xl border border-gray-100 space-y-1">
          <p className="text-[10px] uppercase font-bold tracking-wider text-gray-400 font-mono">Remaining Balance</p>
          <p className={`text-2xl font-mono font-bold ${difference >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {difference >= 0 ? `+$${difference.toFixed(2)}` : `-$${Math.abs(difference).toFixed(2)}`}
          </p>
          <p className="text-xs text-gray-400">Safety margin</p>
        </div>
      </div>

      {/* Visual Progress Meter */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs font-mono text-gray-500">
          <span>0%</span>
          <span className="font-semibold">{percentageConsumed.toFixed(0)}% consumed</span>
          <span>100% Limit</span>
        </div>
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden flex">
          <div
            id="budget_meter_fill"
            style={{ width: `${Math.min(100, percentageConsumed)}%` }}
            className={`h-full transition-all duration-500 ${
              isOptimal ? 'bg-emerald-500' : isOver ? 'bg-amber-500' : 'bg-rose-500'
            }`}
          />
        </div>
      </div>

      {/* Explanation Explainer Panel */}
      <div className="p-4 border rounded-xl space-y-1 font-sans bg-gray-50/50 border-gray-100 text-xs leading-relaxed text-gray-600">
        <p className="font-semibold text-gray-700">🔍 Analysis & Calculations</p>
        <p>{breakdownText}</p>
        {pantryItemsCount > 0 && (
          <p className="text-emerald-700 font-semibold mt-1">
            ✓ Your {pantryItemsCount} pantry item entries checked out perfectly and reduced your active purchase list size!
          </p>
        )}
      </div>

      {/* Suggestion Card */}
      <div className={`p-4 border rounded-xl flex gap-3 text-xs leading-relaxed ${
        isOptimal ? 'bg-emerald-50/40 border-emerald-100 text-emerald-800' : 'bg-amber-50/40 border-amber-100 text-amber-800'
      }`}>
        <TrendingDown className="w-5 h-5 flex-shrink-0" />
        <div className="space-y-1">
          <p className="font-bold font-sans">Planner Strategy Tip</p>
          <p className="font-sans">{suggestion}</p>
        </div>
      </div>
    </div>
  );
}
