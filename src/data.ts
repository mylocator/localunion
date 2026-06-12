/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LifeTask, ConsumerInteraction, HabitTrack, GlassDocument, CreatorVideo, AgentAction } from './types';

export const INITIAL_TASKS: LifeTask[] = [
  {
    id: 'task-1',
    title: 'Review family monthly medical insurance statements',
    category: 'family',
    priority: 'must',
    aiScore: 92,
    aiReasoning: 'Important administrative task for family security. AI prioritized peak morning time to avoid late fatigue.',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
    completed: false,
    workLifeWeight: 8,
    notes: 'Verify pediatrician dental checkup copays match.'
  },
  {
    id: 'task-2',
    title: 'Prepare business pitch presentation deck for MyLocator Q3 strategy',
    category: 'business',
    priority: 'must',
    aiScore: 95,
    aiReasoning: 'High business leverage. Schedule this during your peak circadian focus window at 10:00 AM.',
    dueDate: new Date(Date.now() + 172800000).toISOString().split('T')[0], // day after tomorrow
    completed: false,
    workLifeWeight: 9,
    notes: 'Incorporate user growth metrics and hands-free glasses tech-stack integration.'
  },
  {
    id: 'task-3',
    title: 'Do cardiovascular 45min zone-2 run',
    category: 'health',
    priority: 'should',
    aiScore: 84,
    aiReasoning: 'Consistent habits optimize baseline executive capacity by 15%. Scheduled in natural late afternoon light.',
    dueDate: new Date().toISOString().split('T')[0], // today
    completed: true,
    workLifeWeight: 6,
    notes: 'Keep heart rate below 142 bpm.'
  },
  {
    id: 'task-4',
    title: 'Wind down checklist: no screens 1hr prior to sleep cycle',
    category: 'sleep',
    priority: 'must',
    aiScore: 89,
    aiReasoning: 'Critical sleep latency mitigation. Prioritized to support sustained cognitive performance tomorrow.',
    dueDate: new Date().toISOString().split('T')[0], // today
    completed: false,
    workLifeWeight: 7,
    notes: 'Read paper book or engage in light stretching.'
  },
  {
    id: 'task-5',
    title: 'Inspect subscription interest list & auto-renewals',
    category: 'consumer',
    priority: 'could',
    aiScore: 61,
    aiReasoning: 'Secondary consumer optimization. Execute on Friday afternoon when emotional leverage is low.',
    dueDate: new Date(Date.now() + 259200000).toISOString().split('T')[0],
    completed: false,
    workLifeWeight: 4,
    notes: 'Cancel the obsolete design software suite subscription.'
  }
];

export const INITIAL_INTERACTIONS: ConsumerInteraction[] = [
  {
    id: 'int-1',
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    type: 'purchase',
    title: 'Premium Grocery & Bio-Provisions',
    category: 'Consumption',
    value: 124.50,
    description: 'Purchased wild-caught salmon, organic spinach, avocados for weekly health meal prep.',
    privacySetting: 'local-only',
    sentiment: 'positive',
    tags: ['Health', 'Finances', 'Nutrition']
  },
  {
    id: 'int-2',
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(), // 5 hours ago
    type: 'interest',
    title: 'Wearable Tech Review: AR Smart Glasses Optics',
    category: 'Interests',
    description: 'Searched for waveguide transparent lens displays comparison for hands-free camera recording overlays.',
    privacySetting: 'local-only',
    sentiment: 'neutral',
    tags: ['Hobby', 'Glasses', 'Technology']
  },
  {
    id: 'int-3',
    timestamp: new Date(Date.now() - 86400000).toISOString(), // yesterday
    type: 'social',
    title: 'Coffee catchup with Senior Architect Developer',
    category: 'Social Network',
    value: 11.20,
    description: 'Discussed ambient sensor networking protocols and Astra visual recognition memory trees.',
    privacySetting: 'encrypted-vault',
    sentiment: 'positive',
    tags: ['Professional', 'Networking']
  },
  {
    id: 'int-4',
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    type: 'hobby',
    title: 'Bouldering & climbing session',
    category: 'Hobby',
    value: 20.00,
    description: 'Practiced grip strength, core coordination on V4 routes.',
    privacySetting: 'local-only',
    sentiment: 'positive',
    tags: ['Fitness', 'Recreation']
  },
  {
    id: 'int-5',
    timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
    type: 'consumption',
    title: 'Subscription Auto-billing: Video Editing Suite',
    category: 'Consumption',
    value: 29.99,
    description: 'Monthly recurring cloud subscription for premium clip export pipeline.',
    privacySetting: 'local-only',
    sentiment: 'neutral',
    tags: ['Finances', 'Creator Studio']
  }
];

