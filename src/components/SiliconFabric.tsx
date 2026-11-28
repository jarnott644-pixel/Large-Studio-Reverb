import React, { useState } from 'react';
import { Cpu, Network, ShieldCheck, Lock, Layers, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import { TabType } from '../types';
import { SovereignTenantProvisioner } from './SovereignTenantProvisioner';
import { ProcurementCapExLedger } from './ProcurementCapExLedger';

interface SiliconFabricProps {
  onNavigateTab: (tab: TabType) => void;
  onSelectAiPrompt?: (prompt: string) => void;
}

export const SiliconFabric: React.FC<SiliconFabricProps> = ({ onNavigateTab, onSelectAiPrompt }) => {
  const [selectedSilicon, setSelectedSilicon] = useState<'b200' | 'gb200' | 'mi300x' | 'asic'>('b200');
  const [simulatedJobType, setSimulatedJobType] = useState<'training' | 'inference' | 'classified'>('training');

  const siliconData = {
    b200: {
      name: 'NVIDIA Blackwell B200',
      vendor: 'NVIDIA',
      tdp: '1,000 W',
      fp16: '4,500 TFLOPS',
      memory: '192 GB HBM3e (8 TB/s)',
      interconnect: '1.8 TB/s NVLink 5',
      primaryRole: 'Frontier Pre-Training & Reasoning Models',
      aetherFabricSupport: 'Native RoCEv2 & Infiniband mesh over 3.2Tbps optics'
    },
    gb200: {
      name: 'NVIDIA GB200 NVL72',
      vendor: 'NVIDIA / AETHER Integration',
      tdp: '1,200 W (per sub-node)',
      fp16: '5,000 TFLOPS',
      memory: '384 GB Unified Memory',
      interconnect: 'Full NVLink Spine (130 TB/s Aggregate)',
      primaryRole: 'Trillion-Parameter Dense Foundation Clusters',
      aetherFabricSupport: 'Custom direct-liquid cold plate integration in AETHER-POD-140'
    },
    mi300x: {
      name: 'AMD Instinct MI300X',
      vendor: 'AMD',
      tdp: '750 W',
      fp16: '2,600 TFLOPS',
      memory: '192 GB HBM3 (5.3 TB/s)',
      interconnect: '896 GB/s Infinity Fabric',
      primaryRole: 'Cost-Effective Large Context Inference & Open Models (Llama 3, Mistral)',
      aetherFabricSupport: 'ROCm open ecosystem with full PyTorch/vLLM acceleration'
    },
    asic: {
      name: 'AETHER-One Sovereign ASIC',
      vendor: 'Custom Canadian NPU Architecture',
      tdp: '450 W',
      fp16: '3,200 TFLOPS (INT8: 6,400 TOPS)',
      memory: '128 GB LPDDR5X / Custom SRAM Pool',
      interconnect: 'Direct Optical PCIe Gen6 CXL Fabric',
      primaryRole: 'High-Density Sovereign Inference & Sovereign Defense Air-Gapped Workloads',
      aetherFabricSupport: '100% Domestic IP, zero foreign microcode or hypervisor telemetry'
    }
  };

  const currentSilicon = siliconData[selectedSilicon];

  return (
    <div className="space-y-8 py-4">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <span>PILLARS II & III: SILICON & SOVEREIGN CLOUD OS</span>
            <span className="text-slate-600">•</span>
            <span>HETEROGENEOUS FABRIC</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Sovereign Heterogeneous Silicon & AETHER Orchestration OS
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
            A unified, vendor-agnostic compute fabric integrating NVIDIA, AMD, and custom Canadian ASICs with hardware-enforced data residency and dynamic thermodynamic workload scheduling.
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('simulator')}
          className="inline-flex items-center gap-2 self-start lg:self-center rounded-lg border border-cyan-500/40 bg-cyan-950/40 px-4 py-2 font-mono text-xs font-semibold text-cyan-300 hover:bg-cyan-900/40 transition-colors"
        >
          Model In Simulator
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Silicon Agnosticism Module */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Cpu className="h-4 w-4 text-cyan-400" />
              Unified Accelerator Abstraction Layer
            </h3>
            <p className="text-xs text-slate-400">
              Eliminating single-vendor lock-in while preserving peak tensor core utilization
            </p>
          </div>
          <span className="font-mono text-xs text-emerald-400 font-semibold">
            3.2 Tbps Non-Blocking Fat-Tree Mesh
          </span>
        </div>

        {/* Silicon Selector */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {(Object.keys(siliconData) as (keyof typeof siliconData)[]).map((key) => {
            const item = siliconData[key];
            const isSelected = selectedSilicon === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedSilicon(key)}
                className={`p-4 rounded-xl text-left border transition-all ${
                  isSelected
                    ? 'border-cyan-500 bg-cyan-950/50 shadow-md shadow-cyan-500/10'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                }`}
              >
                <div className="text-[10px] font-mono text-slate-400 mb-1">{item.vendor}</div>
                <div className="text-sm font-bold text-white mb-2">{item.name}</div>
                <div className="font-mono text-xs text-cyan-400 font-semibold">{item.fp16}</div>
                <div className="text-[10px] text-slate-400">{item.tdp} TDP</div>
              </button>
            );
          })}
        </div>

        {/* Selected Silicon Specs */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-3">
            <div>
              <div className="font-mono text-xs text-cyan-400">{currentSilicon.vendor} SPECIFICATION</div>
              <h4 className="text-xl font-bold text-white">{currentSilicon.name}</h4>
            </div>
            <span className="rounded-full bg-cyan-950/80 border border-cyan-500/30 px-3 py-1 font-mono text-xs text-cyan-300">
              {currentSilicon.primaryRole}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
            <div className="rounded-lg border border-slate-800/80 bg-slate-900/50 p-3">
              <div className="text-slate-400 text-[10px]">TENSOR PERFORMANCE</div>
              <div className="text-sm font-bold text-cyan-300">{currentSilicon.fp16}</div>
            </div>
            <div className="rounded-lg border border-slate-800/80 bg-slate-900/50 p-3">
              <div className="text-slate-400 text-[10px]">THERMAL DESIGN POWER</div>
              <div className="text-sm font-bold text-amber-300">{currentSilicon.tdp}</div>
            </div>
            <div className="rounded-lg border border-slate-800/80 bg-slate-900/50 p-3">
              <div className="text-slate-400 text-[10px]">MEMORY BANDWIDTH</div>
              <div className="text-sm font-bold text-emerald-300">{currentSilicon.memory}</div>
            </div>
            <div className="rounded-lg border border-slate-800/80 bg-slate-900/50 p-3">
              <div className="text-slate-400 text-[10px]">INTERCONNECT FABRIC</div>
              <div className="text-sm font-bold text-slate-200">{currentSilicon.interconnect}</div>
            </div>
          </div>

          <div className="text-xs text-slate-400 bg-slate-900/30 rounded-lg p-3 border border-slate-900">
            <span className="font-mono text-cyan-400 font-semibold">AETHER FABRIC INTEGRATION: </span>
            {currentSilicon.aetherFabricSupport}
          </div>

          {selectedSilicon === 'asic' && (
            <div className="mt-4 rounded-xl border border-cyan-500/30 bg-slate-900/60 p-4 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-4 rounded-lg overflow-hidden border border-slate-800 aspect-square bg-black">
                  <img
                    src="/src/assets/images/aether_silicon_die_1789446152253.jpg"
                    alt="AETHER-One Sovereign NPU Macro Silicon Die"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-8 space-y-2 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">SEMICONDUCTOR MACRO TELEMETRY</span>
                    <span className="text-[10px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                      HBM3e EMBEDDED
                    </span>
                  </div>
                  <h5 className="text-sm font-bold text-white font-sans">
                    AETHER-One Physical Micro-Architecture & Direct Cold Plate
                  </h5>
                  <p className="text-slate-400 text-[11px] leading-relaxed font-sans">
                    Direct-to-die micro-channel copper heatsink laser-etched with 25-micron cooling fins. Submerged directly in PAO dielectric fluid, eliminating thermal paste degradation and hot spots across 6,400 INT8 TOPS tensor cores.
                  </p>
                  <div className="flex items-center gap-4 text-[11px] pt-1 text-slate-300">
                    <span>Die Area: <strong className="text-white">814 mm²</strong></span>
                    <span>Transistor Density: <strong className="text-cyan-300">182 M/mm²</strong></span>
                    <span>Immersion Lift: <strong className="text-emerald-400">+28% Sustained Clocks</strong></span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Hardware-Bound Sovereign Tenant Isolation Key Provisioner */}
      <SovereignTenantProvisioner />

      {/* Committed Infrastructure CapEx & Purchase Orders Ledger */}
      <ProcurementCapExLedger onNavigateToAdvisor={onSelectAiPrompt} />

      {/* Sovereign Encrypted Optical Backbone & Air-Gapping */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Encrypted Backbone */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-emerald-400" />
            <h3 className="text-base font-bold text-white">Sovereign Dark-Fiber Network</h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Data never leaves Canadian legal jurisdiction. AETHER secures dedicated dark fiber corridors linking Montreal (Hydro-Québec corridor), Ottawa (National Security & Treasury Board), Toronto (Financial Core & Vector Institute), and Edmonton (Amii & Alberta Energy Hub).
          </p>

          <div className="space-y-2.5 font-mono text-xs">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 flex justify-between items-center">
              <span className="text-slate-400">Layer-2 Encryption:</span>
              <span className="text-cyan-300 font-bold">Hardware MACsec (256-bit GCM)</span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 flex justify-between items-center">
              <span className="text-slate-400">Key Distribution:</span>
              <span className="text-emerald-400 font-bold">Quantum-Resistant Key Exchange</span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 flex justify-between items-center">
              <span className="text-slate-400">Foreign Route Exposure:</span>
              <span className="text-emerald-400 font-bold">0.00% (Strict BGP Border Defense)</span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 flex justify-between items-center">
              <span className="text-slate-400">Cross-Country Latency:</span>
              <span className="text-amber-300 font-bold">&lt; 14.8 ms Round-Trip (QC - AB)</span>
            </div>
          </div>
        </div>

        {/* Right: AETHER Orchestration OS & Compliance */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            <h3 className="text-base font-bold text-white">AETHER Cloud OS & Compliance</h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Native compliance with Canadian federal guidelines: PIPEDA, Directive on Automated Decision-Making, and Canadian Centre for Cyber Security (CCCS) Protected B / Secret certifications.
          </p>

          <div className="space-y-2.5 font-mono text-xs">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 flex justify-between items-center">
              <span className="text-slate-400">Air-Gap Classification:</span>
              <span className="text-emerald-400 font-bold">Physical Optical Diode Isolators</span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 flex justify-between items-center">
              <span className="text-slate-400">Thermodynamic Scheduler:</span>
              <span className="text-cyan-300 font-bold">100Hz Thermal & Hydro Price Feedback</span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 flex justify-between items-center">
              <span className="text-slate-400">US CLOUD Act Immunity:</span>
              <span className="text-emerald-400 font-bold">100% Domestic Legal Entity (ICA-Compliant)</span>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 flex justify-between items-center">
              <span className="text-slate-400">Checkpoint Recovery:</span>
              <span className="text-cyan-300 font-bold">&lt; 45 Seconds Across 100k Nodes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
