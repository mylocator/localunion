/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Eye, Mic, Volume2, Camera, Compass, Pin, Sun, Sparkles, 
  Battery, AlertTriangle, Play, Square, Info, Server, HelpCircle
} from 'lucide-react';
import { GlassDocument } from '../types';

interface AstraGlassesProps {
  documents: GlassDocument[];
  onAddDocument: (doc: GlassDocument) => void;
  sensorData: {
    audioLevel: number;
    lightLevel: number;
    locationLabel: string;
    cameraStreaming: boolean;
  };
  onUpdateSensors: (update: Partial<{
    audioLevel: number;
    lightLevel: number;
    locationLabel: string;
    cameraStreaming: boolean;
  }>) => void;
  onDispatchAgentAction: (action: any) => void;
}

export default function AstraGlasses({
  documents,
  onAddDocument,
  sensorData,
  onUpdateSensors,
  onDispatchAgentAction
}: AstraGlassesProps) {
  // Voice Command Terminal state
  const [voiceInput, setVoiceInput] = useState('');
  const [isAiListening, setIsAiListening] = useState(false);
  const [voiceLogs, setVoiceLogs] = useState<Array<{ sender: 'user' | 'assistant'; text: string; actionTrigger?: string; timestamp: Date }>>([
    { sender: 'assistant', text: "Astra Glass Audio Engine active. I am listening and scanning ambient optical feeds. Ask me: 'Where did I leave my keys?' or 'Check my surrounding light level'.", timestamp: new Date() }
  ]);

  // Optical snapshot wizard state
  const [snapObject, setSnapObject] = useState('Keys');
  const [snapDescription, setSnapDescription] = useState('I am dropping my keys inside the blue valet bowl on the credenza entry.');
  const [isSnapping, setIsSnapping] = useState(false);

  // Audio synthesis feedback
  const [speakingText, setSpeakingText] = useState<string | null>(null);

  // Suggested questions
  const preloadedQuestions = [
    "Where did I leave my keys?",
    "Where is my work wallet?",
    "Schedule a business meeting with clients tomorrow",
    "How is the ambient sound noise environment today?"
  ];

  // Simulated Voice Command processing
  const handleVoiceCommand = async (commandStr: string) => {
    if (!commandStr.trim()) return;
    
    // Add User Voice trace to log
    const userLog = { sender: 'user' as const, text: commandStr, timestamp: new Date() };
    setVoiceLogs(prev => [...prev, userLog]);
    setVoiceInput('');
    setIsAiListening(true);

    try {
      // Dispatch server request to Gemini API
      const response = await fetch('/api/vocal-command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          command: commandStr,
          sensorData,
          memories: documents
        })
      });

      const data = await response.json();
      
      const responseText = data.spokenResponse || "MyLocator local voice system is ready.";
      
      // Synthesis simulated trigger
      triggerVoiceSynthesis(responseText);

      // Add AI vocal trace
      setVoiceLogs(prev => [...prev, {
        sender: 'assistant' as const,
        text: responseText,
        actionTrigger: data.actionTriggered ? data.agentTask?.title : undefined,
        timestamp: new Date()
      }]);

      // If an Agentic Scheduler action was triggered, callback to main state
      if (data.actionTriggered && data.agentTask) {
        onDispatchAgentAction({
          triggerType: data.agentTask.triggerType || 'schedule',
          title: data.agentTask.title || 'AI Voice Event',
          description: data.agentTask.description || 'Dealt securely via Astra voice prompt',
          targetUser: data.agentTask.targetUser || 'Family office',
          status: 'completed',
          result: 'Instantiated autonomously from glasses microphone telemetry.',
          automatedTime: 'Voice Immediate Callout'
        });
      }
    } catch (err) {
      console.error(err);
      const offlineMsg = "Vocal command parsing backup completed. Your request has been cataloged privately.";
      setVoiceLogs(prev => [...prev, { sender: 'assistant', text: offlineMsg, timestamp: new Date() }]);
    } finally {
      setIsAiListening(false);
    }
  };

  // Text to Speech Synth mock/simulation (using standard responsive audio-synth cue)
  const triggerVoiceSynthesis = (text: string) => {
    setSpeakingText(text);
    // Use speech synthesis API if browser supports it
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      // Filter for premium voice if available
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
    setTimeout(() => {
      setSpeakingText(null);
    }, 6000);
  };

  // Snaps custom optical anchor document
  const triggerCameraSnap = () => {
    setIsSnapping(true);
    setTimeout(() => {
      const newSnap: GlassDocument = {
        id: `mem-${Date.now()}`,
        timestamp: new Date().toISOString(),
        transcript: snapDescription.trim(),
        tags: ['SmartSnap', 'HandsFree', 'AstraRecall'],
        ambientLightLevel: sensorData.lightLevel,
        ambientAudioLevel: sensorData.audioLevel,
        gpsLocation: { lat: 37.7749, lng: -122.4194, label: sensorData.locationLabel },
        isAnchoredMemory: true,
        associatedObject: snapObject
      };

      onAddDocument(newSnap);
      setIsSnapping(false);
      
      // AI voice receipt
      const acknowledgment = `Smart-Glasses anchor created. Associated object "${snapObject}" is indexed at "${sensorData.locationLabel}" with ambient light coordinates.`;
      triggerVoiceSynthesis(acknowledgment);
      setVoiceLogs(prev => [...prev, {
        sender: 'assistant',
        text: acknowledgment,
        timestamp: new Date()
      }]);
    }, 800);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6" id="astra_glasses_root">
      
      {/* Left 8 Columns: Live Optical Stream & Control Hub */}
      <div className="xl:col-span-8 space-y-6">
        
        {/* Optical HUD Camera Simulator */}
        <div className="p-4 rounded-xl glass-panel border-slate-800 bg-slate-950/80 relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          {/* Overlay Grid markings to look like high-tech glasses */}
          <div className="absolute inset-0 border-2 border-slate-800/15 pointer-events-none grid grid-cols-3 grid-rows-3 m-4">
            <div className="border-r border-b border-slate-800/20" />
            <div className="border-r border-b border-slate-800/20" />
            <div className="border-b border-slate-800/20" />
            <div className="border-r border-b border-slate-800/20" />
            <div className="border-r border-b border-slate-800/20" />
            <div className="border-b border-slate-800/20" />
            <div className="border-r border-slate-800/20" />
            <div className="border-r border-slate-850" />
            <div className="" />
          </div>

          {/* Camera stream view - represented graphically as a real video interface */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-100 bg-slate-950/80 px-2 py-0.5 rounded leading-none border border-slate-800">
              HUD LENS CAMERA
            </span>
          </div>

          <div className="absolute top-4 right-4 z-10 font-mono text-[9px] text-slate-400 text-right space-y-0.5 pointer-events-none bg-slate-950/80 p-1.5 rounded border border-slate-800 leading-normal">
            <div>GPS: {sensorData.locationLabel}</div>
            <div>FPS: 30 • RES: 1080P</div>
            <div>FOV: 120° Transparent Waveguide</div>
          </div>

          {/* Graphical illustration representing what the glasses are seeing */}
          <div className="flex-1 flex flex-col items-center justify-center py-12 relative z-0">
            {/* Visual simulation of key/objects highlighting */}
            <div className="text-center space-y-4">
              <div className="relative inline-block">
                <img 
                  src="https://images.unsplash.com/photo-1510515985-14730641147a?auto=format&fit=crop&q=80&w=600" 
                  alt="Astra workspace focus" 
                  referrerPolicy="no-referrer"
                  className="rounded-lg object-cover max-h-[220px] w-full max-w-[420px] border border-slate-800 opacity-60 filter saturate-100 brightness-90"
                />
                
                {/* Astra bounding overlay */}
                <div className="absolute top-1/3 left-1/4 w-32 h-16 border-2 border-emerald-400 rounded-sm flex flex-col justify-start">
                  <span className="bg-emerald-500 text-slate-950 text-[8px] font-mono px-1 py-0.2 font-bold w-fit uppercase select-none rounded-br-sm leading-none">
                    Object: Car Keys
                  </span>
                  <span className="text-emerald-400 font-mono text-[8px] p-0.5 font-bold select-none leading-none">
                    Confidence: 99.4%
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-300 font-mono italic max-w-sm mx-auto">
                Scanning workspace context. Key anchor mapped automatically.
              </p>
            </div>
          </div>

          {/* Bottom telemetry overlay inside HUD */}
          <div className="z-10 mt-auto flex justify-between items-center bg-slate-950/80 p-3 rounded-lg border border-slate-800 inline-flex w-full">
            <div className="flex gap-4 text-xs font-mono">
              <span className="text-slate-400 flex items-center gap-1">
                <Sun className="w-3.5 h-3.5 text-yellow-400" /> {sensorData.lightLevel} lx
              </span>
              <span className="text-slate-400 flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5 text-sky-400" /> {sensorData.audioLevel} db
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={() => onUpdateSensors({ cameraStreaming: !sensorData.cameraStreaming })}
                className={`py-1 px-3 rounded text-[10px] uppercase font-mono font-bold transition flex items-center gap-1 ${
                  sensorData.cameraStreaming 
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' 
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}
              >
                {sensorData.cameraStreaming ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {sensorData.cameraStreaming ? 'HALT HUD VIDEO FEED' : 'ENGAGE HUD VIDEO FEED'}
              </button>
            </div>
          </div>
        </div>

        {/* Live Manual Telemetry Adjustments and Calibration Panel */}
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35">
          <h3 className="text-xs font-semibold text-slate-200 tracking-tight uppercase font-mono mb-4 text-slate-400">
            Sensor streams calibration & telemetry simulator
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Simulate moving locations or changing environment factors (Noise volume level and surrounding brightness). This feeds instantly into Gemini context decisions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Brightness Calibration Slider */}
            <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-900">
              <div className="flex justify-between items-center text-xs font-mono mb-2">
                <span className="text-slate-400">LUX Brightness:</span>
                <span className="text-yellow-400 font-bold">{sensorData.lightLevel} lx</span>
              </div>
              <input
                type="range"
                min="10"
                max="2000"
                step="50"
                value={sensorData.lightLevel}
                onChange={(e) => onUpdateSensors({ lightLevel: Number(e.target.value) })}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-yellow-500"
              />
            </div>

            {/* Noise meter calibration Slider */}
            <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-900">
              <div className="flex justify-between items-center text-xs font-mono mb-2">
                <span className="text-slate-400">Audio db Level:</span>
                <span className="text-sky-450 font-bold text-sky-400">{sensorData.audioLevel} db</span>
              </div>
              <input
                type="range"
                min="15"
                max="110"
                step="5"
                value={sensorData.audioLevel}
                onChange={(e) => onUpdateSensors({ audioLevel: Number(e.target.value) })}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            {/* Choose GPS Coordinate Node */}
            <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-900">
              <span className="block text-[10px] font-mono text-slate-400 uppercase mb-1.5">
                GPS Location Pin Selector
              </span>
              <select
                value={sensorData.locationLabel}
                onChange={(e) => onUpdateSensors({ locationLabel: e.target.value })}
                className="w-full text-xs px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-md text-slate-200"
              >
                <option value="Skyline Residence Hallway">Skyline Residence Hallway (Home)</option>
                <option value="Bake Kitchen Studio">Bake Kitchen Studio (Home Kitchen)</option>
                <option value="Metropolitan Business Office">Metropolitan Business Office (Work)</option>
                <option value="Peak Climbing Gym">Peak Climbing Gym (Recreation)</option>
                <option value="Suburban Commuting Transit">Suburban Commuting Transit (Travel)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Optical Memory Snapper Wizard */}
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35">
          <div className="flex items-center gap-1.5 mb-2">
            <Camera className="w-4.5 h-4.5 text-emerald-400" />
            <h3 className="text-sm font-semibold text-slate-200 tracking-tight font-display">
              Hands-Free Optical Memory Documentation Snapper
            </h3>
          </div>
          <p className="text-xs text-slate-400 mb-4 font-sans leading-relaxed">
            Snap and log a spatial physical anchor. This represents the glasses camera documenting local environments so hands-free Astra queries can locate them later privately.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            <div className="md:col-span-3">
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">
                Target Object Name
              </label>
              <select
                value={snapObject}
                onChange={(e) => setSnapObject(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none"
              >
                <option value="Keys">🔑 Car Keys</option>
                <option value="Wallet">💼 Private Wallet</option>
                <option value="Glasses">🕶️ AR Reading Glasses</option>
                <option value="Cookbook">📖 Sourdough Cookbook</option>
                <option value="Charger">🔌 Laptop Charger</option>
                <option value="Passports">📂 Travel Passports</option>
              </select>
            </div>

            <div className="md:col-span-6">
              <label className="block text-[10px] font-mono text-slate-500 uppercase mb-1">
                Documentation audio caption (spoken when placing object)
              </label>
              <input
                type="text"
                required
                value={snapDescription}
                onChange={(e) => setSnapDescription(e.target.value)}
                placeholder="e.g. Setting my keys inside the living room blue bowl near bookshelf..."
                className="w-full text-xs px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-100"
              />
            </div>

            <div className="md:col-span-3 flex items-end">
              <button
                onClick={triggerCameraSnap}
                disabled={isSnapping || !snapDescription.trim()}
                className="w-full py-2 px-3 text-xs bg-slate-100 hover:bg-white text-slate-950 hover:text-black font-medium transition rounded-lg h-[36px] flex items-center justify-center gap-1.5"
                id="btn_trigger_optical_snap"
              >
                {isSnapping ? (
                  <>
                    <div className="animate-ping rounded-full h-2 w-2 bg-red-400 shrink-0" />
                    <span>Snapping Frame...</span>
                  </>
                ) : (
                  <>
                    <Camera className="w-3.5 h-3.5" />
                    <span>Snap Memory</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right 4 Columns: Interactive Vocal Command & Sound synthesis */}
      <div className="xl:col-span-4 space-y-6">
        
        {/* Vocal Command Log terminal */}
        <div className="p-5 rounded-xl glass-panel border-slate-800 bg-slate-900/35 h-full flex flex-col justify-between">
          <div className="flex flex-col flex-1 h-full">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-850">
              <div className="flex items-center gap-2">
                <Mic className="text-blue-400 w-4 h-4 animate-pulse" />
                <h3 className="text-xs font-bold font-mono tracking-tight uppercase text-slate-200">
                  Vocal Intelligence Terminal
                </h3>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 bg-slate-950 rounded font-mono text-slate-500">
                Astra v2.5
              </span>
            </div>

            {/* Synthesizer voice notification overlay */}
            {speakingText && (
              <div className="my-2.5 p-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 rounded text-xs flex gap-2 items-center">
                <Volume2 className="w-4 h-4 animate-bounce text-blue-400 shrink-0" />
                <span className="text-[11px] leading-relaxed italic">"Speaking: {speakingText}"</span>
              </div>
            )}

            {/* Voice stream trace logs */}
            <div className="flex-1 overflow-y-auto space-y-3.5 my-4 max-h-[360px] pr-1 scroll-smooth">
              {voiceLogs.map((log, idx) => (
                <div key={idx} className={`space-y-1 ${log.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  <div className={`text-[9px] font-mono font-medium text-slate-500`}>
                    {log.sender === 'user' ? 'Microphone Spoken Audio' : 'AI Glasses Headset' } • {log.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </div>
                  
                  <div className={`inline-block p-3 rounded-xl text-xs max-w-[90%] leading-relaxed ${
                    log.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-slate-950/60 border border-slate-800 text-slate-200 rounded-tl-none font-sans'
                  }`}>
                    {log.text}

                    {log.actionTrigger && (
                      <div className="mt-2 pt-1 border-t border-slate-800 text-[10px] text-emerald-400 font-mono text-left">
                        ⚡ Agent Trigger: {log.actionTrigger}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {isAiListening && (
                <div className="text-left space-y-1">
                  <div className="text-[9px] font-mono text-slate-500">AI Thinking...</div>
                  <div className="p-3 bg-slate-950/20 border border-slate-900 rounded-xl rounded-tl-none text-xs text-slate-400 inline-block">
                    <div className="flex gap-1.5 items-center">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                      <span>Contextualizing audio and lens telemetry...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick recommendations queries */}
          <div className="mb-4 pb-3 border-b border-slate-850">
            <span className="block text-[10px] font-mono text-slate-500 uppercase mb-2">
              Suggested vocal prompts (Tap to trigger)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {preloadedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleVoiceCommand(q)}
                  className="text-[10px] px-2.5 py-1.5 bg-slate-900/60 hover:bg-slate-850 text-slate-300 hover:text-white rounded border border-slate-850/80 transition text-left leading-normal"
                >
                  "{q}"
                </button>
              ))}
            </div>
          </div>

          {/* Microphone Text emulation entry */}
          <div className="relative">
            <input
              type="text"
              placeholder="Speak via glasses mic..."
              value={voiceInput}
              onChange={(e) => setVoiceInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleVoiceCommand(voiceInput)}
              className="w-full text-xs pl-3 pr-10 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-blue-500 font-sans"
            />
            <button
              onClick={() => handleVoiceCommand(voiceInput)}
              disabled={!voiceInput.trim() || isAiListening}
              className="absolute right-1.5 top-1.5 bottom-1.5 px-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center justify-center transition"
            >
              <Mic className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