export const INITIAL_HABITS: HabitTrack[] = [
  {
    id: 'hab-1',
    name: 'Hands-Free Life Camera Documentation Snaps',
    category: 'lifestyle',
    streak: 6,
    history: {
      '2026-06-06': true,
      '2026-06-07': true,
      '2026-06-08': true,
      '2026-06-09': true,
      '2026-06-10': true,
      '2026-06-11': true,
    },
    targetWeekly: 7,
    unit: 'snaps',
    currentValue: 4,
    targetValue: 5
  },
  {
    id: 'hab-2',
    name: 'Sleep Consistency (02:00 Hr Variance Limit)',
    category: 'sleep',
    streak: 4,
    history: {
      '2026-06-08': true,
      '2026-06-09': true,
      '2026-06-10': true,
      '2026-06-11': true,
    },
    targetWeekly: 5,
    unit: 'days',
    currentValue: 4,
    targetValue: 5
  },
  {
    id: 'hab-3',
    name: 'Mindful Respiratory Calibrations (Vocal Warmup)',
    category: 'health',
    streak: 11,
    history: {
      '2026-06-01': true,
      '2026-06-02': true,
      '2026-06-03': true,
      '2026-06-04': true,
      '2026-06-05': true,
      '2026-06-06': true,
      '2026-06-07': true,
      '2026-06-08': true,
      '2026-06-09': true,
      '2026-06-10': true,
      '2026-06-11': true,
    },
    targetWeekly: 7,
    unit: 'sessions',
    currentValue: 1,
    targetValue: 1
  }
];

export const INITIAL_GLASS_MEMORIES: GlassDocument[] = [
  {
    id: 'mem-1',
    timestamp: new Date(Date.now() - 3600000 * 3).toISOString(), // 3 hours ago
    transcript: "I am placing my car keys on the brown tray in the entry hallway.",
    tags: ['AstraRecall', 'Localization', 'Home'],
    ambientAudioLevel: 32,
    ambientLightLevel: 250,
    gpsLocation: { lat: 37.7749, lng: -122.4194, label: "Skyline Residence Hallway" },
    isAnchoredMemory: true,
    associatedObject: "Keys"
  },
  {
    id: 'mem-2',
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
    transcript: "Left the work wallet inside the third drawer of the office cherry-wood desk.",
    tags: ['Work', 'Secure', 'Wallet'],
    ambientAudioLevel: 28,
    ambientLightLevel: 500,
    gpsLocation: { lat: 37.7891, lng: -122.4014, label: "Metropolitan Business Office" },
    isAnchoredMemory: true,
    associatedObject: "Wallet"
  },
  {
    id: 'mem-3',
    timestamp: new Date(Date.now() - 3600000 * 32).toISOString(),
    transcript: "Spotted delicious sourdough bread recipe page on page 42 of the crusty bread baking guide.",
    tags: ['Culinary', 'Hobby', 'Cookbook'],
    ambientAudioLevel: 42,
    ambientLightLevel: 650,
    gpsLocation: { lat: 37.7749, lng: -122.4194, label: "Bake Kitchen Studio" },
    isAnchoredMemory: true,
    associatedObject: "Cookbook"
  }
];

export const INITIAL_VIDEOS: CreatorVideo[] = [
  {
    id: 'vid-1',
    title: 'Daily Astra Wearable Vlog Recap #14',
    fileName: 'astra_vlog_14.mp4',
    duration: 15,
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=800',
    subtitles: [
      { start: 0.5, end: 4.2, text: "Just started the day with my hands-free glasses active." },
      { start: 4.5, end: 9.0, text: "MyLocator identified the Hallway Keys location automatically." },
      { start: 9.5, end: 14.5, text: "Work-life balance metrics are fully optimized today." }
    ],
    speed: 1.0,
    volume: 80,
    filters: {
      brightness: 105,
      contrast: 100,
      saturation: 110,
      blur: 0
    },
    overlayText: "MyLocator Daily Log",
    overlayStyle: 'futuristic',
    createdAt: new Date(Date.now() - 86400000).toISOString()
  }
];

export const INITIAL_ACTIONS: AgentAction[] = [
  {
    id: 'act-1',
    triggerType: 'schedule',
    title: 'Synch Business Deck with Partners',
    description: 'Autonomous scheduler resolved common availability to book MyLocator sync for 2:30 PM tomorrow.',
    targetUser: 'Product Partners',
    status: 'completed',
    result: 'Invites dispatched. Google Calendar locked to local clock.',
    automatedTime: '15:15 (Auto Trigger)'
  },
  {
    id: 'act-2',
    triggerType: 'balance_alert',
    title: 'Sleep Overlap Mitigator',
    description: 'Detected a task schedule extending beyond 10 PM. Suggested rescheduling business desk tasks to prevent sleep latency deficit.',
    targetUser: 'Self',
    status: 'completed',
    result: 'Circadian health check passed. Event deferred.',
    automatedTime: '18:40 (Auto Trigger)'
  },
  {
    id: 'act-3',
    triggerType: 'email',
    title: 'Send draft summary to family member',
    description: 'Autocompose email outline of pediatric dentistry receipts following family medical check.',
    targetUser: 'Family Office',
    status: 'pending',
    result: 'Draft composed. Standing by for local privacy unlock.',
    automatedTime: 'Immediate Voice Execution'
  }
];
