import React, { useState, useEffect } from 'react';
import { CookingStep } from '../types';
import { ClipboardList, CheckSquare, Square, Clock, Play, Pause, RotateCw, AlertCircle } from 'lucide-react';

interface StepsSectionProps {
  steps: CookingStep[];
  onToggleStep: (stepId: string) => void;
  onResetSteps: () => void;
}

export default function StepsSection({ steps, onToggleStep, onResetSteps }: StepsSectionProps) {
  // Timer States
  const [activeStepIdForTimer, setActiveStepIdForTimer] = useState<string | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0);
  const [timerIsRunning, setTimerIsRunning] = useState<boolean>(false);

  // Load / run timer tick
  useEffect(() => {
    let interval: any = null;
    if (timerIsRunning && secondsRemaining > 0) {
      interval = setInterval(() => {
        setSecondsRemaining(prev => prev - 1);
      }, 1000);
    } else if (secondsRemaining === 0 && timerIsRunning) {
      setTimerIsRunning(false);
      // Play a gentle notification sound when countdown finishes (optional but let's do a visual flash)
    }
    return () => clearInterval(interval);
  }, [timerIsRunning, secondsRemaining]);

  const startTimerForStep = (stepId: string, minutes: number) => {
    setActiveStepIdForTimer(stepId);
    setSecondsRemaining(minutes * 60);
    setTimerIsRunning(true);
  };

  const toggleTimerState = () => {
    setTimerIsRunning(!timerIsRunning);
  };

  const resetTimer = () => {
    setTimerIsRunning(false);
    setActiveStepIdForTimer(null);
    setSecondsRemaining(0);
  };

  const formatTimerValue = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Divide steps by Meal
  const mealTypes = ['breakfast', 'lunch', 'dinner'] as const;

  const completedCount = steps.filter(s => s.isCompleted).length;
  const totalCount = steps.length;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xs p-6 space-y-6">
      
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-xl font-display font-semibold text-gray-900 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-emerald-600" />
            Interactive Cooking Checklist & To-Do List
          </h3>
          <p className="text-xs text-gray-400">Orderly sequence of preparations and kitchen steps. Tick tasks off as you complete them.</p>
        </div>

        {totalCount > 0 && (
          <button
            type="button"
            id="btn_reset_todo_steps"
            onClick={onResetSteps}
            className="px-3 py-1.5 text-xs font-semibold text-gray-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg border border-gray-200 hover:border-emerald-200 transition-all cursor-pointer"
          >
            Reset Todo Checklist
          </button>
        )}
      </div>

      {totalCount === 0 ? (
        <div className="text-center py-10 border border-dashed border-gray-100 rounded-xl bg-slate-50/40">
          <p className="text-gray-400 text-sm italic font-sans animate-pulse">Waiting for a calculated plan to construct your sequential cooking lists.</p>
        </div>
      ) : (
        <div className="space-y-6">
          
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-gray-600">
              <span className="font-semibold text-emerald-800">Completion Metrics:</span>
              <span>{completedCount} of {totalCount} tasks completed ({progressPercent.toFixed(0)}%)</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                id="todo_step_progress_bar"
                style={{ width: `${progressPercent}%` }}
                className="h-full bg-emerald-500 transition-all duration-300"
              />
            </div>
          </div>

          {/* Active Global Floating Timer widget inside section */}
          {activeStepIdForTimer && (
            <div id="kitchen_timer_banner" className="bg-slate-900 text-white p-4 rounded-xl flex items-center justify-between gap-4 shadow-md animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg animate-pulse">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400">Active Kitchen Countdown Timer</p>
                  <p className="text-[10px] text-slate-400 truncate max-w-xs font-sans">
                    {steps.find(s => s.id === activeStepIdForTimer)?.instruction || 'Running task...'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-2xl font-mono font-bold tracking-wider text-emerald-400">
                  {formatTimerValue(secondsRemaining)}
                </span>
                {secondsRemaining === 0 ? (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded animate-bounce">
                      BEEP BEEP! DONE
                    </span>
                    <button
                      type="button"
                      onClick={resetTimer}
                      className="text-xs text-slate-400 hover:text-white underline font-semibold"
                    >
                      Dismiss
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleTimerState}
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 hover:text-emerald-400 rounded-lg text-slate-300"
                      title={timerIsRunning ? 'Pause' : 'Resume'}
                    >
                      {timerIsRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={resetTimer}
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 hover:text-rose-400 rounded-lg text-slate-300"
                      title="Clear timer"
                    >
                      <RotateCw className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Grouped Steps Lists */}
          <div className="space-y-6">
            {mealTypes.map(type => {
              const mealSteps = steps.filter(s => s.mealType === type);
              if (mealSteps.length === 0) return null;

              // Extract unique meal title for display header
              const mealTitle = mealSteps[0]?.mealTitle || 'Meal';

              return (
                <div key={type} className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 font-mono border-b border-gray-100 pb-1 flex items-center justify-between">
                    <span className="capitalize">{type} preparation - {mealTitle}</span>
                    <span className="text-[10px] text-gray-400">{mealSteps.length} steps</span>
                  </h4>

                  <div className="space-y-2.5">
                    {mealSteps.map(step => {
                      const isCompleted = step.isCompleted;
                      const hasTimerActive = activeStepIdForTimer === step.id;

                      return (
                        <div
                          key={step.id}
                          id={`step_row_${step.id}`}
                          className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-4 ${
                            isCompleted 
                              ? 'bg-slate-50/70 border-gray-100 text-gray-400' 
                              : 'bg-white border-gray-100 hover:border-emerald-100 shadow-2xs'
                          }`}
                        >
                          <div className="flex items-start gap-3 flex-1">
                            <button
                              type="button"
                              onClick={() => onToggleStep(step.id)}
                              id={`checkbox_step_${step.id}`}
                              className="mt-0.5 text-gray-400 hover:text-emerald-600 transition-colors cursor-pointer"
                            >
                              {isCompleted ? (
                                <CheckSquare className="w-5 h-5 text-emerald-600 fill-emerald-50" />
                              ) : (
                                <Square className="w-5 h-5" />
                              )}
                            </button>

                            <div className="space-y-0.5">
                              <p className={`text-sm leading-relaxed font-sans ${isCompleted ? 'line-through text-gray-400 font-normal shadow-xs' : 'text-gray-800'}`}>
                                <span className="font-mono text-xs font-bold text-gray-400 mr-1 bg-gray-100 px-1.5 py-0.5 rounded">
                                  Step {step.stepNumber}
                                </span>
                                {step.instruction}
                              </p>
                              <div className="flex items-center gap-2 mt-1 text-[11px] font-mono text-gray-400">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-emerald-500" />
                                  {step.timeInMins} mins
                                </span>
                                {step.isPrep && (
                                  <span className="bg-indigo-50 text-indigo-700 px-1.5 py-0.2 rounded font-semibold text-[9px] uppercase">
                                    Prep Stage
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Quick Timer Button */}
                          {!isCompleted && (
                            <button
                              type="button"
                              id={`btn_start_timer_step_${step.id}`}
                              onClick={() => startTimerForStep(step.id, step.timeInMins)}
                              className={`p-1.5 rounded-lg border transition-all flex items-center justify-center ${
                                hasTimerActive 
                                  ? 'bg-emerald-500 text-white border-emerald-500 animate-pulse' 
                                  : 'bg-white text-gray-500 border-gray-200 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50/30'
                              }`}
                              title="Start cooking alarm"
                            >
                              <Clock className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}
    </div>
  );
}
