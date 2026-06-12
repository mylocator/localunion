/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Compass, ShieldAlert, Cpu, Heart, Moon, 
  Briefcase, Users, Eye, HelpCircle, HardDrive, 
  Volume2, Sun, Battery, Pin, Search, CheckCircle, Flame
} from 'lucide-react';
import { LifeTask, ConsumerInteraction, HabitTrack, GlassDocument } from '../types';

interface DashboardOverviewProps {
  tasks: LifeTask[];
  interactions: ConsumerInteraction[];
  habits: HabitTrack[];
  documents: GlassDocument[];
  onNavigate: (tab: string) => void;
  sensorData: {
    audioLevel: number;
    lightLevel: number;
    locationLabel: string;
    cameraStreaming: boolean;
  };
}

export default function DashboardOverview({
  tasks,
  interactions,
  habits,
  documents,
  onNavigate,
  sensorData
}: DashboardOverviewProps) {
  const [filterMemoObj, setFilterMemoObj] = useState('');

  // 1. Calculate stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  // 2. Work-Life index logic
  // Business (Work) weight vs Family + Health + Sleep (Life) weight
  let workWeight = 0;
  let lifeWeight = 0;
  tasks.forEach(t => {
    if (t.category === 'business') {
      workWeight += t.workLifeWeight;
    } else if (['family', 'health', 'sleep'].includes(t.category)) {
      lifeWeight += t.workLifeWeight;
    }
  });

  const totalBalanceWeight = (workWeight + lifeWeight) || 1;
  const workPercent = Math.round((workWeight / totalBalanceWeight) * 100);
  const lifePercent = Math.round((lifeWeight / totalBalanceWeight) * 100);

  // 3. Financial Purchases & Habits summary
  const totalPurchase = interactions
    .filter(i => i.type === 'purchase' && i.value)
    .reduce((sum, item) => sum + (item.value || 0), 0);

  const completedTodayHabits = habits.length; // placeholder
  const activeStreak = Math.max(...habits.map(h => h.streak), 0);

  // 4. Anchored locating items
  const anchoredItems = documents.filter(doc => doc.isAnchoredMemory);

  const filteredMemos = filterMemoObj 
    ? anchoredItems.filter(item => 
        (item.associatedObject || '').toLowerCase().includes(filterMemoObj.toLowerCase()) ||
        item.transcript.toLowerCase().includes(filterMemoObj.toLowerCase())
      )
    : anchoredItems;

  return (
    <div className="space-y-6" id="dashboard_overview_root">
      {/* 1. Header Banner */}
      <div className="p-6 rounded-2xl glass-panel relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-slate-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-10 w-60 h-60 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 text-[10px] uppercase font-mono tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded">
              Privacy Vault active
            </span>
            <span className="text-slate-500 font-mono text-[10px]">• Local Host Pipeline</span>
          </div>
          <h1 className="text-3xl font-bold font-display tracking-tight text-white">
            Secure Personal Dashboard
          </h1>
          <p className="text-sm text-slate-400 max-w-xl mt-1">
            A centralized system merging life telemetry, consumer transactions, creator logs, and ambient localization memories.
          </p>
        </div>

        {/* Real-time stats */}
        <div className="flex gap-3 text-right">
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
            <div className="text-[10px] text-slate-400 uppercase font-mono">Tasks Complete</div>
            <div className="text-xl font-bold text-white font-mono">{completedTasks}/{totalTasks}</div>
          </div>
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
            <div className="text-[10px] text-slate-400 uppercase font-mono">Max Streak</div>
            <div className="text-xl font-bold text-orange-400 font-mono flex items-center gap-1 justify-center">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-400" />
              {activeStreak}d
            </div>
          </div>
        </div>
      </div>

      {/* 2. Top Metric Slots: Time, Business, Sleep, Family, Consumer, Health */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        {/* TIME */}
        <button 
          onClick={() => onNavigate('life-optimizer')}
          className="p-4 rounded-xl glass-panel text-left glass-card-hover border-slate-800 bg-slate-900/30"
          id="metric_slot_time"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-blue-400 font-display font-medium">Time Optim.</span>
            <span className="text-xs font-mono text-slate-500">P1</span>
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">{pendingTasks}</div>
          <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">Pending AI Priority adjustments</p>
        </button>

        {/* BUSINESS */}
        <button 
          onClick={() => onNavigate('life-optimizer')}
          className="p-4 rounded-xl glass-panel text-left glass-card-hover border-slate-800 bg-slate-900/30"
          id="metric_slot_business"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-amber-400 font-display font-medium">Business</span>
            <Briefcase className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">
            {tasks.filter(t => t.category === 'business' && !t.completed).length}
          </div>
          <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">Active business projects</p>
        </button>

        {/* SLEEP */}
        <button 
          onClick={() => onNavigate('habits')}
          className="p-4 rounded-xl glass-panel text-left glass-card-hover border-slate-800 bg-slate-900/30"
          id="metric_slot_sleep"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-indigo-400 font-display font-medium">Sleep Latency</span>
            <Moon className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">8.4<span className="text-xs text-slate-500 font-normal"> hrs</span></div>
          <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">Circadian rhythm safe</p>
        </button>

        {/* HEALTH */}
        <button 
          onClick={() => onNavigate('habits')}
          className="p-4 rounded-xl glass-panel text-left glass-card-hover border-slate-800 bg-slate-900/30"
          id="metric_slot_health"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-rose-400 font-display font-medium">Bio health</span>
            <Heart className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">Zone 2</div>
          <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">Zone cardio met today</p>
        </button>

        {/* FAMILY */}
        <button 
          onClick={() => onNavigate('life-optimizer')}
          className="p-4 rounded-xl glass-panel text-left glass-card-hover border-slate-800 bg-slate-900/30"
          id="metric_slot_family"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-emerald-400 font-display font-medium">Family Core</span>
            <Users className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">Secure</div>
          <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">No scheduled overlays</p>
        </button>

        {/* CONSUMPTION / SPEND */}
        <button 
          onClick={() => onNavigate('lifestyle')}
          className="p-4 rounded-xl glass-panel text-left glass-card-hover border-slate-800 bg-slate-900/30"
          id="metric_slot_consumer"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-teal-400 font-display font-medium">Consumer spend</span>
            <HardDrive className="w-3.5 h-3.5 text-teal-400" />
          </div>
          <div className="text-2xl font-bold text-white tracking-tight">${totalPurchase.toFixed(0)}</div>
          <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">Recorded purchases</p>
        </button>
      </div>

      {/* 3. Splitted Balance Dial & Smart Glasses Hardware Feedback */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Work-Life Gauge Dial */}
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/25 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold tracking-tight uppercase font-mono text-slate-400">
                Work-Life Balance Index
              </h3>
              <span className="text-xs px-2 py-0.5 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
                Optimizing
              </span>
            </div>
            
            <p className="text-xs text-slate-400 mb-4 font-sans">
              Weighted relative to prioritized business tasks vs sleep and family blocks.
            </p>
          </div>

          {/* Interactive dial representation using responsive HTML elements */}
          <div className="flex flex-col items-center justify-center my-2 select-none relative">
            <div className="relative w-40 h-40 flex items-center justify-center">
              {/* Ring wrapper */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="rgba(30, 41, 59, 0.8)"
                  strokeWidth="10"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#fbbf24" /* Business */
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * workPercent) / 100}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              {/* Inner details */}
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-[10px] text-slate-500 font-mono uppercase">Ratio</span>
                <span className="text-2xl font-bold font-mono text-white">{workPercent || 50}/{lifePercent || 50}</span>
                <span className="text-[10px] font-sans font-medium text-amber-400">Work / Life</span>
              </div>
            </div>

            <div className="flex justify-between w-full mt-4 text-xs font-mono">
              <div className="flex items-center gap-1.5 text-amber-400">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                <span>Work load ({workPercent}%)</span>
              </div>
              <div className="flex items-center gap-1.5 text-teal-400">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400 inline-block" />
                <span>Life buffer ({lifePercent}%)</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/80 text-center">
            <button 
              onClick={() => onNavigate('life-optimizer')}
              className="text-xs text-slate-400 hover:text-white transition font-medium flex items-center gap-1 justify-center w-full"
            >
              Analyze & prioritize with Gemini AI →
            </button>
          </div>
        </div>

        {/* Ambient Sensor & Glasses Status */}
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/25 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold tracking-tight uppercase font-mono text-slate-400">
                Glasses & Ambient telemetry
              </h3>
              <span className={`h-2 w-2 rounded-full ${sensorData.cameraStreaming ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`} />
            </div>
            
            <p className="text-xs text-slate-400 mb-4 pb-2 border-b border-slate-800/55">
              Simulated real-time sensor streams from optical waveguide frames and lapel mic.
            </p>

            <div className="space-y-4">
              {/* Ambient Info Row 1 */}
              <div className="flex justify-between items-center bg-slate-950/40 p-2.5 rounded-lg border border-slate-900">
                <div className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-yellow-400" />
                  <span className="text-xs text-white">Ambient Lux</span>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold font-mono text-slate-200">{sensorData.lightLevel} lx</div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    {sensorData.lightLevel > 500 ? 'Bright Sunlight' : sensorData.lightLevel > 150 ? 'Indoor Ambient' : 'Low Dim Glow'}
                  </div>
                </div>
              </div>

              {/* Ambient Info Row 2 */}
              <div className="flex justify-between items-center bg-slate-950/40 p-2.5 rounded-lg border border-slate-900">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-sky-400" />
                  <span className="text-xs text-white">Mic Volume Level</span>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold font-mono text-slate-200">{sensorData.audioLevel} db</div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    {sensorData.audioLevel > 60 ? 'Conversation' : 'Quiet Ambience'}
                  </div>
                </div>
              </div>

              {/* Ambient Info Row 3 */}
              <div className="flex justify-between items-center bg-slate-950/40 p-2.5 rounded-lg border border-slate-900">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs text-white">GPS Locator Pin</span>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold font-mono text-slate-200 truncate max-w-[140px]">{sensorData.locationLabel}</div>
                  <div className="text-[10px] text-slate-500 font-mono">Tracking active</div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800/80 text-center flex justify-between items-center text-xs">
            <span className="text-slate-500 font-mono flex items-center gap-1">
              <Battery className="w-3.5 h-3.5 text-emerald-400" /> Glasses level: 87%
            </span>
            <button 
              onClick={() => onNavigate('astra-glasses')}
              className="text-xs text-slate-400 hover:text-white transition font-medium"
            >
              Hardware Center →
            </button>
          </div>
        </div>

        {/* Astra Anchored Finder "Where did I leave my..." Memory Index */}
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/25 flex flex-col h-full">
          <div className="mb-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold tracking-tight uppercase font-mono text-slate-400">
                Astra Memory Locator
              </h3>
              <span className="text-xs font-mono font-bold text-slate-500">
                {pinnedCountMessage(anchoredItems.length)}
              </span>
            </div>
            
            <p className="text-xs text-slate-400 mt-1 pb-2">
              Privacy-first local recall of anchored physical objects documented by your Smart Glasses camera.
            </p>
          </div>

          {/* Search bar inside memories widget */}
          <div className="relative mb-3.5">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
            <input
              type="text"
              placeholder="Search keys, wallet, book..."
              value={filterMemoObj}
              onChange={(e) => setFilterMemoObj(e.target.value)}
              className="w-full text-xs pl-8 pr-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-blue-500 placeholder-slate-500 font-sans"
            />
          </div>

          {/* Micro memory logs list */}
          <div className="space-y-2 overflow-y-auto max-h-[140px] flex-1 pr-1">
            {filteredMemos.length === 0 ? (
              <div className="text-center py-4 text-slate-500 text-xs">
                No memories match "{filterMemoObj}"
              </div>
            ) : (
              filteredMemos.map(mem => (
                <div key={mem.id} className="p-2 border border-slate-800/75 bg-slate-950/30 rounded-lg flex items-start gap-2 justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-[11px] font-bold text-white mb-0.5">
                      <Pin className="w-3 h-3 text-red-400 rotate-45 inline" />
                      <span>{mem.associatedObject}</span>
                      <span className="text-slate-500 font-mono text-[9px] font-normal">• {mem.gpsLocation?.label}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 line-clamp-2 italic leading-relaxed">
                      "{mem.transcript}"
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="pt-3 border-t border-slate-800/80 text-center mt-3">
            <button
              onClick={() => onNavigate('astra-glasses')}
              className="text-xs text-blue-400 hover:text-blue-300 transition font-medium w-full text-center block"
            >
              Trigger real-time recall audio test →
            </button>
          </div>
        </div>
      </div>

      {/* 4. Active Lifestyle Logs Preview */}
      <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/25">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold tracking-tight uppercase font-mono text-slate-400">
              Interactive Lifestyle Ledger
            </h3>
            <p className="text-xs text-slate-500">
              Your consolidated client-encrypted history tracking purchase transactions, hobbies, and social network touches.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('lifestyle')}
            className="text-xs text-slate-400 hover:text-white transition font-medium underline"
          >
            View all interactions
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {interactions.slice(0, 4).map((item) => (
            <div 
              key={item.id} 
              className="p-3 bg-slate-950/45 border border-slate-800 rounded-lg flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className={`text-[9px] uppercase font-mono px-1.5 py-0.5 rounded border ${
                    item.type === 'purchase' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    item.type === 'social' ? 'bg-sky-500/10 text-sky-400 border-sky-500/20' :
                    item.type === 'hobby' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                  }`}>
                    {item.type}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-100 truncate">{item.title}</h4>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">{item.description}</p>
              </div>

              {item.value && (
                <div className="text-right font-mono font-bold text-slate-100 text-xs">
                  ${item.value.toFixed(2)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function pinnedCountMessage(count: number): string {
  if (count === 0) return '0 active memory anchors';
  if (count === 1) return '1 active memory anchor';
  return `${count} memory anchors active`;
}
