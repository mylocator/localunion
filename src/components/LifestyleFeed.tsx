/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  DollarSign, Hash, Heart, Shield, Sparkles, Filter, Plus, 
  Trash2, ThumbsUp, ThumbsDown, MessageSquare, Compass, Info, FileUp, FileDown
} from 'lucide-react';
import { ConsumerInteraction } from '../types';

interface LifestyleFeedProps {
  interactions: ConsumerInteraction[];
  onAddInteraction: (item: Partial<ConsumerInteraction>) => void;
  onDeleteInteraction: (id: string) => void;
  onExportBackup: () => void;
  onImportBackup: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function LifestyleFeed({
  interactions,
  onAddInteraction,
  onDeleteInteraction,
  onExportBackup,
  onImportBackup
}: LifestyleFeedProps) {
  // Filter settings
  const [activeFilter, setActiveFilter] = useState<'all' | 'purchase' | 'interest' | 'consumption' | 'hobby' | 'social'>('all');
  
  // Create state
  const [type, setType] = useState<ConsumerInteraction['type']>('purchase');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [value, setValue] = useState('');
  const [description, setDescription] = useState('');
  const [privacy, setPrivacy] = useState<ConsumerInteraction['privacySetting']>('local-only');
  const [sentiment, setSentiment] = useState<ConsumerInteraction['sentiment']>('positive');
  const [tagsText, setTagsText] = useState('');

  const [notif, setNotif] = useState<string | null>(null);

  // Filter logic
  const filteredList = interactions.filter(i => {
    if (activeFilter === 'all') return true;
    return i.type === activeFilter;
  });

  // Calculations
  const stats = {
    purchases: interactions.filter(i => i.type === 'purchase').reduce((sum, item) => sum + (item.value || 0), 0),
    hobbies: interactions.filter(i => i.type === 'hobby').length,
    interests: interactions.filter(i => i.type === 'interest').length,
    socials: interactions.filter(i => i.type === 'social').length,
  };

  const handleSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddInteraction({
      type,
      title: title.trim(),
      category: category.trim() || 'General',
      value: value ? Number(value) : undefined,
      description: description.trim(),
      privacySetting: privacy,
      sentiment,
      tags: tagsText ? tagsText.split(',').map(t => t.trim()) : [],
      timestamp: new Date().toISOString()
    });

    setTitle('');
    setCategory('');
    setValue('');
    setDescription('');
    setTagsText('');
    setNotif("Interaction encrypted and written to local sandbox securely!");
    setTimeout(() => setNotif(null), 3000);
  };

  return (
    <div className="space-y-6" id="lifestyle_feed_root">
      
      {/* 1. Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl relative overflow-hidden">
          <div className="text-[10px] text-zinc-400 font-mono uppercase">Total Purchases</div>
          <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">${stats.purchases.toFixed(2)}</div>
          <div className="text-[9px] text-slate-500 font-mono mt-1">Encrypted on system</div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl">
          <div className="text-[10px] text-zinc-400 font-mono uppercase">Hobbies Logged</div>
          <div className="text-2xl font-bold font-mono text-amber-400 mt-1">{stats.hobbies}</div>
          <div className="text-[9px] text-slate-500 font-mono mt-1">Recreation interactions active</div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl">
          <div className="text-[10px] text-zinc-400 font-mono uppercase">Interest Indicators</div>
          <div className="text-2xl font-bold font-mono text-indigo-400 mt-1">{stats.interests}</div>
          <div className="text-[9px] text-slate-500 font-mono mt-1">Unrequested ad profiles blocked</div>
        </div>

        <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl">
          <div className="text-[10px] text-zinc-400 font-mono uppercase">Social Engagements</div>
          <div className="text-2xl font-bold font-mono text-sky-400 mt-1">{stats.socials}</div>
          <div className="text-[9px] text-slate-500 font-mono mt-1">Network integration safe</div>
        </div>
      </div>

      {/* 2. Privacy Alert & Backup Row */}
      <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-2.5">
          <Shield className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-emerald-300">Privacy Guarantee: Local-Processing Enforcement</h4>
            <p className="text-[11px] text-slate-300 max-w-2xl leading-normal mt-0.5">
              MyLocator.com stores and processes every payment entry, location scan, and social metadata index inside your browser sandbox. No user profile is aggregated or sold.
            </p>
          </div>
        </div>
        
        {/* Backup hooks */}
        <div className="flex gap-2 shrink-0">
          <button
            onClick={onExportBackup}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-lg text-xs transition"
          >
            <FileDown className="w-3.5 h-3.5 text-slate-400" />
            <span>Export DB Vault</span>
          </button>
          
          <label className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-lg text-xs cursor-pointer transition">
            <FileUp className="w-3.5 h-3.5 text-slate-400" />
            <span>Import DB Vault</span>
            <input
              type="file"
              accept=".json"
              onChange={onImportBackup}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* 3. Main Split Panel: Add Entry + Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Create Entry */}
        <div className="lg:col-span-4 p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35 h-fit">
          <h3 className="text-sm font-semibold text-slate-200 tracking-tight flex items-center gap-1.5 mb-4 font-display">
            <Plus className="w-4 h-4 text-emerald-400" />
            Log Consumer Interaction
          </h3>

