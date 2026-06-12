/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Heart, Flame, Check, Plus, Trash2, Calendar, Coffee, Droplet, Clock, Info, ShieldAlert, Sparkles 
} from 'lucide-react';
import { HabitTrack } from '../types';

interface HabitsSleepTrackerProps {
  habits: HabitTrack[];
  onAddHabit: (hab: HabitTrack) => void;
  onToggleHabitToday: (id: string) => void;
  onDeleteHabit: (id: string) => void;
}

export default function HabitsSleepTracker({
  habits,
  onAddHabit,
  onToggleHabitToday,
  onDeleteHabit
}: HabitsSleepTrackerProps) {
  // New habit creation form state
  const [name, setName] = useState('');
  const [category, setCategory] = useState<HabitTrack['category']>('health');
  const [targetWeekly, setTargetWeekly] = useState(5);
  const [unit, setUnit] = useState('times');
  
  // Interactive Water tracker state
  const [waterGlasses, setWaterGlasses] = useState(3); // target: 8
  const [notif, setNotif] = useState<string | null>(null);

  // Today's date string representation
  const todayStr = new Date().toISOString().split('T')[0];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const baseHistory: Record<string, boolean> = {};
    // Pre-populate some history keys for demonstration
    baseHistory[new Date(Date.now() - 86400000).toISOString().split('T')[0]] = true;

    const item: HabitTrack = {
      id: `hab-${Date.now()}`,
      name: name.trim(),
      category,
      streak: 1,
      history: baseHistory,
      targetWeekly,
      unit,
      currentValue: 0,
      targetValue: targetWeekly
    };

    onAddHabit(item);
    setName('');
    setNotif("New automated habit tracker configured successfully in private storage!");
    setTimeout(() => setNotif(null), 3000);
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'health': return 'text-rose-450 text-rose-400';
      case 'sleep': return 'text-indigo-400';
      case 'business': return 'text-amber-400';
      case 'family': return 'text-emerald-400';
      default: return 'text-teal-400';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="habits_sleep_tracker_root">
      
      {/* Left 5 Columns: Add Habit & Quick Water Tally */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Log Custom Routine Form */}
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <h3 className="text-sm font-semibold text-slate-200 tracking-tight flex items-center gap-1.5 mb-3 font-display">
            <Plus className="w-4 h-4 text-rose-400" />
            Initialize Custom Habit Tracker
          </h3>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed font-sans">
            Define wellness parameters, physical exercise repetitions, or reading logs. Check off items daily to lock in streaks local-first.
          </p>

          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                Habit Routine Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Drink 3.0 Litres of mineral water"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono text-slate-300 uppercase mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full text-xs px-2 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200"
                >
                  <option value="health">Bio Health / Gym</option>
                  <option value="sleep">Circadian Sleep latency</option>
                  <option value="business">Business focus blocks</option>
                  <option value="family">Family quality time</option>
                  <option value="lifestyle">Lifestyle interest</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-300 uppercase mb-1">
                  Weekly Goal Target
                </label>
                <input
                  type="number"
                  min="1"
                  max="7"
                  value={targetWeekly}
                  onChange={(e) => setTargetWeekly(Number(e.target.value))}
                  className="w-full text-xs px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                Target measurement unit
              </label>
              <input
                type="text"
                required
                placeholder="e.g. sessions, days, glasses, hours"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full text-xs px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-100"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 px-4 rounded-lg bg-slate-100 hover:bg-white text-slate-950 font-bold text-xs transition"
            >
              Lock in Habit parameters →
            </button>
          </form>

          {notif && (
            <div className="mt-3 p-2 bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 rounded text-center">
              {notif}
            </div>
          )}
        </div>

        {/* Quick Ambient Hydration Counter */}
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-850">
            <h3 className="text-xs font-bold font-mono uppercase text-slate-300 flex items-center gap-1">
              <Droplet className="w-3.5 h-3.5 text-blue-400 fill-blue-500" />
              Hands-Free Hydration Counter
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">Target: 8 Cups</span>
          </div>

          <div className="flex items-center justify-between">
            {/* Visual glasses cups inline */}
            <div className="flex gap-1">
              {Array.from({ length: 8 }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setWaterGlasses(idx + 1)}
                  className={`w-7 h-9 border rounded-b-lg rounded-t-sm transition-all flex items-end justify-center pb-1 ${
                    idx < waterGlasses 
                      ? 'bg-blue-500/30 border-blue-400 text-blue-200 shadow-sm shadow-blue-500/10' 
                      : 'bg-slate-950 border-slate-800 text-slate-600 hover:border-slate-700'
                  }`}
                >
                  <span className="text-[8px] font-mono font-bold leading-none select-none">
                    {idx < waterGlasses ? '✓' : ''}
                  </span>
                </button>
              ))}
            </div>

            <div className="text-right">
              <div className="text-sm font-bold font-mono text-white">{waterGlasses} / 8</div>
              <span className="text-[9px] text-slate-500 font-mono font-normal">Cups documented</span>
            </div>
          </div>

          <div className="flex gap-2 font-mono text-[10px]">
            <button
              onClick={() => setWaterGlasses(prev => Math.min(8, prev + 1))}
              className="flex-1 py-1 px-2 border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-300 rounded text-center transition"
            >
              + Log 1 Cup
            </button>
            <button
              onClick={() => setWaterGlasses(0)}
              className="py-1 px-2.5 border border-slate-850 text-slate-500 hover:text-slate-300 rounded text-center transition"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Right 7 Columns: Active Habit List Grid & Sleep Quality reports */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Habit items list */}
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-850">
            <div>
              <h3 className="text-sm font-semibold text-slate-200 tracking-tight font-display">
                Automated Habits Routine
              </h3>
              <p className="text-xs text-slate-500">
                Tracking daily ticks. Highlighted streaks represent consecutive offline accomplishments.
              </p>
            </div>
          </div>

          <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
            {habits.length === 0 ? (
              <div className="p-12 text-center text-slate-500 text-xs italic">
                No active routines registered. Click 'Initialize Custom Habit' on the left to set up wellness indicators!
              </div>
            ) : (
              habits.map((hab) => {
                const checkedToday = !!hab.history[todayStr];
                
                return (
                  <div 
                    key={hab.id} 
                    className="p-3.5 bg-slate-950/40 border border-slate-800/80 rounded-xl flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500 mb-1">
                        <span className={`uppercase font-bold ${getCategoryColor(hab.category)}`}>
                          [{hab.category}]
                        </span>
                        <span>• Target: {hab.targetWeekly} {hab.unit} per week</span>
                      </div>
                      
                      <h4 className="text-xs font-bold text-slate-200 leading-normal font-sans">
                        {hab.name}
                      </h4>

                      {/* Micro history tick indicators */}
                      <div className="flex gap-1.5 mt-2.5">
                        {Array.from({ length: 7 }).map((_, i) => {
                          const dateObj = new Date(Date.now() - (6 - i) * 86400000);
                          const formatted = dateObj.toISOString().split('T')[0];
                          const metVal = !!hab.history[formatted];
                          const labelChar = dateObj.toLocaleDateString([], { weekday: 'narrow' });

                          return (
                            <div 
                              key={i} 
                              className={`w-6 h-6 rounded flex flex-col items-center justify-center text-[9px] font-mono leading-none border select-none ${
                                metVal 
                                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-300 font-extrabold shadow-sm' 
                                  : 'bg-slate-900 border-slate-850 text-slate-500'
                              }`}
                              title={formatted}
                            >
                              <span>{labelChar}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Checkoff action column */}
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <div className="text-xs font-mono font-bold text-slate-100 flex items-center gap-0.5 justify-end">
                          <Flame className="w-3.5 h-3.5 text-orange-400 fill-orange-500" />
                          <span>{hab.streak}d streak</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-mono">consecutive</span>
                      </div>

                      <button
                        onClick={() => onToggleHabitToday(hab.id)}
                        className={`w-9 h-9 rounded-lg border transition flex items-center justify-center ${
                          checkedToday 
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' 
                            : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700'
                        }`}
                        title="Tick routine completed today"
                      >
                        <Check className="h-4.5 w-4.5" />
                      </button>

                      <button
                        onClick={() => onDeleteHabit(hab.id)}
                        className="text-slate-600 hover:text-red-400 transition shrink-0 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Circadian Sleep Latency Chart Report */}
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-850">
            <h3 className="text-xs font-bold font-mono uppercase text-slate-300 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              Circadian Sleep latency logs
            </h3>
            <span className="text-[9px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.2 rounded border border-indigo-500/20 font-mono font-bold">
              Circadian check: PASSED
            </span>
          </div>
          
          <p className="text-xs text-slate-400 leading-normal leading-relaxed">
            Measures latency (minutes elapsed from initial bed event to active sleep phase) documented by your smart glasses ambient lighting telemetry and sleeping-heart trackers.
          </p>

          {/* Interactive responsive SVG coordinates chart logs representing sleep minutes */}
          <div className="h-28 flex items-end justify-between gap-1.5 bg-slate-950/60 p-3 rounded-lg border border-slate-900 select-none">
            {[
              { day: 'Mon', mins: 12 },
              { day: 'Tue', mins: 25 },
              { day: 'Wed', mins: 8 },
              { day: 'Thu', mins: 18 },
              { day: 'Fri', mins: 15 },
              { day: 'Sat', mins: 32 },
              { day: 'Sun', mins: 11 },
            ].map((pt, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <span className="text-[9px] font-mono text-indigo-400 font-bold">{pt.mins}′</span>
                
                {/* SVG bar */}
                <div 
                  style={{ height: `${pt.mins * 2.5}%` }}
                  className="w-full bg-gradient-to-t from-indigo-650 to-indigo-505 bg-indigo-600 hover:bg-indigo-500 rounded-t-sm transition-all duration-300 min-h-[4px]"
                />
                
                <span className="text-[9px] font-mono text-slate-500 mt-1">{pt.day}</span>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-slate-550 italic text-slate-500 font-sans leading-normal">
            *Optimized circadian pacing suggestion: Avoid blue light exposure prior to 22:30 Hrs to lower Sat/Sun latency creep.
          </p>
        </div>
      </div>
    </div>
  );
}
