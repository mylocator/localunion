/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LifeTask {
  id: string;
  title: string;
  category: 'business' | 'family' | 'health' | 'sleep' | 'consumer' | 'time';
  priority: 'must' | 'should' | 'could';
  aiScore: number; // 0-100 indicating critical optimization value
  aiReasoning: string;
  dueDate: string;
  completed: boolean;
  notes?: string;
  workLifeWeight: number; // 1 to 10 impact on work-life balance
}

export interface ConsumerInteraction {
  id: string;
  timestamp: string;
  type: 'purchase' | 'interest' | 'consumption' | 'hobby' | 'social';
  title: string;
  category: string;
  value?: number; // e.g. amount spent, hours spent, count
  description: string;
  privacySetting: 'local-only' | 'encrypted-vault';
  sentiment: 'positive' | 'neutral' | 'negative';
  tags: string[];
}

export interface HabitTrack {
  id: string;
  name: string;
  category: 'health' | 'sleep' | 'business' | 'family' | 'lifestyle';
  streak: number;
  history: Record<string, boolean>; // date string "YYYY-MM-DD" -> achieved
  targetWeekly: number; // e.g. 5 times
  unit: string;
  currentValue: number;
  targetValue: number;
}

export interface GlassDocument {
  id: string;
  timestamp: string;
  image?: string; // base64 payload or representation
  transcript: string;
  tags: string[];
  ambientAudioLevel?: number; // dB
  ambientLightLevel?: number; // lux
  gpsLocation?: { lat: number; lng: number; label: string };
  isAnchoredMemory: boolean; // Astra recall capability tag (e.g. "my keys are on the kitchen table")
  associatedObject?: string; // "Keys", "Glasses", "Wallet", "Cookbook"
}

export interface CreatorVideo {
  id: string;
  title: string;
  fileName: string;
  duration: number; // in seconds
  url: string; // fallback illustration or placeholder video element
  subtitles: Array<{ start: number; end: number; text: string }>;
  speed: number; // 0.5 - 2.0
  volume: number; // 0-100
  filters: {
    brightness: number;
    contrast: number;
    saturation: number;
    blur: number;
  };
  overlayText: string;
  overlayStyle: 'bold' | 'minimal' | 'vintage' | 'futuristic';
  createdAt: string;
}

export interface AgentAction {
  id: string;
  triggerType: 'schedule' | 'email' | 'balance_alert';
  title: string;
  description: string;
  targetUser: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  result?: string;
  automatedTime: string;
  recipientMail?: string;
}

export interface MyLocatorState {
  tasks: LifeTask[];
  interactions: ConsumerInteraction[];
  habits: HabitTrack[];
  documents: GlassDocument[];
  videos: CreatorVideo[];
  actions: AgentAction[];
}
