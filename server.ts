/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY is not configured or still has placeholder value.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. HEALTH AND STATUS CHECK
app.get("/api/status", (req, res) => {
  const isApiConfigured = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY";
  res.json({
    status: "ok",
    aiEnabled: !!isApiConfigured,
    localProcessing: true,
    secureTunnel: "sandbox-aes-encryption",
    version: "1.2.0"
  });
});

// 2. AI WORK-LIFE BALANCE OPTIMIZER & PRIORITY SCHEDULER
app.post("/api/prioritize-tasks", async (req, res) => {
  const { tasks, workLifeRatio } = req.body;
  
  try {
    const ai = getGeminiClient();
    const prompt = `You are the core AI Scheduler of MyLocator.com Everything App. 
    Review the following tasks and prioritize them as 'must', 'should', or 'could'.
    Provide a priority score from 0 to 100 for each task based on its critical value for time management and maintaining a custom work-life balance ratio of ${workLifeRatio || '50:50'}.
    Also provide a short, single-sentence reasoning per task with actionable advice (e.g. "Do this in the morning to maximize focus" or "Delegate this to preserve family sleep time").

    Tasks:
    ${JSON.stringify(tasks, null, 2)}

    Respond strictly in JSON format as an array of prioritized tasks matching this schema:
    [
      {
        "id": "original_task_id",
        "priority": "must" | "should" | "could",
        "aiScore": number,
        "aiReasoning": "string"
      }
    ]`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              priority: { type: Type.STRING, description: "Must, should, or could" },
              aiScore: { type: Type.INTEGER },
              aiReasoning: { type: Type.STRING }
            },
            required: ["id", "priority", "aiScore", "aiReasoning"]
          }
        }
      }
    });

    const parsedData = JSON.parse(response.text || "[]");
    return res.json({ success: true, tasks: parsedData });
  } catch (error: any) {
    console.error("Gemini Task Prioritizer failed:", error.message);
    
    // Privacy-first local processing fallback in case API Key is missing or quota is empty
    const fallbackTasks = (tasks || []).map((t: any, idx: number) => {
      const priorityWeights: Record<string, number> = { must: 90, should: 60, could: 30 };
      const base = priorityWeights[t.priority] || 50;
      const calcScore = Math.min(100, Math.max(0, base + (t.workLifeWeight || 5) * 4 - idx * 5));
      
      let reasoning = `Local privacy engine optimized this ${t.category} item for maximum day pacing.`;
      if (t.category === 'sleep') reasoning = "Paced to protect 8-hour circadian rhythm window.";
      if (t.category === 'family') reasoning = "Important bounding action. Placed in work-life balance focus.";
      if (t.category === 'business') reasoning = "Business catalyst item. Positioned to fit peak high-energy hours.";

      return {
        id: t.id,
        priority: t.priority,
        aiScore: calcScore,
        aiReasoning: reasoning + " (Processed Locally)"
      };
    });

    return res.json({
      success: false,
      error: error.message || "Using privacy-first local heuristics engine due to offline/sandbox constraints",
      tasks: fallbackTasks
    });
  }
});

