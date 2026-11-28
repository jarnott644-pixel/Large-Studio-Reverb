import React, { useState, useEffect } from 'react';
import { TabType } from '../types';
import { Shield, ShieldCheck, Zap, Cpu, BarChart3, Layers, Compass, Sparkles, Server, Terminal, FolderLock, Dna, Fingerprint, Search, Network } from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  currentPhaseMW: number;
  onOpenInspector?: (initialId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  currentPhaseMW,
  onOpenInspector,
}) => {
  const [meshTelemetry, setMeshTelemetry] = useState<{
    capacity: number;
    reliability: number;
    mode: string;
  }>({ capacity: 99.6, reliability: 100.0, mode: 'CONTINUOUS_MAX_CAPACITY' });

  useEffect(() => {
    let mounted = true;
    const pollMesh = async () => {
      try {
        const res = await fetch('/v1/mesh/status');
        if (res.ok && mounted) {
          const data = await res.json();
          setMeshTelemetry({
            capacity: data.system_capacity_percent ?? 99.6,
            reliability: data.mutual_reliability_index ?? 100.0,
            mode: data.mode || 'CONTINUOUS_MAX_CAPACITY',
          });
        }
      } catch {
        // Keep last valid telemetry seamlessly
      }
    };
    pollMesh();
    const timer = setInterval(pollMesh, 5000);
    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, []);

  const tabs = [
    { id: 'overview' as TabType, label: 'Paradox & Pillars', icon: Layers },
    { id: 'simulator' as TabType, label: 'Scaling & ROI Simulator', icon: BarChart3, highlight: true },
    { id: 'biocompute' as TabType, label: 'DeepMind Bio-Compute', icon: Dna, badge: 'AlphaFold v6' },
    { id: 'blueprint' as TabType, label: 'Immersion Pod & Telemetry', icon: Zap, badge: 'Live' },
    { id: 'fabric' as TabType, label: 'Silicon Fabric & Tenant OS', icon: Cpu, badge: 'Zero-Egress' },
    { id: 'roadmap' as TabType, label: '10-Year Roadmap', icon: Compass },
    { id: 'binders' as TabType, label: 'Corporate Binders', icon: FolderLock, badge: '5 Binders' },
    { id: 'compliance' as TabType, label: 'Compliance Matrix', icon: ShieldCheck, badge: 'SOC2/ISO' },
    { id: 'orchestrator' as TabType, label: 'Orchestrator (300X)', icon: Terminal, badge: 'Auto-Mesh' },
    { id: 'brand' as TabType, label: 'Brand & Iconography', icon: Sparkles, badge: 'Assets' },
    { id: 'elicitations' as TabType, label: 'Executive Dossiers', icon: Server },
    { id: 'advisor' as TabType, label: 'Gemini Strategic Advisor', icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-900/40 bg-slate-950/90 backdrop-blur-md">
      {/* Top Telemetry & Sovereign Status Bar */}
      <div className="border-b border-slate-900/80 bg-slate-950 px-4 py-1.5 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              SOVEREIGN ENCLAVE: SECURE
            </span>
            <span className="hidden text-slate-700 sm:inline">•</span>
            <button
              onClick={() => setActiveTab('orchestrator')}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan-300 hover:text-cyan-200 transition-colors"
              title="Open Autonomous Mutual-Reliability Agent Mesh Console"
            >
              <Network className="h-3 w-3 text-cyan-400" />
              <span>
                AGENT MESH: <strong className="text-emerald-400">{meshTelemetry.capacity.toFixed(1)}% CAP</strong> •{' '}
                <strong className="text-cyan-300">{meshTelemetry.reliability.toFixed(0)}% REL</strong>
              </span>
            </button>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px]">
            <div className="flex items-center gap-1 text-slate-300">
              <span className="text-slate-500">DESIGN PUE:</span>
              <span className="font-semibold text-cyan-400">&lt;1.05</span>
            </div>
            <div className="flex items-center gap-1 text-slate-300">
              <span className="text-slate-500">RACK DENSITY:</span>
              <span className="font-semibold text-emerald-400">140 kW</span>
            </div>
            <div className="flex items-center gap-1 text-slate-300">
              <span className="text-slate-500">JURISDICTION:</span>
              <span className="font-semibold text-amber-400">100% CANADIAN SOVEREIGN</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-cyan-500/40 bg-slate-950 shadow-md shadow-cyan-500/20">
            <img
              src="/src/assets/images/aether_brand_mark_1789446116206.jpg"
              alt="AETHER Sovereign Brand Mark"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-lg font-extrabold tracking-widest text-slate-100">
                AETHER
              </span>
              <span className="rounded border border-cyan-500/40 bg-cyan-950/60 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-cyan-300">
                SOVEREIGN COMPUTE
              </span>
            </div>
            <p className="text-[11px] font-medium text-slate-400">
              Gigawatt-Scale Clean Infrastructure for Canadian AI Supremacy
            </p>
          </div>
        </div>

        {/* Enclave Inspector & Phase Badge */}
        <div className="flex items-center gap-3">
          {onOpenInspector && (
            <button
              onClick={() => onOpenInspector('520fd334-17aa-4c7f-b87d-08a2aae6e7a4')}
              className="flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-950/60 hover:bg-cyan-900/60 px-3 py-1.5 font-mono text-xs text-cyan-300 transition-colors shadow-sm shadow-cyan-900/20"
              title="Inspect Sovereign Enclave Token & Cryptographic Attestation"
            >
              <Fingerprint className="h-4 w-4 text-cyan-400" />
              <span className="hidden sm:inline font-semibold">Token Inspector</span>
              <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 text-[10px] text-cyan-200">
                520fd334...
              </span>
            </button>
          )}

          <div className="hidden lg:flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3 py-1 font-mono text-xs">
            <span className="text-slate-400">Phase Active:</span>
            <span className="font-bold text-cyan-400">Phase 1 Genesis ({currentPhaseMW} MW)</span>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400 font-semibold">TCO: -35% vs AWS</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6 no-scrollbar">
        <nav className="flex space-x-1 border-t border-slate-900 pt-1 pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'border border-cyan-500/40 bg-cyan-950/60 text-cyan-200 shadow-sm shadow-cyan-500/10'
                    : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
                } ${tab.highlight && !isActive ? 'ring-1 ring-cyan-500/30 text-cyan-300' : ''}`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="rounded bg-cyan-500/10 border border-cyan-500/30 px-1.5 py-0.2 font-mono text-[9px] font-bold text-cyan-300">
                    {tab.badge}
                  </span>
                )}
                {tab.highlight && (
                  <span className="rounded-full bg-cyan-500/20 px-1.5 py-0.2 font-mono text-[9px] font-bold text-cyan-300">
                    LIVE
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
