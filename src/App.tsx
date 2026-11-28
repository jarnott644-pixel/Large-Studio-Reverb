import React, { useState, useEffect } from 'react';
import { TabType, SimulatorParams } from './types';
import { DEFAULT_SIMULATOR_PARAMS } from './data/blueprintData';
import { Header } from './components/Header';
import { ParadoxAndPillars } from './components/ParadoxAndPillars';
import { Simulator } from './components/Simulator';
import { PodArchitecture } from './components/PodArchitecture';
import { SiliconFabric } from './components/SiliconFabric';
import { RoadmapTimeline } from './components/RoadmapTimeline';
import { ElicitationsSuite } from './components/ElicitationsSuite';
import { GeminiStrategicAdvisor } from './components/GeminiStrategicAdvisor';
import { OrchestratorView } from './components/OrchestratorView';
import { BrandSystemView } from './components/BrandSystemView';
import { CorporateBindersView } from './components/CorporateBindersView';
import { ComplianceMatrix } from './components/ComplianceMatrix';
import { ScienceBioComputeAgent } from './components/ScienceBioComputeAgent';
import { SovereignIdInspectorModal } from './components/SovereignIdInspectorModal';
import { testConnection } from './firebase';
import { Shield, Sparkles, Server, Zap, Compass, ChevronRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [simulatorParams, setSimulatorParams] = useState<SimulatorParams>(DEFAULT_SIMULATOR_PARAMS);
  const [pendingAiPrompt, setPendingAiPrompt] = useState<string>('');
  const [isInspectorOpen, setIsInspectorOpen] = useState<boolean>(false);
  const [inspectorIdentifier, setInspectorIdentifier] = useState<string>('520fd334-17aa-4c7f-b87d-08a2aae6e7a4');

  useEffect(() => {
    // Validate Firestore connection on boot per Firebase skill guidelines
    testConnection();
  }, []);

  const handleSendParamsToAdvisor = (params: SimulatorParams) => {
    setSimulatorParams(params);
    setPendingAiPrompt(
      `Please conduct a detailed financial and thermodynamic risk assessment for this AETHER configuration:
- Facility Power: ${params.powerCapacityMW} MW
- Immersion Rack Density: ${params.rackDensityKW} kW/rack
- Design PUE: ${params.pue}
- Clean Hydro Rate: $${params.electricityRateCAD} CAD/kWh
- Heat Reuse: ${params.heatReusePercentage}% exported to municipal district heating at $${params.heatReuseRateCAD} CAD/MWh.
Evaluate sensitivity to GPU supply delivery delays, currency fluctuations, and district heating off-take covenants.`
    );
    setActiveTab('advisor');
  };

  const handleSelectAiPrompt = (promptText: string) => {
    setPendingAiPrompt(promptText);
    setActiveTab('advisor');
  };

  const handleSelectPhasePower = (mw: number) => {
    setSimulatorParams((prev) => ({
      ...prev,
      powerCapacityMW: mw,
    }));
    setActiveTab('simulator');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Telemetry & Main Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentPhaseMW={simulatorParams.powerCapacityMW}
        onOpenInspector={(id) => {
          setInspectorIdentifier(id || '520fd334-17aa-4c7f-b87d-08a2aae6e7a4');
          setIsInspectorOpen(true);
        }}
      />

      {/* Sovereign Enclave & Token Inspector Modal */}
      <SovereignIdInspectorModal
        isOpen={isInspectorOpen}
        onClose={() => setIsInspectorOpen(false)}
        initialIdentifier={inspectorIdentifier}
        onNavigateTab={setActiveTab}
        onSelectAiPrompt={handleSelectAiPrompt}
      />

      {/* Main Content Area */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-6">
        {activeTab === 'overview' && (
          <ParadoxAndPillars onNavigateTab={setActiveTab} />
        )}

        {activeTab === 'simulator' && (
          <Simulator
            onNavigateTab={setActiveTab}
            onSendParamsToAdvisor={handleSendParamsToAdvisor}
          />
        )}

        {activeTab === 'biocompute' && (
          <ScienceBioComputeAgent
            onNavigateTab={setActiveTab}
            onSelectAiPrompt={handleSelectAiPrompt}
          />
        )}

        {activeTab === 'blueprint' && (
          <PodArchitecture onNavigateTab={setActiveTab} />
        )}

        {activeTab === 'fabric' && (
          <SiliconFabric
            onNavigateTab={setActiveTab}
            onSelectAiPrompt={handleSelectAiPrompt}
          />
        )}

        {activeTab === 'roadmap' && (
          <RoadmapTimeline
            onNavigateTab={setActiveTab}
            onSelectPhasePower={handleSelectPhasePower}
            onSelectAiPrompt={handleSelectAiPrompt}
          />
        )}

        {activeTab === 'binders' && (
          <CorporateBindersView
            onNavigateTab={setActiveTab}
            onSelectAiPrompt={handleSelectAiPrompt}
          />
        )}

        {activeTab === 'compliance' && (
          <ComplianceMatrix
            onNavigateTab={setActiveTab}
            onSelectAiPrompt={handleSelectAiPrompt}
          />
        )}

        {activeTab === 'orchestrator' && (
          <OrchestratorView
            onNavigateTab={setActiveTab}
            onSelectAiPrompt={handleSelectAiPrompt}
          />
        )}

        {activeTab === 'brand' && (
          <BrandSystemView onNavigateTab={setActiveTab} />
        )}

        {activeTab === 'elicitations' && (
          <ElicitationsSuite
            onNavigateTab={setActiveTab}
            onSelectAiPrompt={handleSelectAiPrompt}
          />
        )}

        {activeTab === 'advisor' && (
          <GeminiStrategicAdvisor
            initialPrompt={pendingAiPrompt}
            currentSimulatorParams={simulatorParams}
            onNavigateTab={setActiveTab}
          />
        )}
      </main>

      {/* Sovereign Enterprise Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-8 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-md border border-cyan-500/30 bg-cyan-950/60 text-cyan-400 font-serif font-bold text-xs">
              Æ
            </div>
            <div>
              <span className="font-semibold text-slate-200">AETHER Sovereign Compute Systems Inc.</span>
              <span className="mx-2 text-slate-700">|</span>
              <span className="font-mono text-[11px] text-slate-400">Montréal • Ottawa • Toronto • Edmonton</span>
            </div>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="text-emerald-400 font-semibold">100% CANADIAN DATA RESIDENCY</span>
            <span className="text-slate-700">•</span>
            <span className="text-cyan-400">HYDRO & NUCLEAR MICRO-GRID</span>
            <span className="text-slate-700">•</span>
            <span className="text-slate-400">PIPEDA / PROTECTED B</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
