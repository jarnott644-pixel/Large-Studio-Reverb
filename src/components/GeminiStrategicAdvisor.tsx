import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Send,
  Loader2,
  Bot,
  User,
  RotateCcw,
  Copy,
  Check,
  Shield,
  ArrowRight,
  Globe,
  MapPin,
  Mic,
  MicOff,
  ExternalLink,
  Compass,
} from 'lucide-react';
import { SimulatorParams, TabType } from '../types';
import { toSafeHttpUrl } from '../utils/sanitize';

interface MessageSource {
  title: string;
  uri: string;
}

interface MessagePlace {
  title: string;
  uri: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  mode?: 'strategic' | 'search' | 'maps';
  sources?: MessageSource[];
  places?: MessagePlace[];
}

interface GeminiStrategicAdvisorProps {
  initialPrompt?: string;
  currentSimulatorParams?: SimulatorParams;
  onNavigateTab: (tab: TabType) => void;
}

export const GeminiStrategicAdvisor: React.FC<GeminiStrategicAdvisorProps> = ({
  initialPrompt,
  currentSimulatorParams,
  onNavigateTab,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `### Welcome to the AETHER Sovereign Strategy & Infrastructure Advisor.
I am powered by **gemini-3.8-flash** with multi-agent grounding tools and **gemini-3.5-transcribe** voice intelligence.

**Grounding Modes Available:**
- 🛡️ **Deep Sovereign Strategy**: Thermodynamic liquid immersion (<1.05 PUE), 68°C heat recapture, and PIPEDA / Protected B sovereign data isolation.
- 🌐 **Google Search Grounded**: Live real-time hyperscaler intelligence, GPU market pricing, energy transition policies, and web citations.
- 📍 **Google Maps Grounded**: Geospatial scouting of Canadian hydro substations, Beauharnois 120kV nodes, and municipal district heating manifolds.
- 🎙️ **Microphone Voice Transcription**: Speak directly into your microphone to transcribe queries using **gemini-3.5-transcribe**.

Select a grounding mode below or ask your custom inquiry.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: 'strategic',
    },
  ]);

  const [input, setInput] = useState('');
  const [advisorMode, setAdvisorMode] = useState<'strategic' | 'search' | 'maps'>('strategic');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // Audio Recording & Transcription State
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (initialPrompt && initialPrompt !== input) {
      setInput(initialPrompt);
    }
  }, [initialPrompt]);

  const quickPrompts = [
    {
      text: 'Draft the comprehensive executive investor pitch deck for AETHER targeting private infrastructure capital.',
      mode: 'strategic' as const,
    },
    {
      text: 'What are the current commercial wholesale electricity rates for industrial data centers across Hydro-Québec and Ontario IESO?',
      mode: 'search' as const,
    },
    {
      text: 'Locate high-voltage substations and industrial district heating plants near Beauharnois, Quebec and Chalk River, Ontario.',
      mode: 'maps' as const,
    },
    {
      text: 'Stress-test Phase 1 cash flows if US hardware tariffs increase chip capex by 25%.',
      mode: 'strategic' as const,
    },
    {
      text: 'Explain how AETHER achieves 100% legal immunity from the US CLOUD Act for Canadian defense workloads.',
      mode: 'strategic' as const,
    },
  ];

  // Start microphone recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        // Stop all audio tracks
        stream.getTracks().forEach((track) => track.stop());

        // Convert Blob to Base64
        setIsTranscribing(true);
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          try {
            const base64Data = (reader.result as string).split(',')[1];
            const res = await fetch('/api/gemini/transcribe', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                audioBase64: base64Data,
                mimeType: 'audio/webm',
              }),
            });
            const data = await res.json();
            if (data.success && data.transcription) {
              setInput((prev) => (prev ? `${prev} ${data.transcription}` : data.transcription));
            } else {
              console.warn('Transcription returned no text:', data);
            }
          } catch (tErr) {
            console.error('Transcription error:', tErr);
          } finally {
            setIsTranscribing(false);
          }
        };
      };

      mediaRecorder.onerror = () => {
        stream.getTracks().forEach((track) => track.stop());
        setIsRecording(false);
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      setIsRecording(false);
      console.error('Microphone access denied or unavailable:', err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: '⚠️ **Microphone Notice**: Microphone access was denied or is not supported in this browser context. Please enter your inquiry via the input field below.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          mode: 'strategic',
        },
      ]);
    }
  };

  // Stop microphone recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSend = async (textToSend?: string, modeOverride?: 'strategic' | 'search' | 'maps') => {
    const query = textToSend || input;
    const activeMode = modeOverride || advisorMode;
    if (!query.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: activeMode,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      if (activeMode === 'search') {
        const res = await fetch('/api/gemini/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query }),
        });
        const data = await res.json();
        if (data.success) {
          const assistantMessage: Message = {
            role: 'assistant',
            content: data.text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            mode: 'search',
            sources: data.sources || [],
          };
          setMessages((prev) => [...prev, assistantMessage]);
        } else {
          throw new Error(data.error || 'Failed to execute Search Grounding');
        }
      } else if (activeMode === 'maps') {
        const res = await fetch('/api/gemini/maps', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query,
            latitude: 45.3134, // Beauharnois Hydro Corridor
            longitude: -73.8967,
          }),
        });
        const data = await res.json();
        if (data.success) {
          const assistantMessage: Message = {
            role: 'assistant',
            content: data.text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            mode: 'maps',
            places: data.places || [],
          };
          setMessages((prev) => [...prev, assistantMessage]);
        } else {
          throw new Error(data.error || 'Failed to execute Maps Grounding');
        }
      } else {
        // Deep Sovereign Strategic Mode
        let systemContext = `You are the Chief Technology & Strategy Officer of AETHER Sovereign Compute Systems, a private-led, gigawatt-scale sovereign AI compute enterprise in Canada.
Solve the Canadian AI Paradox. Core Philosophy: operate without artificial ceilings. Thermodynamic efficiency (<1.05 PUE, 140kW/rack immersion), clean 120kV hydro interconnects, Protected B / Secret air-gapped sovereign isolation.`;

        if (currentSimulatorParams) {
          systemContext += `\n\nCURRENT SIMULATOR TELEMETRY:
- Power Capacity: ${currentSimulatorParams.powerCapacityMW} MW
- Rack Density: ${currentSimulatorParams.rackDensityKW} kW/rack
- Target PUE: ${currentSimulatorParams.pue}
- Clean Electricity Rate: $${currentSimulatorParams.electricityRateCAD} CAD/kWh
- Heat Reuse: ${currentSimulatorParams.heatReusePercentage}% at $${currentSimulatorParams.heatReuseRateCAD} CAD/MWh`;
        }

        const res = await fetch('/api/gemini/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: query,
            systemInstruction: systemContext,
          }),
        });
        const data = await res.json();
        if (data.success && data.text) {
          const assistantMessage: Message = {
            role: 'assistant',
            content: data.text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            mode: 'strategic',
          };
          setMessages((prev) => [...prev, assistantMessage]);
        } else {
          throw new Error(data.error || 'Failed to generate response');
        }
      }
    } catch (err: any) {
      const errorMsg: Message = {
        role: 'assistant',
        content: `**Advisory Notice**: ${err.message}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyMessage = (content: string, index: number) => {
    navigator.clipboard.writeText(content);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>GEMINI 3.8 FLASH GROUNDED ADVISORY CORE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            AETHER Strategic & Grounded Intelligence
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Interactive AI advisor with Google Search Grounding, Google Maps Geospatial Grounding, and Voice Audio Transcription powered by Gemini 3.5.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setAdvisorMode('strategic')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              advisorMode === 'strategic'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Shield className="h-3.5 w-3.5" />
            <span>Deep Strategic</span>
          </button>

          <button
            onClick={() => setAdvisorMode('search')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              advisorMode === 'search'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>Search Grounded</span>
          </button>

          <button
            onClick={() => setAdvisorMode('maps')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              advisorMode === 'maps'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Maps Grounded</span>
          </button>
        </div>
      </div>

      {/* Suggested Prompts */}
      <div className="space-y-2">
        <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider">
          Suggested Grounded Scenarios:
        </span>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {quickPrompts.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setAdvisorMode(item.mode);
                handleSend(item.text, item.mode);
              }}
              className="shrink-0 rounded-lg border border-slate-800 bg-slate-900/80 hover:bg-slate-800 px-3.5 py-2 text-xs text-slate-200 hover:border-cyan-500/40 transition-all text-left max-w-xs sm:max-w-sm line-clamp-1 flex items-center gap-2"
            >
              {item.mode === 'search' ? (
                <Globe className="h-3 w-3 text-blue-400 shrink-0" />
              ) : item.mode === 'maps' ? (
                <MapPin className="h-3 w-3 text-emerald-400 shrink-0" />
              ) : (
                <Shield className="h-3 w-3 text-cyan-400 shrink-0" />
              )}
              <span>&ldquo;{item.text}&rdquo;</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-6 space-y-4 min-h-[480px] max-h-[640px] overflow-y-auto">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${
              msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`p-2 rounded-xl shrink-0 ${
                msg.role === 'user'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'bg-slate-800 text-cyan-400 border border-slate-700'
              }`}
            >
              {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            <div
              className={`rounded-2xl p-4 sm:p-5 max-w-3xl space-y-3 relative group ${
                msg.role === 'user'
                  ? 'bg-cyan-950/70 border border-cyan-500/30 text-slate-100 rounded-tr-none'
                  : 'bg-slate-950/80 border border-slate-800 text-slate-200 rounded-tl-none'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-b border-slate-800/60 pb-1.5">
                <div className="flex items-center gap-1.5">
                  <span>{msg.role === 'user' ? 'EXECUTIVE QUERY' : 'AETHER ADVISORY RESPONSE'}</span>
                  {msg.mode && (
                    <span className="px-1.5 py-0.2 rounded bg-slate-800 text-[9px] uppercase font-bold text-slate-300">
                      {msg.mode}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span>{msg.timestamp}</span>
                  {msg.role === 'assistant' && (
                    <button
                      onClick={() => copyMessage(msg.content, idx)}
                      className="text-slate-400 hover:text-white transition-colors"
                      title="Copy response"
                    >
                      {copiedIndex === idx ? (
                        <Check className="h-3 w-3 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </button>
                  )}
                </div>
              </div>

              <div className="prose prose-invert prose-xs sm:prose-sm max-w-none whitespace-pre-wrap leading-relaxed">
                {msg.content}
              </div>

              {/* Display Search Grounding Sources */}
              {msg.sources && msg.sources.length > 0 && (
                <div className="pt-3 border-t border-slate-800/80 space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-blue-400">
                    <Globe className="h-3.5 w-3.5" />
                    <span>GOOGLE SEARCH GROUNDING CITATIONS:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {msg.sources.map((src, sIdx) => (
                      <a
                        key={sIdx}
                        href={toSafeHttpUrl(src.uri, 'https://www.google.com/search')}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/50 rounded text-[11px] text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
                      >
                        <span className="truncate max-w-[200px]">{src.title}</span>
                        <ExternalLink className="h-3 w-3 text-slate-500" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Display Maps Grounding Places */}
              {msg.places && msg.places.length > 0 && (
                <div className="pt-3 border-t border-slate-800/80 space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-400">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>GOOGLE MAPS GROUNDED SITES:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {msg.places.map((place, pIdx) => (
                      <a
                        key={pIdx}
                        href={toSafeHttpUrl(place.uri, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.title)}`)}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/50 rounded text-[11px] text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
                      >
                        <span className="truncate max-w-[220px]">{place.title}</span>
                        <ExternalLink className="h-3 w-3 text-slate-500" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-slate-800 text-cyan-400 border border-slate-700">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-2xl rounded-tl-none bg-slate-950/80 border border-slate-800 p-4 max-w-md flex items-center gap-3">
              <Loader2 className="h-4 w-4 text-cyan-400 animate-spin" />
              <span className="font-mono text-xs text-slate-400">
                {advisorMode === 'search'
                  ? 'Grounded Google Search query executing...'
                  : advisorMode === 'maps'
                  ? 'Grounded Google Maps geospatial scout querying...'
                  : 'Synthesizing infrastructure intelligence...'}
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Voice Status Indicator */}
      {isRecording && (
        <div className="p-2.5 bg-red-950/80 border border-red-500/60 rounded-xl text-xs text-red-200 flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            <span className="font-semibold font-mono">RECORDING AUDIO... Speak clearly into microphone</span>
          </div>
          <button
            type="button"
            onClick={stopRecording}
            className="px-2.5 py-1 bg-red-600 hover:bg-red-500 text-white rounded text-[11px] font-bold"
          >
            Finish & Transcribe
          </button>
        </div>
      )}

      {isTranscribing && (
        <div className="p-2.5 bg-cyan-950/80 border border-cyan-500/60 rounded-xl text-xs text-cyan-200 flex items-center gap-2">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-cyan-400" />
          <span className="font-mono">Transcribing audio via gemini-3.5-transcribe...</span>
        </div>
      )}

      {/* Input Box with Mic Button */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2"
      >
        <div className="relative flex-1">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              advisorMode === 'search'
                ? 'Search web for live hyperscaler pricing, power availability, or AI news...'
                : advisorMode === 'maps'
                ? 'Search for Canadian hydro dams, 120kV substations, or heat distribution networks...'
                : 'Ask anything on sovereign compute economics, PUE physics, or 90-day execution...'
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
            disabled={isLoading || isRecording}
          />
        </div>

        {/* Microphone Button for gemini-3.5-transcribe */}
        <button
          type="button"
          onClick={isRecording ? stopRecording : startRecording}
          className={`p-3 rounded-xl border transition-all flex items-center justify-center shrink-0 ${
            isRecording
              ? 'bg-red-600 border-red-500 text-white animate-pulse'
              : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-300 hover:text-cyan-400'
          }`}
          title={isRecording ? 'Stop Recording' : 'Voice Input (gemini-3.5-transcribe)'}
        >
          {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        </button>

        <button
          type="submit"
          disabled={!input.trim() || isLoading || isRecording}
          className="rounded-xl bg-cyan-500 px-5 py-3 text-slate-950 font-semibold hover:bg-cyan-400 disabled:opacity-40 transition-all flex items-center gap-2 text-xs sm:text-sm shrink-0 shadow-lg shadow-cyan-500/20"
        >
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          <span>Send</span>
        </button>
      </form>
    </div>
  );
};
