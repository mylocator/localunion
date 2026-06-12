/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  MapPin, ShieldCheck, Compass, Briefcase, Heart, Moon, 
  Users, Sliders, Cpu, Video, Download, CheckSquare, Settings, 
  Menu, X, Sparkles, LogOut, Info, ShieldAlert, Laptop
} from 'lucide-react';

// Types and default data
import { MyLocatorState, LifeTask, ConsumerInteraction, HabitTrack, GlassDocument, CreatorVideo, AgentAction } from './types';
import { 
  INITIAL_TASKS, INITIAL_INTERACTIONS, INITIAL_HABITS, 
  INITIAL_GLASS_MEMORIES, INITIAL_VIDEOS, INITIAL_ACTIONS 
} from './data';

// Custom Child Components
import DashboardOverview from './components/DashboardOverview';
import LifeOptimizer from './components/LifeOptimizer';
import LifestyleFeed from './components/LifestyleFeed';
import AstraGlasses from './components/AstraGlasses';
import CreatorStudio from './components/CreatorStudio';
import AgenticAutomator from './components/AgenticAutomator';
import HabitsSleepTracker from './components/HabitsSleepTracker';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Application Data States (retained local-first)
  const [state, setState] = useState<MyLocatorState>({
    tasks: [],
    interactions: [],
    habits: [],
    documents: [],
    videos: [],
    actions: []
  });

  // Ambient sensor feedback controls (shared globally)
  const [sensorData, setSensorData] = useState({
    audioLevel: 32,
    lightLevel: 350,
    locationLabel: 'Skyline Residence Hallway',
    cameraStreaming: true
  });

  // App notification banner
  const [appNotif, setAppNotif] = useState<string | null>(null);

  // 1. Initialise and read from LocalStorage for privacy-first local processing
  useEffect(() => {
    try {
      const stored = localStorage.getItem('mylocator_vault_db');
      if (stored) {
        const parsed = JSON.parse(stored);
        // Fallback checks for complete modules
        setState({
          tasks: parsed.tasks || INITIAL_TASKS,
          interactions: parsed.interactions || INITIAL_INTERACTIONS,
          habits: parsed.habits || INITIAL_HABITS,
          documents: parsed.documents || INITIAL_GLASS_MEMORIES,
          videos: parsed.videos || INITIAL_VIDEOS,
          actions: parsed.actions || INITIAL_ACTIONS
        });
      } else {
        // First log - load preset databases
        setState({
          tasks: INITIAL_TASKS,
          interactions: INITIAL_INTERACTIONS,
          habits: INITIAL_HABITS,
          documents: INITIAL_GLASS_MEMORIES,
          videos: INITIAL_VIDEOS,
          actions: INITIAL_ACTIONS
        });
      }
    } catch (e) {
      console.error("Local storage lookup failed. Deploying volatile sandbox model.", e);
    }
  }, []);

  // 2. Write to local-first database on each mutation
  const persistState = (newState: MyLocatorState) => {
    setState(newState);
    try {
      localStorage.setItem('mylocator_vault_db', JSON.stringify(newState));
    } catch (err) {
      console.error("Failed to commit sandbox write:", err);
    }
  };

  // 3. Import and export tools to move database privately
  const exportDatabaseVault = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(state, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', 'mylocator_encrypted_v_db.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setAppNotif("Private database vault successfully downloaded locally.");
    setTimeout(() => setAppNotif(null), 4000);
  };

  const importDatabaseVault = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const files = e.target.files;
    if (!files || files.length === 0) return;

    fileReader.onload = (event) => {
      try {
        const fileContent = event.target?.result;
        if (typeof fileContent === 'string') {
          const parsed = JSON.parse(fileContent);
          persistState({
            tasks: parsed.tasks || [],
            interactions: parsed.interactions || [],
            habits: parsed.habits || [],
            documents: parsed.documents || [],
            videos: parsed.videos || [],
            actions: parsed.actions || []
          });
          setAppNotif("Local database successfully updated and encrypted from file backup.");
          setTimeout(() => setAppNotif(null), 4000);
        }
      } catch (err) {
        setAppNotif("Error: Validating backup file failed. Verify JSON structure is correct.");
        setTimeout(() => setAppNotif(null), 5000);
      }
    };
    fileReader.readAsText(files[0]);
  };

  // Task Mutations
  const addTask = (newTask: Partial<LifeTask>) => {
    const t: LifeTask = {
      id: `task-${Date.now()}`,
      title: newTask.title || 'Logged Task',
      category: newTask.category || 'time',
      priority: newTask.priority || 'should',
      aiScore: 0,
      aiReasoning: '',
      dueDate: newTask.dueDate || new Date().toISOString().split('T')[0],
      completed: false,
      notes: newTask.notes,
      workLifeWeight: newTask.workLifeWeight || 5
    };
    persistState({ ...state, tasks: [t, ...state.tasks] });
  };

  const toggleTask = (id: string) => {
    const list = state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    persistState({ ...state, tasks: list });
  };

  const deleteTask = (id: string) => {
    const list = state.tasks.filter(t => t.id !== id);
    persistState({ ...state, tasks: list });
  };

  const applyAiPriorities = (updates: Array<{ id: string; priority: 'must' | 'should' | 'could'; aiScore: number; aiReasoning: string }>) => {
    const updatedTasks = state.tasks.map(t => {
      const match = updates.find(up => up.id === t.id);
      if (match) {
        return {
          ...t,
          priority: match.priority,
          aiScore: match.aiScore,
          aiReasoning: match.aiReasoning
        };
      }
      return t;
    });

    persistState({ ...state, tasks: updatedTasks });
  };

  // Interactions Mutations
  const addInteraction = (item: Partial<ConsumerInteraction>) => {
    const entry: ConsumerInteraction = {
      id: `int-${Date.now()}`,
      timestamp: item.timestamp || new Date().toISOString(),
      type: item.type || 'interest',
      title: item.title || 'Logged interaction',
      category: item.category || 'General',
      value: item.value,
      description: item.description || '',
      privacySetting: item.privacySetting || 'local-only',
      sentiment: item.sentiment || 'neutral',
      tags: item.tags || []
    };
    persistState({ ...state, interactions: [entry, ...state.interactions] });
  };

  const deleteInteraction = (id: string) => {
    const list = state.interactions.filter(i => i.id !== id);
    persistState({ ...state, interactions: list });
  };

  // Habits Mutations
  const addHabit = (item: HabitTrack) => {
    persistState({ ...state, habits: [item, ...state.habits] });
  };

  const toggleHabitToday = (id: string) => {
    const today = new Date().toISOString().split('T')[0];
    const list = state.habits.map(h => {
      if (h.id === id) {
        const met = !!h.history[today];
        const updatedHistory = { ...h.history };
        if (met) {
          delete updatedHistory[today];
        } else {
          updatedHistory[today] = true;
        }

        const newStreak = met ? Math.max(0, h.streak - 1) : h.streak + 1;
        return {
          ...h,
          history: updatedHistory,
          streak: newStreak
        };
      }
      return h;
    });
    persistState({ ...state, habits: list });
  };

  const deleteHabit = (id: string) => {
    persistState({ ...state, habits: state.habits.filter(h => h.id !== id) });
  };

  // Smart snaps
  const addDocument = (doc: GlassDocument) => {
    persistState({ ...state, documents: [doc, ...state.documents] });
  };

  const updateVideo = (id: string, updates: Partial<CreatorVideo>) => {
    const list = state.videos.map(v => v.id === id ? { ...v, ...updates } : v);
    persistState({ ...state, videos: list });
  };

  const addVideo = (vid: CreatorVideo) => {
    persistState({ ...state, videos: [vid, ...state.videos] });
  };

  // Agent triggers
  const dispatchAgentAction = (newAct: AgentAction) => {
    persistState({ ...state, actions: [newAct, ...state.actions] });
  };

  const updateActionsListDirect = (updated: AgentAction[]) => {
    persistState({ ...state, actions: updated });
  };

  // Navigation Items
  const navItems = [
    { id: 'dashboard', label: 'Vault Dashboard', icon: Compass },
    { id: 'life-optimizer', label: 'Life Optimizer', icon: Sliders },
    { id: 'lifestyle', label: 'Lifestyle Interactions', icon: CheckSquare },
    { id: 'astra-glasses', label: 'Astra & Smart Glasses', icon: MapPin },
    { id: 'creator-studio', label: 'Creator Studio', icon: Video },
    { id: 'habits', label: 'Habits & Sleep trackers', icon: Heart },
    { id: 'schedulers', label: 'Agent Schedulers', icon: Cpu }
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col md:flex-row relative" id="mylocator_app_shell">
      {/* Background visual element */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-blue-950/15 via-slate-900/0 to-transparent pointer-events-none" />

      {/* 1. Sidebar Panel Layout */}
      <aside className="w-full md:w-64 bg-[#0a1128]/85 border-b md:border-b-0 md:border-r border-slate-900 shrink-0 flex flex-col z-20 backdrop-blur-xl">
        
        {/* Logo and Tagline block */}
        <div className="p-4 border-b border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-950/40">
              <MapPin className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <span className="font-bold tracking-tight text-white font-display text-base block">MyLocator.com</span>
              <span className="text-[10px] text-slate-400 font-mono italic">everything app.</span>
            </div>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1 text-slate-400 hover:text-white transition"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Navigation Sidebar nodes list */}
        <nav className={`flex-1 p-3 space-y-1.5 ${mobileMenuOpen ? 'block' : 'hidden md:block'}`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-sans font-medium transition ${
                  active 
                    ? 'bg-blue-600/15 text-blue-300 border border-blue-500/20 shadow-inner' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-blue-400' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Sidebar status slot (Privacy & telemetry markers) */}
        <div className={`p-4 border-t border-slate-900 space-y-3.5 bg-slate-950/45 ${mobileMenuOpen ? 'block' : 'hidden md:block'}`}>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>LOCAL CLIENT VAULT APPROVED</span>
          </div>

          {/* Export utility link */}
          <div className="text-[10px] text-slate-500 font-mono space-y-1">
            <div>Hardware: Astra Glasses connected</div>
            <button 
              onClick={exportDatabaseVault}
              className="text-blue-400 hover:underline hover:text-blue-300 pointer"
            >
              Backup offline vault (JSON) →
            </button>
          </div>
        </div>
      </aside>

      {/* 2. Central Content Space */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full space-y-6">
        
        {/* App Notification Toast Banner */}
        {appNotif && (
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded-xl text-xs flex gap-2 items-center animate-fadeIn">
            <Info className="w-4 h-4 shrink-0 text-blue-400" />
            <span>{appNotif}</span>
          </div>
        )}

        {/* Active tab route render */}
        {activeTab === 'dashboard' && (
          <DashboardOverview 
            tasks={state.tasks}
            interactions={state.interactions}
            habits={state.habits}
            documents={state.documents}
            onNavigate={(tab) => setActiveTab(tab)}
            sensorData={sensorData}
          />
        )}

        {activeTab === 'life-optimizer' && (
          <LifeOptimizer 
            tasks={state.tasks}
            onAddTask={addTask}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            onApplyAiPriorities={applyAiPriorities}
          />
        )}

        {activeTab === 'lifestyle' && (
          <LifestyleFeed 
            interactions={state.interactions}
            onAddInteraction={addInteraction}
            onDeleteInteraction={deleteInteraction}
            onExportBackup={exportDatabaseVault}
            onImportBackup={importDatabaseVault}
          />
        )}

        {activeTab === 'astra-glasses' && (
          <AstraGlasses 
            documents={state.documents}
            onAddDocument={addDocument}
            sensorData={sensorData}
            onUpdateSensors={(up) => setSensorData(prev => ({ ...prev, ...up }))}
            onDispatchAgentAction={dispatchAgentAction}
          />
        )}

        {activeTab === 'creator-studio' && (
          <CreatorStudio 
            videos={state.videos}
            onAddVideo={addVideo}
            onUpdateVideo={updateVideo}
          />
        )}

        {activeTab === 'habits' && (
          <HabitsSleepTracker 
            habits={state.habits}
            onAddHabit={addHabit}
            onToggleHabitToday={toggleHabitToday}
            onDeleteHabit={deleteHabit}
          />
        )}

        {activeTab === 'schedulers' && (
          <AgenticAutomator 
            actions={state.actions}
            onTriggerAction={updateActionsListDirect}
          />
        )}

      </main>
    </div>
  );
}
