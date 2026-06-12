/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Video, Play, Sparkles, Scissors, Sliders, Volume2, 
  Download, Music, Layers, RefreshCw, Type, Info, CheckCircle2 
} from 'lucide-react';
import { CreatorVideo } from '../types';

interface CreatorStudioProps {
  videos: CreatorVideo[];
  onAddVideo: (vid: CreatorVideo) => void;
  onUpdateVideo: (id: string, updates: Partial<CreatorVideo>) => void;
}

export default function CreatorStudio({
  videos,
  onAddVideo,
  onUpdateVideo
}: CreatorStudioProps) {
  const [selectedVidId, setSelectedVidId] = useState<string>(videos[0]?.id || '');
  
  // Choose currently active video
  const activeVideo = videos.find(v => v.id === selectedVidId) || videos[0];

  // Subtitle auto generation inputs
  const [videoPrompt, setVideoPrompt] = useState('Climbing wall completion, looking down with smart glasses, hands free recap');
  const [lyricsPrompt, setLyricsPrompt] = useState('Atmospheric electronic lo-fi rhythm beat for smart glasses recap');
  
  // Actions states
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isMusicLoading, setIsMusicLoading] = useState(false);
  const [generatedTrack, setGeneratedTrack] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // New video creation form
  const [newTitle, setNewTitle] = useState('');
  const [newDuration, setNewDuration] = useState('15');

  const handleCreateVideo = () => {
    if (!newTitle.trim()) return;
    const item: CreatorVideo = {
      id: `vid-${Date.now()}`,
      title: newTitle.trim(),
      fileName: `${newTitle.trim().toLowerCase().replace(/\s+/g, '_')}.mp4`,
      duration: Number(newDuration) || 12,
      url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=600',
      subtitles: [
        { start: 0.5, end: 4.0, text: "Welcome to my private lifestyle vlog..." }
      ],
      speed: 1.0,
      volume: 80,
      filters: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        blur: 0
      },
      overlayText: "MyLocator Live Capture",
      overlayStyle: 'bold',
      createdAt: new Date().toISOString()
    };

    onAddVideo(item);
    setSelectedVidId(item.id);
    setNewTitle('');
    setNotification("New custom footage timeline initialized locally!");
    setTimeout(() => setNotification(null), 3000);
  };

  // call server-side gemini subtitle generator
  const triggerAiSubtitles = async () => {
    if (!activeVideo) return;
    setIsAiLoading(true);
    setNotification(null);

    try {
      const response = await fetch('/api/generate-subtitles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoDescription: videoPrompt,
          duration: activeVideo.duration
        })
      });

      const data = await response.json();
      if (data.subtitles) {
        onUpdateVideo(activeVideo.id, { subtitles: data.subtitles });
        setNotification("Gemini generated timeline-synchronized subtitle transcriptions successfully!");
        setTimeout(() => setNotification(null), 4000);
      }
    } catch (err) {
      console.error(err);
      setNotification("Failed to generate captions. Check your network.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // call Lyria mock music generator
  const generateLyriaBacktrack = () => {
    setIsMusicLoading(true);
    setGeneratedTrack(null);
    setTimeout(() => {
      setIsMusicLoading(false);
      setGeneratedTrack(`Synthesized Audio Track #${Math.floor(Math.random() * 800) + 100}: "${lyricsPrompt}" (30s WAV)`);
      setNotification("Lyria-3 cinematic soundtrack synthesized and laid on video master!");
      setTimeout(() => setNotification(null), 4000);
    }, 1500);
  };

  const exportVideoFinished = () => {
    setNotification("Compiling spatial video overlay metadata... rendering filters... Export completed in Private local storage!");
    setTimeout(() => setNotification(null), 5000);
  };

  return (
    <div className="space-y-6" id="creator_studio_root">
      
      {/* 2-Column Split: Active timeline & Control Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side (8-Cols): Preview Screen & Segment Timeline */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Active footage preview container */}
          <div className="p-4 rounded-xl glass-panel border-slate-800 bg-slate-950/80 relative flex flex-col justify-between min-h-[360px]">
            {activeVideo ? (
              <>
                {/* Header info */}
                <div className="flex justify-between items-center z-10 p-1">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400">Footage timeline:</span>
                    <h2 className="text-sm font-bold text-white tracking-tight">{activeVideo.title}</h2>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {activeVideo.fileName} ({activeVideo.duration}s)
                  </span>
                </div>

                {/* Simulated video frame body */}
                <div className="flex-1 flex items-center justify-center py-6 relative z-0">
                  <div className="text-center relative">
                    <img 
                      src={activeVideo.url} 
                      alt="Footage preview" 
                      referrerPolicy="no-referrer"
                      className="rounded-lg max-h-[220px] object-cover mx-auto opacity-75 border border-slate-700 shadow-2xl"
                      style={{
                        filter: `brightness(${activeVideo.filters.brightness}%) contrast(${activeVideo.filters.contrast}%) saturate(${activeVideo.filters.saturation}%) blur(${activeVideo.filters.blur}px)`
                      }}
                    />

                    {/* Overlay Title watermark block */}
                    {activeVideo.overlayText && (
                      <div className={`absolute select-none pointer-events-none p-2 ${
                        activeVideo.overlayStyle === 'bold' ? 'top-4 left-4 text-white font-extrabold text-sm tracking-wide drop-shadow-md' :
                        activeVideo.overlayStyle === 'minimal' ? 'bottom-4 right-4 text-zinc-300 font-light text-xs font-mono drop-shadow' :
                        activeVideo.overlayStyle === 'vintage' ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-orange-200/80 font-serif text-lg tracking-widest drop-shadow-xl' :
                        'bottom-4 left-4 text-sky-400 font-bold font-mono text-[10px] uppercase tracking-wider'
                      }`}>
                        {activeVideo.overlayText}
                      </div>
                    )}

                    {/* Captions syncing display */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-slate-950/90 text-slate-100 font-sans text-xs px-4 py-2 rounded border border-slate-800 text-center max-w-[85%] font-medium">
                      {activeVideo.subtitles[0]?.text || "No subtitle stream rendered on playback track"}
                    </div>
                  </div>
                </div>

                {/* Video controls strip */}
                <div className="mt-4 p-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span>Speed: {activeVideo.speed}x</span>
                    <span>Volume: {activeVideo.volume}/100</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-500">Duration: 0.0s / {activeVideo.duration}.0s</span>
                    <button 
                      onClick={exportVideoFinished}
                      className="py-1 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded font-sans font-medium hover:text-white transition flex items-center gap-1.5 h-[28px]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Render export</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-500 text-xs">
                Initialize custom video asset utilizing the form.
              </div>
            )}
          </div>

          {/* Frame Trimer / timeline track */}
          {activeVideo && (
            <div className="p-4 rounded-xl glass-panel border-slate-800 bg-slate-900/35 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold font-mono uppercase text-slate-400">
                  Timeline tracks representation
                </h4>
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Scissors className="w-3.5 h-3.5 text-slate-400" /> Start trim: 0.0s | End trim: {activeVideo.duration}.0s
                </span>
              </div>

              {/* Graphical track layers */}
              <div className="space-y-2 font-mono text-[10px]">
                
                {/* Visual Track 1: Footage */}
                <div className="flex items-center gap-2">
                  <span className="w-16 text-slate-400 shrink-0 text-right">FOOTAGE</span>
                  <div className="flex-1 h-6 bg-slate-950/80 border border-slate-850 rounded relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 right-0 bg-blue-500/20 border-x-2 border-blue-400/60" />
                    <span className="absolute left-3 top-1 text-slate-300 font-bold">{activeVideo.fileName}</span>
                  </div>
                </div>

                {/* Visual Track 2: Subtitles */}
                <div className="flex items-center gap-2">
                  <span className="w-16 text-slate-400 shrink-0 text-right">SUBTITLES</span>
                  <div className="flex-1 h-6 bg-slate-950/80 border border-slate-850 rounded relative overflow-hidden flex items-center gap-1.5 px-2">
                    {activeVideo.subtitles.map((sub, idx) => (
                      <div 
                        key={idx} 
                        style={{ width: `${Math.max(15, 100 / activeVideo.subtitles.length)}%` }}
                        className="h-4 bg-purple-500/10 border border-purple-500/30 rounded px-1 text-[8px] text-purple-300 truncate text-center select-none"
                        title={sub.text}
                      >
                        "{sub.text}"
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual Track 3: Backtrack Audio */}
                <div className="flex items-center gap-2">
                  <span className="w-16 text-slate-400 shrink-0 text-right">AUDIO</span>
                  <div className="flex-1 h-6 bg-slate-950/80 border border-slate-850 rounded relative overflow-hidden flex items-center px-3">
                    {generatedTrack ? (
                      <div className="text-[9px] text-teal-400 truncate flex items-center gap-1">
                        <Music className="w-3 h-3 animate-spin text-teal-400" />
                        <span>{generatedTrack}</span>
                      </div>
                    ) : (
                      <span className="text-slate-650 text-[9px] italic">No audio backtracking - standard lapel voice active</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side (4-Cols): Editing HUD parameters & AI services */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Active footage selector & Add footage */}
          <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35">
            <h3 className="text-xs font-semibold uppercase tracking-tight font-mono text-slate-400 mb-2">
              Timeline clip manager
            </h3>

            <div className="space-y-2 mb-4">
              <label className="block text-[10px] font-mono text-slate-500 uppercase">
                Active Clip
              </label>
              <select
                value={selectedVidId}
                onChange={(e) => setSelectedVidId(e.target.value)}
                className="w-full text-xs px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-200"
              >
                {videos.map(v => (
                  <option key={v.id} value={v.id}>
                    {v.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Form to log new smart camera record */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <span className="block text-[10px] font-mono text-slate-500 uppercase">
                Add hands-free footage clip
              </span>
              <input
                type="text"
                placeholder="Clip title, e.g. Social evening dinner"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full text-xs px-3 py-1.5 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Duration (sec)"
                  value={newDuration}
                  onChange={(e) => setNewDuration(e.target.value)}
                  className="w-full text-xs px-3 py-1.5 bg-slate-950/60 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-600 font-mono"
                />
                <button
                  type="button"
                  onClick={handleCreateVideo}
                  disabled={!newTitle.trim()}
                  className="py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded text-xs font-sans transition"
                >
                  Create slot
                </button>
              </div>
            </div>
          </div>

          {/* Filters Adjuster sliders */}
          {activeVideo && (
            <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35">
              <div className="flex items-center gap-1.5 mb-3.5 pb-2 border-b border-slate-850">
                <Sliders className="w-4 h-4 text-blue-400" />
                <h3 className="text-xs font-bold font-mono uppercase text-slate-200">
                  Calibrate Optical Filters
                </h3>
              </div>

              <div className="space-y-3">
                {/* Speed selector */}
                <div>
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                    <span>Footage playback speed:</span>
                    <span className="text-white font-bold">{activeVideo.speed}x</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[0.5, 1.0, 1.5, 2.0].map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => onUpdateVideo(activeVideo.id, { speed: s })}
                        className={`py-1 text-center font-mono text-[10px] rounded border ${
                          activeVideo.speed === s 
                            ? 'border-blue-500 bg-blue-500/10 text-white' 
                            : 'border-slate-850 text-slate-400 hover:bg-slate-950/40'
                        }`}
                      >
                        {s}x
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contrast Slider */}
                <div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
                    <span>Contrast:</span>
                    <span>{activeVideo.filters.contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={activeVideo.filters.contrast}
                    onChange={(e) => onUpdateVideo(activeVideo.id, {
                      filters: { ...activeVideo.filters, contrast: Number(e.target.value) }
                    })}
                    className="w-full h-1 bg-slate-850 rounded accent-blue-500"
                  />
                </div>

                {/* Saturation Slider */}
                <div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
                    <span>Saturation:</span>
                    <span>{activeVideo.filters.saturation}%</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="180"
                    value={activeVideo.filters.saturation}
                    onChange={(e) => onUpdateVideo(activeVideo.id, {
                      filters: { ...activeVideo.filters, saturation: Number(e.target.value) }
                    })}
                    className="w-full h-1 bg-slate-850 rounded accent-blue-500"
                  />
                </div>

                {/* Subtitle Watermark Overlay text */}
                <div>
                  <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">
                    水 水 Subtitle overlay text
                  </label>
                  <input
                    type="text"
                    value={activeVideo.overlayText}
                    onChange={(e) => onUpdateVideo(activeVideo.id, { overlayText: e.target.value })}
                    className="w-full text-xs px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-slate-200"
                    placeholder="None"
                  />
                </div>

                {/* Watermark Overlay Style */}
                <div>
                  <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">
                    水 Overlay Style
                  </label>
                  <select
                    value={activeVideo.overlayStyle}
                    onChange={(e) => onUpdateVideo(activeVideo.id, { overlayStyle: e.target.value as any })}
                    className="w-full text-xs px-2 py-1 bg-slate-950 border border-slate-800 rounded text-slate-200"
                  >
                    <option value="bold">Bold Overlay</option>
                    <option value="minimal">Minimalist light-mono</option>
                    <option value="vintage">Vintage Sepia brand</option>
                    <option value="futuristic">Futuristic green matrix</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* AI Subtitle Prompting */}
          {activeVideo && (
            <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35 space-y-3">
              <div className="flex items-center gap-1.5 pb-2 border-b border-slate-850">
                <Type className="h-4 w-4 text-purple-400" />
                <h3 className="text-xs font-bold font-mono uppercase text-slate-200">
                  Gemini Subtitle Compiler
                </h3>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">
                  Scene description prompt
                </label>
                <textarea
                  value={videoPrompt}
                  onChange={(e) => setVideoPrompt(e.target.value)}
                  className="w-full text-xs px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-slate-200 h-16 resize-none font-sans"
                />
              </div>

              <button
                type="button"
                onClick={triggerAiSubtitles}
                disabled={isAiLoading || !videoPrompt.trim()}
                className="w-full py-2 px-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-xs rounded-lg transition-all flex items-center justify-center gap-1.5"
              >
                {isAiLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white" />
                    <span>Compiling scene captions...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                    <span>Compile sync captions AI →</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Lyria Music Synthesizer backing prompt */}
          {activeVideo && (
            <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35 space-y-3">
              <div className="flex items-center gap-1.5 pb-2 border-b border-slate-850">
                <Music className="h-4 w-4 text-emerald-450 text-emerald-400" />
                <h3 className="text-xs font-bold font-mono uppercase text-slate-200">
                  Lyria-3 Soundtrack Synthesizer
                </h3>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">
                  Background melody theme prompt
                </label>
                <textarea
                  value={lyricsPrompt}
                  onChange={(e) => setLyricsPrompt(e.target.value)}
                  className="w-full text-xs px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-md text-slate-200 h-16 resize-none"
                />
              </div>

              <button
                type="button"
                onClick={generateLyriaBacktrack}
                disabled={isMusicLoading || !lyricsPrompt.trim()}
                className="w-full py-2 px-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-medium text-xs rounded-lg transition-all flex items-center justify-center gap-1.5"
                id="btn_trigger_lyria_backtrack"
              >
                {isMusicLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white" />
                    <span>Synthesizing WAV scale...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Synthesize background audio</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {notification && (
        <div className="p-3 bg-slate-900 border border-blue-900 text-blue-300 text-xs text-center rounded-xl animate-fadeIn">
          {notification}
        </div>
      )}
    </div>
  );
}
