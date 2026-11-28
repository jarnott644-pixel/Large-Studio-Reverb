import React, { useState } from 'react';
import { ROADMAP_PHASES } from '../data/blueprintData';
import { Compass, Zap, Cpu, MapPin, CheckCircle2, ArrowRight, DollarSign, Calendar, Layers } from 'lucide-react';
import { TabType } from '../types';
import { Tranche1SyndicateAllocationModel } from './Tranche1SyndicateAllocationModel';

interface RoadmapTimelineProps {
  onNavigateTab: (tab: TabType) => void;
  onSelectPhasePower?: (mw: number) => void;
  onSelectAiPrompt?: (prompt: string) => void;
}

export const RoadmapTimeline: React.FC<RoadmapTimelineProps> = ({
  onNavigateTab,
  onSelectPhasePower,
  onSelectAiPrompt,
}) => {
  const [selectedPhaseIndex, setSelectedPhaseIndex] = useState<number>(0);
  const [showTranche1Syndicate, setShowTranche1Syndicate] = useState<boolean>(true);

  const currentPhase = ROADMAP_PHASES[selectedPhaseIndex];

  return (
    <div className="space-y-8 py-4">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <span>EXECUTION VELOCITY & CAPITAL COMPOUNDING</span>
            <span className="text-slate-600">•</span>
            <span>10-YEAR HORIZON</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            10-Year Sovereign Execution Roadmap
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
            From 50 MW Genesis cluster to 2.5 GW continental clean compute grid. Built to scale faster than bureaucratic grant timelines and achieve self-funding expansion.
          </p>
        </div>

        <button
          onClick={() => {
            if (onSelectPhasePower) {
              onSelectPhasePower(currentPhase.powerCapacityMW);
            }
            onNavigateTab('simulator');
          }}
          className="inline-flex items-center gap-2 self-start lg:self-center rounded-lg bg-cyan-500 px-4 py-2 text-xs font-mono font-bold text-slate-950 hover:bg-cyan-400 transition-all shadow-md shadow-cyan-500/20"
        >
          Simulate {currentPhase.phase} ({currentPhase.powerCapacityMW} MW)
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Phase Cards / Progress Stepper */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ROADMAP_PHASES.map((p, idx) => {
          const isSelected = selectedPhaseIndex === idx;
          return (
            <button
              key={p.phase}
              onClick={() => setSelectedPhaseIndex(idx)}
              className={`p-5 rounded-2xl text-left border transition-all duration-200 relative overflow-hidden ${
                isSelected
                  ? 'border-cyan-500 bg-cyan-950/40 shadow-xl shadow-cyan-500/10 ring-1 ring-cyan-500/30'
                  : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-extrabold text-cyan-400">{p.phase}</span>
                <span className="flex items-center gap-1 font-mono text-[11px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                  <Calendar className="h-3 w-3" />
                  {p.horizon}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1">{p.name}</h3>
              <p className="text-xs text-slate-300 font-mono mb-4 text-cyan-300">{p.targetInfrastructure}</p>

              <div className="space-y-1.5 border-t border-slate-800/80 pt-3 text-xs">
                <div className="flex justify-between font-mono">
                  <span className="text-slate-400">Power:</span>
                  <span className="font-bold text-white">{p.powerCapacityMW} MW Clean</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-slate-400">Silicon:</span>
                  <span className="font-bold text-emerald-400">{p.acceleratorCount.toLocaleString()} Units</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-slate-400">Cap Target:</span>
                  <span className="font-bold text-amber-300">{p.capitalTargetUSD}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Phase In-Depth Breakdown */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
              <span>DETAILED EXECUTION CADENCE</span>
              <span className="text-slate-600">•</span>
              <span>{currentPhase.phase}: {currentPhase.name.toUpperCase()} ({currentPhase.horizon})</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
              {currentPhase.strategicMilestone}
            </h3>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
              <span className="text-slate-400 text-[10px] block">TARGET POWER</span>
              <span className="text-sm font-bold text-cyan-400">{currentPhase.powerCapacityMW} MW</span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
              <span className="text-slate-400 text-[10px] block">ACCELERATORS</span>
              <span className="text-sm font-bold text-emerald-400">{currentPhase.acceleratorCount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Milestone Deliverables Checklist */}
        <div className="space-y-3">
          <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">
            Key Execution Milestones & Deliverables
          </h4>
          <div className="space-y-2.5">
            {currentPhase.deliverables.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 transition-colors hover:border-slate-700"
              >
                <div className="mt-0.5 text-cyan-400 shrink-0">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographical Deployment Sites in Canada */}
        <div className="space-y-3 pt-2">
          <h4 className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
            Target Sovereign Infrastructure Corridors
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentPhase.targetLocations.map((loc, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 flex items-center gap-2.5"
              >
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-xs text-slate-200">{loc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Phase 1 Capital Formation: Tranche 1 Syndicate Allocation Model */}
        {selectedPhaseIndex === 0 && (
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400 uppercase">
                <Layers className="h-4 w-4" />
                <span>Phase 1 Capital Formation & Anchor Syndicate Allocation</span>
              </div>
              <button
                type="button"
                onClick={() => setShowTranche1Syndicate(!showTranche1Syndicate)}
                className="font-mono text-xs text-slate-400 hover:text-cyan-300 underline"
              >
                {showTranche1Syndicate ? 'Collapse Model' : 'Expand Syndicate Model'}
              </button>
            </div>

            {showTranche1Syndicate && (
              <Tranche1SyndicateAllocationModel
                onSelectCap={(capCAD) => {
                  if (onSelectPhasePower) {
                    onSelectPhasePower(50);
                  }
                  onNavigateTab('simulator');
                }}
                onNavigateToAdvisor={onSelectAiPrompt}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
