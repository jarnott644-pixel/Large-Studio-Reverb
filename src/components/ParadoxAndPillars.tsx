import React, { useState } from 'react';
import { PARADOX_FACTS, CORE_PHILOSOPHY, OPERATIONAL_PILLARS } from '../data/blueprintData';
import { TabType } from '../types';
import { AlertTriangle, ArrowRight, ShieldCheck, Zap, Cpu, Network, Coins, CheckCircle2, ChevronRight } from 'lucide-react';

interface ParadoxAndPillarsProps {
  onNavigateTab: (tab: TabType) => void;
}

export const ParadoxAndPillars: React.FC<ParadoxAndPillarsProps> = ({ onNavigateTab }) => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('pillar-1');

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return Zap;
      case 'Cpu': return Cpu;
      case 'Network': return Network;
      case 'Coins': return Coins;
      default: return Zap;
    }
  };

  const activePillar = OPERATIONAL_PILLARS.find((p) => p.id === selectedPillarId) || OPERATIONAL_PILLARS[0];
  const ActiveIcon = getPillarIcon(activePillar.icon);

  return (
    <div className="space-y-10 py-6">
      {/* Hero Banner / Problem Statement */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-950/40 px-3 py-1 font-mono text-xs font-semibold text-red-400">
            <AlertTriangle className="h-3.5 w-3.5" />
            CRITICAL NATIONAL BOTTLENECK: THE CANADIAN AI PARADOX
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Canada Pioneers Foundational AI. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
              Foreign Cloud Hyperscalers Own the Compute.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Despite birthplace institutions like <strong>Mila</strong>, the <strong>Vector Institute</strong>, and <strong>Amii</strong> producing the foundational architectures of modern deep learning, Canada suffers from an acute sovereign compute deficit. To bridge this divide, AETHER builds a private-led, gigawatt-scale sovereign infrastructure enterprise engineered for unconstrained execution.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onNavigateTab('simulator')}
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition-all hover:bg-cyan-400 active:scale-95"
            >
              Launch Scaling & ROI Simulator
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigateTab('brand')}
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-950/40 px-5 py-2.5 text-sm font-medium text-cyan-200 transition-all hover:bg-cyan-900/60"
            >
              Explore Brand System & Assets
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigateTab('elicitations')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-200 transition-all hover:bg-slate-800 hover:text-white"
            >
              Review Investor & Technical Dossiers
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Sovereign Mesh Corridor Geospatial Visual Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-slate-950 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto h-64 sm:h-80 lg:h-96">
            <img
              src="/src/assets/images/aether_sovereign_mesh_1789446141059.jpg"
              alt="Pan-Canadian Sovereign Mesh Corridor Geospatial Visualization"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950"></div>
            <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur border border-slate-700/80 px-2.5 py-1 rounded-lg font-mono text-[10px] text-emerald-400 font-bold flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              PAN-CANADIAN MESH TELEMETRY // 4 SOVEREIGN NODES ACTIVE
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4 bg-slate-950/90">
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                Geospatial Cyber-Sovereignty
              </span>
              <h3 className="text-xl font-bold text-white leading-snug">
                Zero Foreign Cross-Border Transit. Dedicated Dark Fiber Backbone.
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                AETHER links Hydro-Québec and Bruce Nuclear clean energy generation zones to Montreal, Ottawa, and Toronto foundational compute clusters over private DWDM optical fiber paths. Protected by hardware enclave security perimeter shields.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono text-xs">
              <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
                <span className="text-slate-500 text-[10px] block">Inter-Node Latency</span>
                <span className="text-cyan-300 font-bold">&lt; 3.8 ms RTT</span>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
                <span className="text-slate-500 text-[10px] block">CLOUD Act Exposure</span>
                <span className="text-emerald-400 font-bold">0% Absolute</span>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
                <span className="text-slate-500 text-[10px] block">Clean Power Share</span>
                <span className="text-emerald-300 font-bold">99.8% Hydro/Nuclear</span>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
                <span className="text-slate-500 text-[10px] block">Capacity Target</span>
                <span className="text-cyan-300 font-bold">1.25 GW by 2035</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Jurisdiction: RCMP Protected B</span>
              <button
                onClick={() => onNavigateTab('brand')}
                className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold"
              >
                <span>View Design System</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Structural Flaws of Conventional Public Programs */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              The 3 Fundamental Flaws in Current Strategy
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Why the $2B federal strategy and legacy utility models cannot solve the sovereign deficit
            </p>
          </div>
          <span className="font-mono text-xs text-cyan-400 font-medium">
            STRUCTURAL ANALYSIS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PARADOX_FACTS.threeFlaws.map((flaw, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-6 space-y-4 transition-all hover:border-slate-700 hover:bg-slate-900/80"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-400">
                  DEFICIT VECTOR 0{idx + 1}
                </span>
                <span className="rounded-full bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                  {flaw.tag}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white leading-snug">
                {flaw.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {flaw.description}
              </p>

              <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3 space-y-1">
                <div className="text-2xl font-extrabold font-mono text-cyan-400">
                  {flaw.metric}
                </div>
                <div className="text-[11px] font-semibold text-slate-300">
                  {flaw.metricLabel}
                </div>
                <div className="text-[10px] text-slate-300">
                  {flaw.comparison}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Philosophy Callout */}
      <section className="rounded-xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-slate-900 to-slate-950 p-6 sm:p-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <ShieldCheck className="h-4 w-4" />
            AETHER CORE OPERATING PHILOSOPHY
          </div>
          <blockquote className="text-base sm:text-xl font-medium italic text-slate-100 leading-relaxed">
            "{CORE_PHILOSOPHY.quote}"
          </blockquote>
          <p className="text-xs sm:text-sm text-slate-400 font-mono">
            {CORE_PHILOSOPHY.mission}
          </p>
        </div>
      </section>

      {/* Four Operational Pillars Interactive Module */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              The Four Operational Pillars
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              The architectural foundation of AETHER Sovereign Compute Systems
            </p>
          </div>
          <span className="font-mono text-xs text-emerald-400 font-medium">
            GIGAWATT-SCALE BLUEPRINT
          </span>
        </div>

        {/* Pillar Selection Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {OPERATIONAL_PILLARS.map((pillar) => {
            const Icon = getPillarIcon(pillar.icon);
            const isSelected = selectedPillarId === pillar.id;
            return (
              <button
                key={pillar.id}
                onClick={() => setSelectedPillarId(pillar.id)}
                className={`flex flex-col text-left rounded-xl p-4 transition-all duration-200 border ${
                  isSelected
                    ? 'border-cyan-500/60 bg-cyan-950/40 shadow-lg shadow-cyan-500/10'
                    : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-3">
                  <span className="font-mono text-xs font-bold text-slate-400">
                    PILLAR {pillar.number}
                  </span>
                  <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-400'}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h4 className="text-sm font-bold text-white line-clamp-1 mb-1">
                  {pillar.title}
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-2">
                  {pillar.tagline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Pillar Detailed View */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-xl border border-cyan-500/30 bg-cyan-950/60 text-cyan-400 shadow-inner">
                <ActiveIcon className="h-7 w-7" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-cyan-400">
                    PILLAR {activePillar.number}
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-xs text-slate-400 font-medium">
                    {activePillar.subtitle}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  {activePillar.title}
                </h3>
                <p className="text-sm text-slate-300 max-w-3xl pt-1">
                  {activePillar.description}
                </p>
              </div>
            </div>

            <button
              onClick={() => onNavigateTab(activePillar.id === 'pillar-1' ? 'blueprint' : activePillar.id === 'pillar-2' ? 'fabric' : activePillar.id === 'pillar-4' ? 'simulator' : 'advisor')}
              className="inline-flex items-center gap-1.5 self-start lg:self-center whitespace-nowrap rounded-lg border border-cyan-500/30 bg-cyan-950/30 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-300 transition-all hover:bg-cyan-900/40"
            >
              Explore In-Depth Module
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Key Innovations */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
              Tactical Innovations & Implementations
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activePillar.keyInnovations.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">{item.title}</span>
                    <span className="font-mono text-xs font-extrabold text-emerald-400">
                      {item.stat}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="border-t border-slate-900 pt-2 font-mono text-[10px] text-slate-400">
                    BENCHMARK: {item.statLabel}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Thermodynamics or Engineering Specs Grid */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-400">
              Technical & Operating Baseline
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {activePillar.thermodynamicsOrSpecs.map((spec, idx) => (
                <div key={idx} className="rounded-lg border border-slate-800/60 bg-slate-950/50 p-3.5 space-y-1">
                  <div className="text-[11px] font-mono text-slate-400">{spec.label}</div>
                  <div className="text-sm sm:text-base font-bold text-cyan-300 font-mono">{spec.value}</div>
                  <div className="text-[10px] text-slate-400">{spec.sublabel}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Comparison Table: Legacy Hyperscaler vs AETHER */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-white">
              Comparative Benchmark: US Hyperscaler vs. AETHER Sovereign System
            </h3>
            <p className="text-xs text-slate-400">
              Real economic, thermodynamic, and regulatory metrics
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-bold text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="h-3.5 w-3.5" />
            35% LOWER TOTAL COST OF OWNERSHIP
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-mono">
                <th className="py-3 px-4">Performance Dimension</th>
                <th className="py-3 px-4">Foreign Hyperscaler (AWS/GCP in US)</th>
                <th className="py-3 px-4 text-cyan-400 font-bold">AETHER Sovereign Infrastructure</th>
                <th className="py-3 px-4 text-emerald-400 font-bold">AETHER Advantage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td className="py-3 px-4 font-semibold text-white">Power Source & Grid Origin</td>
                <td className="py-3 px-4 text-slate-400">PJM/ERCOT fossil-heavy grid mix (coal/gas)</td>
                <td className="py-3 px-4 text-cyan-300 font-medium">100% Hydro-Québec & Bruce Nuclear direct</td>
                <td className="py-3 px-4 text-emerald-400 font-mono">Zero Carbon (-98.5% CO2e)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-white">Cooling Power Usage Effectiveness (PUE)</td>
                <td className="py-3 px-4 text-slate-400">1.45 – 1.58 (Air chillers & cooling towers)</td>
                <td className="py-3 px-4 text-cyan-300 font-medium">1.038 (Direct two-phase immersion)</td>
                <td className="py-3 px-4 text-emerald-400 font-mono">92% parasitic power reduction</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-white">Physical Rack Density</td>
                <td className="py-3 px-4 text-slate-400">15 kW – 35 kW / Rack max</td>
                <td className="py-3 px-4 text-cyan-300 font-medium">120 kW – 150 kW / Rack</td>
                <td className="py-3 px-4 text-emerald-400 font-mono">4.5x density footprint</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-white">Data Sovereignty & Legal Jurisdiction</td>
                <td className="py-3 px-4 text-slate-400">Subject to US CLOUD Act & foreign subpoenas</td>
                <td className="py-3 px-4 text-cyan-300 font-medium">Strict Canadian soil, PIPEDA, Secret-cleared</td>
                <td className="py-3 px-4 text-emerald-400 font-mono">100% Sovereign Guarantee</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-white">Billing & Total Cost of Ownership (TCO)</td>
                <td className="py-3 px-4 text-slate-400">Volatile USD pricing ($3.60+ / GPU-hr)</td>
                <td className="py-3 px-4 text-cyan-300 font-medium">Stable CAD-pegged rates ($2.34 USD equiv.)</td>
                <td className="py-3 px-4 text-emerald-400 font-mono">35% net enterprise savings</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-white">Waste Heat Utilization</td>
                <td className="py-3 px-4 text-slate-400">0% (Dumped into atmosphere via cooling towers)</td>
                <td className="py-3 px-4 text-cyan-300 font-medium">75%+ captured for district heating ($32/MWh)</td>
                <td className="py-3 px-4 text-emerald-400 font-mono">Secondary revenue stream</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