          <form onSubmit={handleSub} className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                Interaction Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ConsumerInteraction['type'])}
                className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200"
              >
                <option value="purchase">Purchase (Finance/Spent)</option>
                <option value="interest">Interest (A AR, Tech, Topic Search)</option>
                <option value="consumption">Consumption (Food, Media, Resource)</option>
                <option value="hobby">Hobby (climbing, writing, etc)</option>
                <option value="social">Social Network Interaction</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                Record Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sourdough baking flour purchase"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                  Category
                </label>
                <input
                  type="text"
                  placeholder="e.g. Baking, AR, Friends"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                  Value ($ or Hours)
                </label>
                <input
                  type="number"
                  step="any"
                  placeholder="e.g. 15.50"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-100 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                Sentiment Context
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'positive', label: 'Positive', icon: ThumbsUp, color: 'text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10' },
                  { id: 'neutral', label: 'Neutral', icon: Compass, color: 'text-zinc-300 bg-zinc-500/5 hover:bg-zinc-500/10' },
                  { id: 'negative', label: 'Negative', icon: ThumbsDown, color: 'text-red-400 bg-red-500/5 hover:bg-red-500/10' }
                ].map(opt => {
                  const IconComp = opt.icon;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSentiment(opt.id as any)}
                      className={`flex items-center justify-center gap-1.5 py-2 px-1 border rounded-lg text-[11px] font-medium transition ${opt.color} ${
                        sentiment === opt.id 
                          ? 'border-blue-500 bg-blue-500/10 text-white' 
                          : 'border-slate-800/80 text-zinc-400'
                      }`}
                    >
                      <IconComp className="w-3.5 h-3.5" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                Secure Details & Insights
              </label>
              <textarea
                required
                placeholder="Provide behavioral notes, e.g. Met Architect to discuss project. High-yield social interaction..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200 h-20 resize-none font-sans"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-400 uppercase mb-1">
                Private Tags (comma-separated)
              </label>
              <input
                type="text"
                placeholder="e.g. professional, wellness, spendings"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-100"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition shadow-lg shadow-emerald-950/20"
            >
              Log Entry in Private Vault →
            </button>
          </form>

          {notif && (
            <div className="mt-3 p-2.5 bg-emerald-500/15 border border-emerald-500/25 rounded-md text-[11px] text-emerald-400 text-center animate-fadeIn">
              {notif}
            </div>
          )}
        </div>

        {/* Right Side: Ledger Table */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Filters Bar */}
          <div className="flex gap-1 overflow-x-auto pb-2 border-b border-slate-850">
            {[
              { id: 'all', label: 'All ledger items' },
              { id: 'purchase', label: 'Purchases ($)' },
              { id: 'interest', label: 'Interests & searches' },
              { id: 'consumption', label: 'Consumptions' },
              { id: 'hobby', label: 'Hobbies/Recreation' },
              { id: 'social', label: 'Social Interactions' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs transition font-sans whitespace-nowrap ${
                  activeFilter === tab.id
                    ? 'bg-slate-850 text-white border border-slate-700 font-medium'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
            {filteredList.length === 0 ? (
              <div className="text-center p-12 bg-slate-900/10 border border-slate-800 text-slate-500 text-xs rounded-xl">
                No local ledger entries found in this category. Apply are filters or document one on the Left!
              </div>
            ) : (
              filteredList.map(item => {
                const badgeStyle: Record<string, string> = {
                  purchase: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                  hobby: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                  interest: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
                  consumption: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
                  social: 'bg-sky-500/10 text-sky-400 border-sky-500/20'
                };

                return (
                  <div
                    key={item.id}
                    className="p-4 bg-slate-900/20 border border-slate-800/80 rounded-xl hover:bg-slate-900/40 transition flex items-start gap-4"
                  >
                    {/* Sentiment Icon indicator */}
                    <div className="shrink-0 pt-0.5">
                      {item.sentiment === 'positive' && (
                        <div className="w-7 h-7 rounded-full bg-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                          <ThumbsUp className="w-3.5 h-3.5" />
                        </div>
                      )}
                      {item.sentiment === 'neutral' && (
                        <div className="w-7 h-7 rounded-full bg-zinc-500/5 border border-zinc-500/20 flex items-center justify-center text-zinc-400">
                          <Compass className="w-3.5 h-3.5" />
                        </div>
                      )}
                      {item.sentiment === 'negative' && (
                        <div className="w-7 h-7 rounded-full bg-red-400/5 border border-red-500/20 flex items-center justify-center text-red-400">
                          <ThumbsDown className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>

                    {/* Meta info & Description */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                        <span className={`text-[9px] uppercase font-mono px-1.5 py-0.5 rounded border ${badgeStyle[item.type] || 'text-slate-400 border-slate-800'}`}>
                          {item.type}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          {new Date(item.timestamp).toLocaleString()}
                        </span>
                        <span className="text-[10px] bg-slate-950/80 px-1.5 py-0.5 text-zinc-400 rounded-sm font-mono text-[9px] border border-slate-800">
                          📂 {item.category}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-100">{item.title}</h4>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.description}</p>

                      {/* Display sub-tags array */}
                      {item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {item.tags.map((tag, idx) => (
                            <span 
                              key={idx} 
                              className="text-[9px] px-1.5 py-0.2 bg-slate-950 text-slate-500 rounded border border-slate-850 font-mono"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Numeric value / cost column */}
                    {item.value !== undefined && (
                      <div className="text-right shrink-0">
                        <span className="text-sm font-mono font-bold text-white block">
                          {item.type === 'purchase' ? `$${item.value.toFixed(2)}` : `${item.value} hrs`}
                        </span>
                        <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1 py-0.2 rounded font-mono border border-emerald-500/20 mt-1 inline-block">
                          local
                        </span>
                      </div>
                    )}

                    {/* Delete button */}
                    <button
                      onClick={() => onDeleteInteraction(item.id)}
                      className="text-slate-600 hover:text-red-400 transition shrink-0 p-1 mt-0.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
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