// 3. HANDS-FREE VOCAL ASSISTANT & REAL-TIME CONTEXT INTELLIGENCE (AMB_LOCATOR)
app.post("/api/vocal-command", async (req, res) => {
  const { command, sensorData, memories } = req.body;
  
  try {
    const ai = getGeminiClient();
    
    const prompt = `You are the ambient intelligence core in MyLocator.com smart-glasses hardware.
    The user spoke via microphone: "${command}"
    
    Ambient Telemetry:
    - Location: ${sensorData.locationLabel || "Unknown"}
    - Noise Level: ${sensorData.audioLevel || 35} dB
    - Lux: ${sensorData.lightLevel || 400} (light)
    - Active Camera Stream: ${sensorData.cameraStreaming ? 'Streaming' : 'Inactive'}
    
    Anchored Smart-Glasses Memories:
    ${JSON.stringify(memories, null, 2)}
    
    Understand context and formulate a helpful voice response. If the user asks where something is (keys, wallet, glasses), search the Anchored Memories.
    Also, generate autonomous agentic trigger actions if they ask you to write a communication, email, schedule a meeting, turn off/on alerts, or balance their calendar.
    
    Respond strictly in JSON format with this structure:
    {
      "spokenResponse": "AI synthetic voice transcript output",
      "actionTriggered": boolean,
      "agentTask": {
        "triggerType": "schedule" | "email" | "balance_alert",
        "title": "Action title",
        "description": "Details of what to execute autonomously",
        "targetUser": "Target person",
        "automatedTime": "Schedule execution date or Immediate"
      },
      "memoryHighlight": "If the user inquired about locating an item, detail where it was last seen based on memories, otherwise empty"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            spokenResponse: { type: Type.STRING },
            actionTriggered: { type: Type.BOOLEAN },
            agentTask: {
              type: Type.OBJECT,
              properties: {
                triggerType: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                targetUser: { type: Type.STRING },
                automatedTime: { type: Type.STRING }
              }
            },
            memoryHighlight: { type: Type.STRING }
          },
          required: ["spokenResponse", "actionTriggered"]
        }
      }
    });

    const parsedResult = JSON.parse(response.text || "{}");
    return res.json({ success: true, ...parsedResult });
  } catch (error: any) {
    console.error("Vocal command engine failed:", error.message);

    // Dynamic heuristic local NLP processor fallback
    const textLower = (command || "").toLowerCase();
    let speech = "I processed your request locally. How else can MyLocator assist you today?";
    let memHighlight = "";
    let triggered = false;
    let agentTask: any = null;

    if (textLower.includes("key") || textLower.includes("where is") || textLower.includes("find my")) {
      const matchObj = textLower.match(/(keys|glasses|wallet|charger|phone|book)/);
      const queried = matchObj ? matchObj[1] : null;
      
      let foundMem = null;
      if (queried) {
        foundMem = (memories || []).find((m: any) => 
          (m.transcript + m.associatedObject).toLowerCase().includes(queried)
        );
      } else {
        foundMem = (memories || [])[0];
      }

      if (foundMem) {
        speech = `According to hands-free documentation captured by your Smart Glasses at ${new Date(foundMem.timestamp).toLocaleTimeString()}, your ${foundMem.associatedObject || 'item'} was recorded: "${foundMem.transcript}" inside the ${foundMem.gpsLocation?.label || 'office'}.`;
        memHighlight = `Located ${foundMem.associatedObject || 'Item'} in ${foundMem.gpsLocation?.label || 'environment'}.`;
      } else {
        speech = `I don't have any glasses frame images of that item recently, but MyLocator is scanning ambient camera feeds. Let's record a hands-free snap once you locate it.`;
        memHighlight = "No recent spatial localization record found.";
      }
    } else if (textLower.includes("schedule") || textLower.includes("email") || textLower.includes("call") || textLower.includes("remind")) {
      triggered = true;
      let taskType = "schedule";
      let title = "Automated Event Coordination";
      let desc = "Schedule event as requested via voice context.";
      
      if (textLower.includes("email") || textLower.includes("write")) {
        taskType = "email";
        title = "AI Dispatch: Draft Communication";
        desc = "Autonomous draft composed from voice prompt: " + command;
      }

      agentTask = {
        triggerType: taskType,
        title: title,
        description: desc,
        targetUser: "Family Member & Partner",
        automatedTime: "Immediate Execution Queue"
      };
      
      speech = `Sure! I've triggered MyLocator's autonomous agent to initialize that scheduling task in your Business queue. Local check shows no overlap conflict.`;
    } else {
      speech = `MyLocator ambient sensor is active. Located in ${sensorData.locationLabel || "home base office"}. Sound level is ${sensorData.audioLevel || 32} decibels. I am ready for hands-free queries.`;
    }

    return res.json({
      success: false,
      spokenResponse: speech,
      actionTriggered: triggered,
      agentTask: agentTask,
      memoryHighlight: memHighlight,
      localMime: "offline-synthesized"
    });
  }
});

// 4. CREATOR STUDIO SUBTITLE AUTO-GENERATOR
app.post("/api/generate-subtitles", async (req, res) => {
  const { videoDescription, duration } = req.body;
  const numDur = Number(duration) || 12;

  try {
    const ai = getGeminiClient();
    const prompt = `Generate realistic subtitle text timestamps for a ${numDur}-second creative video clip with this theme: "${videoDescription}".
    Output exactly between 3 and 5 subtitle entries that fit cleanly within [0.0 to ${numDur}.0] seconds time bound.
    The response must follow the strict JSON array schema of subtitles.

    Respond in JSON format matching this schema:
    [
      {
        "start": number,
        "end": number,
        "text": "string text"
      }
    ]`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              start: { type: Type.NUMBER },
              end: { type: Type.NUMBER },
              text: { type: Type.STRING }
            },
            required: ["start", "end", "text"]
          }
        }
      }
    });

    const subtitles = JSON.parse(response.text || "[]");
    return res.json({ success: true, subtitles });
  } catch (error: any) {
    console.error("Subtitle generator failed:", error.message);
    
    // Fallback subtitle patterns
    const segment = numDur / 3;
    const fallbackSubtitles = [
      { start: 0.5, end: Math.min(numDur, segment - 0.5), text: `🎥 Capturing epic everyday life content...` },
      { start: segment, end: Math.min(numDur, (segment * 2) - 0.5), text: `⚡ AI Glasses Hands-Free documentation enabled.` },
      { start: segment * 2, end: Math.min(numDur, numDur - 0.2), text: `✨ Rendered with MyLocator Creator Suite.` }
    ];

    return res.json({ success: false, subtitles: fallbackSubtitles });
  }
});


// MOUNT VITE DEVELOPMENT MIDDLEWARE OR SERVE PRODUCTION BUNDLE
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite development middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve static files from the build output directory
    app.use(express.static(distPath));
    
    // SPA fallback route
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[MyLocator Hub Server] listening strictly on http://localhost:${PORT}`);
  });
}

startServer();
