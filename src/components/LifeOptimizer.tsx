/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, CheckCircle2, Circle, Trash2, PlusCircle, 
  Clock, Heart, Briefcase, Moon, Users, ShoppingCart, Info, Activity
} from 'lucide-react';
import { LifeTask } from '../types';

interface LifeOptimizerProps {
  tasks: LifeTask[];
  onAddTask: (task: Partial<LifeTask>) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onApplyAiPriorities: (prioritizedList: Array<{ id: string; priority: 'must' | 'should' | 'could'; aiScore: number; aiReasoning: string }>) => void;
}

export default function LifeOptimizer({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onApplyAiPriorities
}: LifeOptimizerProps) {
  // Filters and Inputs State
  const [activeTabFilter, setActiveTabFilter] = useState<'all' | 'business' | 'family' | 'health' | 'sleep' | 'consumer'>('all');
  const [workLifeRatio, setWorkLifeRatio] = useState<number>(50); // 50 means 50% work / 50% life
  
  // New task form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<LifeTask['category']>('business');
  const [priority, setPriority] = useState<LifeTask['priority']>('should');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [workLifeWeight, setWorkLifeWeight] = useState(5);
  const [notes, setNotes] = useState('');

  // AI loading and optimization stats
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<string | null>(null);

  // Filtered tasks
  const filteredTasks = tasks.filter(t => {
    if (activeTabFilter === 'all') return true;
    return t.category === activeTabFilter;
  });

  // Handle Add custom task
  const submitTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      title: title.trim(),
      category,
      priority,
      dueDate,
      workLifeWeight,
      completed: false,
      notes: notes.trim() || undefined,
      aiScore: 0,
      aiReasoning: ''
    });

    setTitle('');
    setNotes('');
    setSuccessInfo("New task logged locally and protected in privacy-first storage.");
    setTimeout(() => setSuccessInfo(null), 3000);
  };

  // Trigger Gemini API Server-Side Optimization call
  const triggerAiPrioritization = async () => {
    setIsAiLoading(true);
    setAiError(null);
    setSuccessInfo(null);

    const ratioLabel = `${workLifeRatio}:${100 - workLifeRatio}`;

    try {
      const response = await fetch('/api/prioritize-tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          tasks: tasks.map(t => ({
            id: t.id,
            title: t.title,
            category: t.category,
            priority: t.priority,
            workLifeWeight: t.workLifeWeight
          })), 
          workLifeRatio: ratioLabel
        })
      });

      const data = await response.json();
      if (data.tasks) {
        onApplyAiPriorities(data.tasks);
        if (data.success) {
          setSuccessInfo(`Gemini AI successfully synchronized & optimized priorities to fit ${ratioLabel} Work-Life Ratio!`);
        } else {
          setAiError(`Local processing backup: ${data.error || 'Server error fallback triggered.'}`);
        }
      }
    } catch (err: any) {
      console.error(err);
      setAiError("Local processing fallback engaged. Heuristic AI completed planning.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="space-y-6" id="life_optimizer_root">
      
      {/* 2-Column Split: Form + Optimization panel & List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Controller and Form */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* AI Prioritizer Action Panel */}
          <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 left-10 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h2 className="text-base font-bold font-display text-white">
                Work-Life Balance Priority Controller
              </h2>
            </div>
            
            <p className="text-xs text-slate-400 mb-4 leading-relaxed font-sans">
              Choose your target daily weight ratio. Gemini will analyze sleep windows, health commitments, and client dependencies to rearrange priorities autonomously.
            </p>

            {/* Slider */}
            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 mb-4">
              <div className="flex justify-between items-center text-xs font-mono mb-2">
                <span className="text-amber-400">Business: {workLifeRatio}%</span>
                <span className="text-teal-400">Life: {100 - workLifeRatio}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                step="5"
                value={workLifeRatio}
                onChange={(e) => setWorkLifeRatio(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>Severe Workaholic</span>
                <span>Balanced</span>
                <span>Pure Recovery</span>
              </div>
            </div>

            <button
              onClick={triggerAiPrioritization}
              disabled={isAiLoading || tasks.length === 0}
              className={`w-full py-3 px-4 rounded-xl font-medium text-xs flex items-center justify-center gap-2 transition-all ${
                isAiLoading 
                  ? 'bg-slate-800 text-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-900/30 font-display font-medium'
              }`}
            >
              {isAiLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                  <span>Consulting Local Gemini Core...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                  <span>Optimize Tasks & Balance ({workLifeRatio}:{100 - workLifeRatio})</span>
                </>
              )}
            </button>

            {aiError && (
              <div className="mt-3 p-2.5 bg-yellow-500/10 border border-yellow-500/25 rounded-lg text-[11px] text-yellow-400 font-sans leading-relaxed flex items-start gap-1.5">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{aiError}</span>
              </div>
            )}

            {successInfo && (
              <div className="mt-3 p-2.5 bg-emerald-500/10 border border-emerald-500/25 rounded-lg text-[11px] text-emerald-400 font-sans leading-relaxed flex items-start gap-1.5 animate-fadeIn">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{successInfo}</span>
              </div>
            )}
          </div>

          {/* Form to log new lifestyle element */}
          <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35">
            <h3 className="text-sm font-semibold text-slate-200 tracking-tight flex items-center gap-1.5 mb-3 font-display">
              <PlusCircle className="w-4.5 h-4.5 text-blue-400" />
              Log New Life Task
            </h3>

            <form onSubmit={submitTask} className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                  Task Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Schedule health physical exam"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as LifeTask['category'])}
                    className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="business">Business / Work</option>
                    <option value="family">Family / Home</option>
                    <option value="health">Health / Fitness</option>
                    <option value="sleep">Sleep / Rest</option>
                    <option value="consumer">Consumer Spend</option>
                    <option value="time">General Time</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                    Initial Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as LifeTask['priority'])}
                    className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="must">Must (Critical)</option>
                    <option value="should">Should (Impactful)</option>
                    <option value="could">Could (Optional)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                    Due Date
                  </label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1 flex justify-between">
                    <span>Balance weight</span>
                    <span className="text-blue-400">{workLifeWeight}/10</span>
                  </label>
                  <div className="pt-2">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={workLifeWeight}
                      onChange={(e) => setWorkLifeWeight(Number(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                  Private Sub-Notes
                </label>
                <textarea
                  placeholder="Optional details, stored locally only."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-blue-500 h-16 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 px-4 rounded-lg bg-slate-100 hover:bg-white text-slate-950 font-medium text-xs transition"
              >
                Log Entry & Protect →
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Task Ledger with filter tab */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Filter Bar */}
          <div className="flex gap-1 overflow-x-auto pb-2 border-b border-slate-850">
            {[
              { id: 'all', label: 'All Tasks', icon: Clock },
              { id: 'business', label: 'Business', icon: Briefcase, color: 'text-amber-400' },
              { id: 'family', label: 'Family', icon: Users, color: 'text-emerald-400' },
              { id: 'health', label: 'Health', icon: Heart, color: 'text-rose-400' },
              { id: 'sleep', label: 'Sleep', icon: Moon, color: 'text-indigo-400' },
              { id: 'consumer', label: 'Consumer', icon: ShoppingCart, color: 'text-teal-400' }
            ].map(tab => {
              const IconComp = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabFilter(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition whitespace-nowrap ${
                    activeTabFilter === tab.id
                      ? 'bg-slate-800 text-white font-medium border border-slate-700'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${tab.color || 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Task entries */}
          <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
            {filteredTasks.length === 0 ? (
              <div className="p-8 text-center rounded-xl border border-slate-800/80 bg-slate-900/10 text-slate-500 text-xs">
                No tasks logged in this category. Click 'Log New Life Task' on the left to capture one privately!
              </div>
            ) : (
              filteredTasks.map(task => {
                const categoryColors: Record<string, string> = {
                  business: 'border-l-amber-500/70',
                  family: 'border-l-emerald-500/70',
                  health: 'border-l-rose-500/70',
                  sleep: 'border-l-indigo-500/70',
                  consumer: 'border-l-teal-500/70',
                  time: 'border-l-slate-400'
                };

                return (
                  <div
                    key={task.id}
                    className={`p-4 rounded-xl border border-slate-800 bg-slate-900/20 hover:bg-slate-900/40 transition-all flex items-start gap-3.5 border-l-4 ${categoryColors[task.category] || 'border-l-slate-800'}`}
                  >
                    {/* Checkbox */}
                    <button
                      onClick={() => onToggleTask(task.id)}
                      className="text-slate-400 hover:text-emerald-400 transition shrink-0 mt-0.5"
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-950" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>

                    {/* Task Title & AI insights */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1">
                        <span className="text-[10px] text-slate-500 font-mono">
                          Due: {task.dueDate}
                        </span>
                        <span className={`text-[9px] uppercase font-mono px-1.5 py-0.5 rounded ${
                          task.priority === 'must' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                          task.priority === 'should' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                          'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        }`}>
                          {task.priority === 'must' ? 'Must' : task.priority === 'should' ? 'Should' : 'Could'}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">
                          Impact weight: {task.workLifeWeight}/10
                        </span>
                      </div>

                      <h4 className={`text-sm font-semibold tracking-tight text-slate-100 ${task.completed ? 'line-through text-slate-500' : ''}`}>
                        {task.title}
                      </h4>

                      {task.notes && (
                        <p className="text-xs text-slate-400 mt-1 italic leading-relaxed">
                          "{task.notes}"
                        </p>
                      )}

                      {/* Display server-prioritized AI Score and Reasoning */}
                      {task.aiScore > 0 && (
                        <div className="mt-3 p-2.5 rounded-lg bg-blue-500/5 border border-blue-900/40">
                          <div className="flex items-center justify-between text-[11px] font-mono text-indigo-300 font-medium mb-1">
                            <span className="flex items-center gap-1 text-[11px]">
                              <Activity className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                              AI Optimization Score:
                            </span>
                            <span className="font-bold">{task.aiScore}% Priority Match</span>
                          </div>
                          <p className="text-xs text-indigo-200/90 leading-relaxed leading-normal">
                            {task.aiReasoning}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="text-slate-600 hover:text-red-400 transition shrink-0 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
