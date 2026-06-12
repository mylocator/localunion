/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Cpu, Send, Calendar, Clock, RefreshCw, AlertCircle, CheckCircle2, Play, Users, Mail, Compass
} from 'lucide-react';
import { AgentAction } from '../types';

interface AgenticAutomatorProps {
  actions: AgentAction[];
  onTriggerAction: (updated: AgentAction[]) => void;
}

export default function AgenticAutomator({
  actions,
  onTriggerAction
}: AgenticAutomatorProps) {
  const [isSimulating, setIsSimulating] = useState(false);
  const [targetName, setTargetName] = useState('Design Partner');
  const [triggerType, setTriggerType] = useState<'schedule' | 'email' | 'balance_alert'>('schedule');
  const [customDesc, setCustomDesc] = useState('Automate synthesis dispatch for the upcoming team sprint review.');
  const [recipient, setRecipient] = useState('partner@mylocator.com');

  // Logs simulation state
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    "MyLocator security sandbox locked: Local Agent initialized.",
    "Astra background auditory scanner active.",
    "System checking calendar allocations..."
  ]);

  const addConsoleLog = (msg: string) => {
    setConsoleLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 16)]);
  };

  const dispatchManually = () => {
    setIsSimulating(true);
    addConsoleLog(`Initializing autonomous agent to handle ${triggerType}...`);

    setTimeout(() => {
      const newAct: AgentAction = {
        id: `act-${Date.now()}`,
        triggerType,
        title: triggerType === 'schedule' ? `Calendar lock: Meet with ${targetName}` :
               triggerType === 'email' ? `AI Draft Composed for ${targetName}` : 'Circadian Rhythm Deficit mitigation',
        description: customDesc,
        targetUser: targetName,
        status: 'completed',
        result: triggerType === 'email' 
          ? `Dispatched secure draft to ${recipient || 'recipient'}. Standing by for local biometric validation.`
          : 'Integrated calendar grid coordinates. Zero overlap conflicts observed.',
        automatedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' (Immediate)'
      };

      onTriggerAction([newAct, ...actions]);
      setIsSimulating(false);
      addConsoleLog(`Autonomous event finalized. Task ID: ${newAct.id}.`);
      addConsoleLog(`Local privacy buffer has cleared metadata output payload.`);
    }, 1200);
  };

  const clearAllAutomations = () => {
    onTriggerAction([]);
    addConsoleLog("All automated schedulers halted and records cleared securely.");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="agentic_automator_root">
      
      {/* Left 5 Columns: Trigger simulator controller */}
      <div className="lg:col-span-5 space-y-6">
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-850">
            <Cpu className="w-5 h-5 text-indigo-400 animate-pulse" />
            <h3 className="text-sm font-bold font-display text-white">
              Autonomous Scheduler Configuration
            </h3>
          </div>
          
          <p className="text-xs text-slate-400 mb-4 font-sans leading-relaxed">
            Configure parameters for autonomous agentic task runs. MyLocator's AI agent can schedule slots and draft emails without requiring manual triggers.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                Trigger Modality
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'schedule', label: 'Calendar', icon: Calendar },
                  { id: 'email', label: 'Email', icon: Mail },
                  { id: 'balance_alert', label: 'Health Alert', icon: AlertCircle }
                ].map(opt => {
                  const IconC = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTriggerType(opt.id as any)}
                      className={`flex flex-col items-center gap-1.5 py-2.5 px-1 border rounded-lg text-[10px] font-mono transition ${
                        triggerType === opt.id 
                          ? 'border-indigo-500 bg-indigo-500/10 text-white' 
                          : 'border-slate-850 text-slate-500 hover:bg-slate-950/20'
                      }`}
                    >
                      <IconC className="w-4 h-4 text-indigo-400" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                  Recipient Name
                </label>
                <input
                  type="text"
                  value={targetName}
                  onChange={(e) => setTargetName(e.target.value)}
                  className="w-full text-xs px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                  Target Address / Mail
                </label>
                <input
                  type="email"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full text-xs px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                Contextual execution task prompt
              </label>
              <textarea
                value={customDesc}
                onChange={(e) => setCustomDesc(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100 h-16 resize-none font-sans"
              />
            </div>

            <button
              onClick={dispatchManually}
              disabled={isSimulating}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition ${
                isSimulating 
                  ? 'bg-slate-850 text-slate-500 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-950/40'
              }`}
            >
              {isSimulating ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Activating Agentic Engine...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-indigo-300" />
                  <span>Simulate Background Task Run</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Console system logs */}
        <div className="p-4 rounded-xl border border-slate-850 bg-slate-950/65 font-mono text-[10px] text-slate-350 space-y-1.5 max-h-[220px] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-slate-900 pb-1.5 text-[9px] text-slate-500">
            <span>REAL-TIME AGENT LOGS</span>
            <span className="animate-pulse text-indigo-400">● AGENT LIVE</span>
          </div>
          {consoleLogs.map((log, idx) => (
            <div key={idx} className="truncate">
              {log}
            </div>
          ))}
        </div>
      </div>

      {/* Right 7 Columns: Active dispatched queue */}
      <div className="lg:col-span-7 space-y-4 font-sans">
        <div className="flex items-center justify-between pb-2 border-b border-slate-850">
          <div>
            <h3 className="text-sm font-semibold text-slate-200 tracking-tight font-display">
              Autonomous Tasks Ledger
            </h3>
            <p className="text-xs text-slate-500">
              Active queues monitored by your smart assistant.
            </p>
          </div>
          
          <button
            onClick={clearAllAutomations}
            disabled={actions.length === 0}
            className="text-xs text-slate-400 hover:text-red-400 disabled:opacity-30 transition"
          >
            Clear Ledger
          </button>
        </div>

        <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
          {actions.length === 0 ? (
            <div className="p-12 text-center border border-slate-850 bg-slate-900/10 text-slate-500 text-xs rounded-xl">
              No autonomous scheduling tasks active in immediate memory queue. Use the panel on the left to simulate automated runs!
            </div>
          ) : (
            actions.map((act) => (
              <div 
                key={act.id} 
                className="p-4 bg-slate-900/20 border border-slate-800 rounded-xl hover:bg-slate-900/40 transition flex items-start gap-3.5"
              >
                {/* Visual Type indicator */}
                <div className="pt-0.5 shrink-0">
                  <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-950/60 flex items-center justify-center text-indigo-400">
                    {act.triggerType === 'schedule' ? <Calendar className="w-4 h-4" /> :
                     act.triggerType === 'email' ? <Mail className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  </div>
                </div>

                {/* Body details */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="text-[10px] text-slate-500 font-mono">ID: {act.id}</span>
                    <span className="text-[10px] text-slate-500 font-mono">• Trigger: {act.automatedTime}</span>
                    <span className="text-[9px] uppercase font-mono px-1.5 py-0.2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">
                      Privacy Block Cleared
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-200 font-display">{act.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{act.description}</p>

                  {act.result && (
                    <div className="mt-2.5 p-2 bg-slate-950/60 border border-slate-850/80 rounded font-sans text-xs text-slate-300">
                      <div className="text-[10px] text-slate-500 font-mono mb-0.5">AUTOMATION RESULT:</div>
                      {act.result}
                    </div>
                  )}
                </div>

                {/* Complete sign */}
                <div className="shrink-0 flex flex-col items-end gap-1 font-mono text-[9px]">
                  <span className="px-1.5 py-0.5 bg-slate-900 text-indigo-400 border border-slate-800 rounded font-bold uppercase-full">
                    {act.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
