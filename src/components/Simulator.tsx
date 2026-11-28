import React, { useState, useMemo } from 'react';
import { SimulatorParams, TabType } from '../types';
import { DEFAULT_SIMULATOR_PARAMS, calculateSimulation } from '../data/blueprintData';
import { 
  Zap, 
  Cpu, 
  DollarSign, 
  Leaf, 
  TrendingUp, 
  Sliders, 
  RotateCcw, 
  ArrowUpRight, 
  Flame, 
  Sparkles, 
  Copy, 
  Check, 
  Info,
  Server,
  Database,
  Save,
  Loader2
} from 'lucide-react';
import { InstitutionalSyndicatePipeline } from './InstitutionalSyndicatePipeline';
import { ProjectedRoiCarbonMetrics } from './ProjectedRoiCarbonMetrics';
import { auth, db, loginWithGoogle, handleFirestoreError, OperationType } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';

interface SimulatorProps {
  onNavigateTab: (tab: TabType) => void;
  onSendParamsToAdvisor?: (params: SimulatorParams) => void;
}

export const Simulator: React.FC<SimulatorProps> = ({ onNavigateTab, onSendParamsToAdvisor }) => {
  const [params, setParams] = useState<SimulatorParams>(DEFAULT_SIMULATOR_PARAMS);
  const [copied, setCopied] = useState(false);
  const [savingFirestore, setSavingFirestore] = useState(false);
  const [firestoreSavedMsg, setFirestoreSavedMsg] = useState<string | null>(null);

  // Compute live calculations
  const results = useMemo(() => calculateSimulation(params), [params]);

  const handleSaveToFirestore = async () => {
    let user = auth.currentUser;
    if (!user) {
      try {
        user = await loginWithGoogle();
      } catch (err) {
        setFirestoreSavedMsg('Authentication required: Sign in with Google to save simulation scenarios.');
        setTimeout(() => setFirestoreSavedMsg(null), 4000);
        return;
      }
    }

    if (!user) return;

    setSavingFirestore(true);
    setFirestoreSavedMsg(null);
    const simId = `SIM-${Date.now().toString(36).toUpperCase()}`;

    try {
      const simDocRef = doc(db, 'simulations', simId);
      const safeCapex = results.totalCapexCAD > 0 ? results.totalCapexCAD : 1;
      await setDoc(simDocRef, {
        id: simId,
        userId: user.uid,
        scenarioName: `${params.powerCapacityMW}MW Cluster Simulation`.slice(0, 100),
        capacityMw: Math.min(10000, Math.max(0, Number(params.powerCapacityMW) || 0)),
        gpuCount: Math.min(1000000, Math.max(0, Math.round(results.totalAccelerators || 0))),
        coolingType: 'immersion',
        pue: Math.min(3.0, Math.max(1.0, Number(params.pue.toFixed(3)) || 1.038)),
        projectedRoi5yr: Number((((results.annualNOICAD * 5) / safeCapex) * 100).toFixed(1)),
        carbonOffsetTons: Math.max(0, Math.round(results.annualCarbonSavedMT || 0)),
        savedAt: new Date().toISOString(),
      });
      setFirestoreSavedMsg(`Scenario ${simId} saved to Firestore!`);
      setTimeout(() => setFirestoreSavedMsg(null), 3500);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'simulations');
    } finally {
      setSavingFirestore(false);
    }
  };

  // Preset switchers
  const applyPreset = (preset: 'genesis' | 'scale' | 'grid' | 'frontier' | 'defense') => {
    switch (preset) {
      case 'genesis':
        setParams({
          ...DEFAULT_SIMULATOR_PARAMS,
          powerCapacityMW: 50,
          rackDensityKW: 140,
          pue: 1.038,
          utilizationRate: 0.88,
        });
        break;
      case 'scale':
        setParams({
          ...DEFAULT_SIMULATOR_PARAMS,
          powerCapacityMW: 350,
          rackDensityKW: 145,
          pue: 1.035,
          utilizationRate: 0.90,
        });
        break;
      case 'grid':
        setParams({
          ...DEFAULT_SIMULATOR_PARAMS,
          powerCapacityMW: 2500,
          rackDensityKW: 150,
          pue: 1.032,
          heatReusePercentage: 85,
          utilizationRate: 0.92,
        });
        break;
      case 'frontier':
        setParams({
          ...DEFAULT_SIMULATOR_PARAMS,
          powerCapacityMW: 120,
          rackDensityKW: 160,
          pue: 1.036,
          siliconMix: [
            { name: 'NVIDIA Blackwell B200', tdpWatts: 1000, fp16Flops: 4500, costPerUnit: 35000, share: 70 },
            { name: 'NVIDIA GB200 NVL72', tdpWatts: 1200, fp16Flops: 5000, costPerUnit: 42000, share: 30 },
            { name: 'AMD Instinct MI300X', tdpWatts: 750, fp16Flops: 2600, costPerUnit: 22000, share: 0 },
            { name: 'Custom Canadian ASIC', tdpWatts: 500, fp16Flops: 3200, costPerUnit: 16000, share: 0 }
          ]
        });
        break;
      case 'defense':
        setParams({
          ...DEFAULT_SIMULATOR_PARAMS,
          powerCapacityMW: 25,
          rackDensityKW: 120,
          pue: 1.042,
          aetherHourlyRateUSD: 2.50,
          siliconMix: [
            { name: 'NVIDIA Blackwell B200', tdpWatts: 1000, fp16Flops: 4500, costPerUnit: 35000, share: 40 },
            { name: 'AMD Instinct MI300X', tdpWatts: 750, fp16Flops: 2600, costPerUnit: 22000, share: 30 },
            { name: 'Custom Canadian ASIC', tdpWatts: 500, fp16Flops: 3200, costPerUnit: 16000, share: 30 },
            { name: 'NVIDIA GB200 NVL72', tdpWatts: 1200, fp16Flops: 5000, costPerUnit: 42000, share: 0 }
          ]
        });
        break;
    }
  };

  const formatCurrency = (val: number, isMillions = true) => {
    if (val >= 1_000_000_000) {
      return `$${(val / 1_000_000_000).toFixed(2)}B`;
    }
    if (val >= 1_000_000) {
      return `$${(val / 1_000_000).toFixed(1)}M`;
    }
    return `$${val.toLocaleString()}`;
  };

  const copySummary = () => {
    const summary = `--- AETHER SOVEREIGN COMPUTE SIMULATION ---
Power Capacity: ${params.powerCapacityMW} MW | Rack Density: ${params.rackDensityKW} kW/rack
PUE: ${params.pue} vs. 1.58 conventional
Total Accelerators: ${results.totalAccelerators.toLocaleString()}
Total FP16 ExaFLOPS: ${results.totalFP16Exaflops} ExaFLOPS
Enterprise Client TCO Savings: ${results.clientTcoSavingsPercent}% ($${(results.clientAnnualTcoSavingsCAD / 1_000_000).toFixed(1)}M CAD/yr)
Annual AETHER Revenue: $${(results.annualAetherRevenueCAD / 1_000_000).toFixed(1)}M CAD
Annual NOI: $${(results.annualNOICAD / 1_000_000).toFixed(1)}M CAD (EBITDA Margin: ${results.ebitdaMargin}%)
Thermal Heat Revenue: $${(results.annualDistrictHeatRevenueCAD / 1_000_000).toFixed(2)}M CAD
Annual Carbon Avoided: ${results.annualCarbonSavedMT.toLocaleString()} MT CO2e
Payback Period: ${results.paybackPeriodYears} Years`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 py-4">
      {/* Header & Preset Switchers */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-cyan-400">
              HIGH-FIDELITY THERMODYNAMIC & FINANCIAL ENGINE
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Interactive Compute Scaling & ROI Simulator
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            Model how scaling power capacity, immersion rack density, and heterogeneous silicon outstrips legacy hyperscaler cloud baselines in revenue, compute density, and carbon offsets.
          </p>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-400">Presets:</span>
          <button
            onClick={() => applyPreset('genesis')}
            className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-all ${
              params.powerCapacityMW === 50
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Genesis (50 MW)
          </button>
          <button
            onClick={() => applyPreset('scale')}
            className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-all ${
              params.powerCapacityMW === 350
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Scale (350 MW)
          </button>
          <button
            onClick={() => applyPreset('grid')}
            className={`px-2.5 py-1 rounded text-xs font-mono font-semibold transition-all ${
              params.powerCapacityMW === 2500
                ? 'bg-cyan-500 text-slate-950 shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Sovereign Grid (2.5 GW)
          </button>
          <button
            onClick={() => applyPreset('frontier')}
            className="px-2.5 py-1 rounded text-xs font-mono text-slate-300 bg-slate-900 border border-slate-700 hover:bg-slate-800"
          >
            Frontier LLM (120 MW)
          </button>
          <button
            onClick={() => applyPreset('defense')}
            className="px-2.5 py-1 rounded text-xs font-mono text-slate-300 bg-slate-900 border border-slate-700 hover:bg-slate-800"
          >
            Air-Gapped (25 MW)
          </button>
        </div>
      </div>

      {/* Topline Performance Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Metric 1: FP16 Compute */}
        <div className="rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-950/40 to-slate-950 p-4 space-y-1.5 shadow-lg shadow-cyan-500/5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-xs">RAW FP16 COMPUTE</span>
            <Cpu className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
            {results.totalFP16Exaflops} <span className="text-sm font-normal text-cyan-300">ExaFLOPS</span>
          </div>
          <div className="text-[11px] text-slate-400">
            From <span className="text-slate-200 font-semibold">{results.totalAccelerators.toLocaleString()}</span> accelerators in{' '}
            <span className="text-slate-200 font-semibold">{results.totalRacks.toLocaleString()}</span> immersion racks
          </div>
        </div>

        {/* Metric 2: Enterprise TCO Savings */}
        <div className="rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/40 to-slate-950 p-4 space-y-1.5 shadow-lg shadow-emerald-500/5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-xs">CLIENT TCO SAVINGS</span>
            <TrendingUp className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-400">
            -{results.clientTcoSavingsPercent}%
          </div>
          <div className="text-[11px] text-slate-400">
            Saves clients <span className="text-emerald-300 font-semibold">{formatCurrency(results.clientAnnualTcoSavingsCAD)} CAD/yr</span> vs AWS/GCP
          </div>
        </div>

        {/* Metric 3: Annual Cash Flow / NOI */}
        <div className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-4 space-y-1.5 shadow-md">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-xs">NET OPERATING INCOME</span>
            <DollarSign className="h-4 w-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
            {formatCurrency(results.annualNOICAD)} <span className="text-xs font-normal text-slate-400">CAD</span>
          </div>
          <div className="text-[11px] text-slate-400">
            <span className="text-emerald-400 font-semibold">{results.ebitdaMargin}%</span> EBITDA margin | Payback:{' '}
            <span className="text-slate-200 font-semibold">{results.paybackPeriodYears} yrs</span>
          </div>
        </div>

        {/* Metric 4: Carbon Emissions Offset */}
        <div className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-4 space-y-1.5 shadow-md">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-xs">ANNUAL CO2E AVOIDED</span>
            <Leaf className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white">
            {results.annualCarbonSavedMT.toLocaleString()} <span className="text-xs font-normal text-slate-400">MT</span>
          </div>
          <div className="text-[11px] text-slate-400">
            Zero-carbon hydro + <span className="text-cyan-300 font-semibold">{formatCurrency(results.annualDistrictHeatRevenueCAD)} CAD</span> district heat reuse
          </div>
        </div>
      </div>

      {/* Main Grid: Controls on Left, Analysis/Visuals on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Interactive Sliders & Parameter Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Sliders className="h-4 w-4 text-cyan-400" />
              <h3 className="text-base font-bold text-white">Parameter Architecture</h3>
            </div>
            <button
              onClick={() => setParams(DEFAULT_SIMULATOR_PARAMS)}
              className="flex items-center gap-1 font-mono text-xs text-slate-400 hover:text-white transition-colors"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
          </div>

          <div className="space-y-5">
            {/* Slider 1: Power Capacity (MW) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-amber-400" />
                  Facility Power Capacity
                </label>
                <span className="font-mono text-xs font-bold text-cyan-400">
                  {params.powerCapacityMW >= 1000
                    ? `${(params.powerCapacityMW / 1000).toFixed(2)} GW (${params.powerCapacityMW} MW)`
                    : `${params.powerCapacityMW} MW`}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="2500"
                step="10"
                value={params.powerCapacityMW}
                onChange={(e) => setParams({ ...params, powerCapacityMW: Number(e.target.value) })}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-400">
                <span>10 MW (Pilot)</span>
                <span>50 MW (Genesis)</span>
                <span>350 MW (Scale)</span>
                <span>2.5 GW (Grid)</span>
              </div>
            </div>

            {/* Slider 2: Rack Density (kW / Rack) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Server className="h-3.5 w-3.5 text-cyan-400" />
                  Immersion Rack Density
                </label>
                <span className="font-mono text-xs font-bold text-emerald-400">
                  {params.rackDensityKW} kW / Rack
                </span>
              </div>
              <input
                type="range"
                min="40"
                max="180"
                step="5"
                value={params.rackDensityKW}
                onChange={(e) => setParams({ ...params, rackDensityKW: Number(e.target.value) })}
                className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-400">
                <span>40 kW (Dense Air)</span>
                <span>120 kW (Standard Pod)</span>
                <span>150 kW (AETHER Target)</span>
                <span>180 kW (Max)</span>
              </div>
            </div>

            {/* Slider 3: PUE (Cooling Efficiency) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
                  Cooling Efficiency (PUE)
                </label>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-cyan-300">
                    {params.pue.toFixed(3)} PUE
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    (vs 1.58 legacy)
                  </span>
                </div>
              </div>
              <input
                type="range"
                min="1.02"
                max="1.50"
                step="0.005"
                value={params.pue}
                onChange={(e) => setParams({ ...params, pue: Number(e.target.value) })}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-400">
                <span className="text-cyan-400 font-semibold">1.038 (AETHER Immersion)</span>
                <span>1.20 (Direct Liquid)</span>
                <span className="text-red-400 font-semibold">1.58 (Air Chilled)</span>
              </div>
            </div>

            {/* Slider 4: Hydro / Clean Microgrid Rate (CAD/kWh) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300">
                  Clean Microgrid Electricity Rate
                </label>
                <span className="font-mono text-xs font-bold text-white">
                  ${params.electricityRateCAD.toFixed(3)} CAD / kWh
                </span>
              </div>
              <input
                type="range"
                min="0.030"
                max="0.140"
                step="0.002"
                value={params.electricityRateCAD}
                onChange={(e) => setParams({ ...params, electricityRateCAD: Number(e.target.value) })}
                className="w-full accent-slate-300 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-400">
                <span className="text-emerald-400">$0.038 (Direct Hydro)</span>
                <span>$0.055 (Nuclear)</span>
                <span className="text-red-400">$0.140 (US Grid Peak)</span>
              </div>
            </div>

            {/* Slider 5: District Heat Recovery & Price */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-orange-400" />
                  District Waste Heat Capture
                </label>
                <span className="font-mono text-xs font-bold text-orange-400">
                  {params.heatReusePercentage}% @ ${params.heatReuseRateCAD}/MWh
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="95"
                step="5"
                value={params.heatReusePercentage}
                onChange={(e) => setParams({ ...params, heatReusePercentage: Number(e.target.value) })}
                className="w-full accent-orange-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <p className="text-[10px] text-slate-400">
                Exports 68°C hot-side water directly to municipal heating & industrial processes
              </p>
            </div>

            {/* Pricing Model / Customer Hourly Rate */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-300">
                  Hyperscaler Rate (USD/hr)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.10"
                    value={params.hyperscalerHourlyRateUSD}
                    onChange={(e) => setParams({ ...params, hyperscalerHourlyRateUSD: Number(e.target.value) })}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-white"
                  />
                </div>
                <span className="text-[10px] text-slate-400">AWS / Azure average</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-cyan-300">
                  AETHER Rate (USD/hr)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.05"
                    value={params.aetherHourlyRateUSD}
                    onChange={(e) => setParams({ ...params, aetherHourlyRateUSD: Number(e.target.value) })}
                    className="w-full rounded-lg border border-cyan-500/40 bg-cyan-950/40 px-3 py-1.5 font-mono text-xs text-cyan-200"
                  />
                </div>
                <span className="text-[10px] text-emerald-400 font-semibold">
                  35% TCO Advantage
                </span>
              </div>
            </div>

            {/* Hardware Utilization Slider */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">Cluster Utilization Rate</span>
                <span className="font-mono font-bold text-white">
                  {(params.utilizationRate * 100).toFixed(0)}%
                </span>
              </div>
              <input
                type="range"
                min="0.60"
                max="0.98"
                step="0.02"
                value={params.utilizationRate}
                onChange={(e) => setParams({ ...params, utilizationRate: Number(e.target.value) })}
                className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Comparative Charts & Financial Breakdown (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card: Power & Thermodynamic Efficiency Comparison */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <Zap className="h-4 w-4 text-cyan-400" />
                  Thermodynamic Power Allocation: AETHER vs Conventional
                </h4>
                <p className="text-xs text-slate-400">
                  Direct immersion eliminates 92% of cooling overhead
                </p>
              </div>
              <span className="font-mono text-xs text-emerald-400 font-semibold">
                +{( ( (1.58 - params.pue) / 1.58 ) * 100 ).toFixed(0)}% More Silicon Power
              </span>
            </div>

            {/* Visual Bar Comparison */}
            <div className="space-y-4 pt-2">
              {/* AETHER Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="font-bold text-cyan-400">
                    AETHER Sovereign Pod (PUE {params.pue.toFixed(3)})
                  </span>
                  <span className="text-slate-300">
                    IT: {results.itPowerMW} MW | Cooling: {results.coolingPowerMW} MW
                  </span>
                </div>
                <div className="flex h-5 w-full overflow-hidden rounded-lg bg-slate-950 p-0.5 border border-cyan-500/30">
                  <div
                    style={{ width: `${(results.itPowerMW / params.powerCapacityMW) * 100}%` }}
                    className="h-full rounded-l-md bg-gradient-to-r from-cyan-500 to-teal-400 flex items-center justify-center text-[10px] font-mono font-extrabold text-slate-950"
                  >
                    IT LOAD {((results.itPowerMW / params.powerCapacityMW) * 100).toFixed(0)}%
                  </div>
                  <div
                    style={{ width: `${(results.coolingPowerMW / params.powerCapacityMW) * 100}%` }}
                    className="h-full rounded-r-md bg-slate-700 flex items-center justify-center text-[9px] font-mono text-slate-300"
                  >
                    COOL {((results.coolingPowerMW / params.powerCapacityMW) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>

              {/* Conventional Baseline Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">
                    Conventional Air-Cooled Baseline (PUE 1.58)
                  </span>
                  <span className="text-slate-400">
                    IT: {results.itPowerMW} MW | Cooling: {(results.itPowerMW * 0.58).toFixed(1)} MW
                  </span>
                </div>
                <div className="flex h-5 w-full overflow-hidden rounded-lg bg-slate-950 p-0.5 border border-slate-800">
                  <div
                    style={{ width: `${(1 / 1.58) * 100}%` }}
                    className="h-full rounded-l-md bg-slate-600 flex items-center justify-center text-[10px] font-mono text-slate-200"
                  >
                    IT LOAD 63%
                  </div>
                  <div
                    style={{ width: `${(0.58 / 1.58) * 100}%` }}
                    className="h-full rounded-r-md bg-red-950/70 border-l border-red-900/50 flex items-center justify-center text-[9px] font-mono text-red-300"
                  >
                    PARASITIC 37%
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
              <div className="rounded border border-slate-800 bg-slate-950/80 p-2.5">
                <div className="text-slate-400 text-[11px]">ANNUAL POWER SAVED</div>
                <div className="text-sm font-bold text-emerald-400">
                  {results.annualEnergySavedMWh.toLocaleString()} MWh
                </div>
              </div>
              <div className="rounded border border-slate-800 bg-slate-950/80 p-2.5">
                <div className="text-slate-400 text-[11px]">WATER SAVED (WUE)</div>
                <div className="text-sm font-bold text-cyan-400">
                  0.00 L Evaporated
                </div>
              </div>
              <div className="rounded border border-slate-800 bg-slate-950/80 p-2.5 col-span-2 sm:col-span-1">
                <div className="text-slate-400 text-[11px]">DISTRICT HEAT REVENUE</div>
                <div className="text-sm font-bold text-orange-400">
                  {formatCurrency(results.annualDistrictHeatRevenueCAD)} CAD
                </div>
              </div>
            </div>
          </div>

          {/* Card: Client TCO Comparison & Annual Financials */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-emerald-400" />
                  Enterprise Client Cost Comparison (Annual)
                </h4>
                <p className="text-xs text-slate-400">
                  Subsidized by Canadian hydro rates and immersion efficiency
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 font-mono text-xs font-bold text-emerald-400">
                {results.clientTcoSavingsPercent}% TCO Delta
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {/* Hyperscaler Box */}
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <span>US HYPERSCALERS</span>
                  <span className="text-red-400 font-bold">${params.hyperscalerHourlyRateUSD.toFixed(2)}/hr</span>
                </div>
                <div className="text-2xl font-mono font-extrabold text-slate-200">
                  {formatCurrency(results.hyperscalerCustomerAnnualCostCAD)}
                  <span className="text-xs font-normal text-slate-400"> CAD</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Includes currency conversion penalty, data egress charges, and fossil grid fuel surcharges.
                </p>
              </div>

              {/* AETHER Box */}
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 space-y-2">
                <div className="flex justify-between items-center text-xs font-mono text-emerald-400">
                  <span>AETHER SOVEREIGN</span>
                  <span className="font-bold">${params.aetherHourlyRateUSD.toFixed(2)}/hr</span>
                </div>
                <div className="text-2xl font-mono font-extrabold text-emerald-300">
                  {formatCurrency(results.aetherCustomerAnnualCostCAD)}
                  <span className="text-xs font-normal text-emerald-400"> CAD</span>
                </div>
                <div className="text-[11px] text-emerald-400 font-medium">
                  Annual Domestic Retention: {formatCurrency(results.clientAnnualTcoSavingsCAD)} CAD
                </div>
              </div>
            </div>

            {/* Financial Return Summary Table */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-slate-800 pb-2 text-slate-400">
                <span>Total Infrastructure & Silicon CAPEX:</span>
                <span className="font-bold text-white">{formatCurrency(results.totalCapexCAD)} CAD</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2 text-slate-400">
                <span>Annual Gross Operating Revenue:</span>
                <span className="font-bold text-cyan-300">{formatCurrency(results.annualAetherRevenueCAD)} CAD</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2 text-slate-400">
                <span>Annual OPEX (Power, Maintenance, Fabric):</span>
                <span className="font-bold text-slate-300">-{formatCurrency(results.annualOpexCAD)} CAD</span>
              </div>
              <div className="flex justify-between pt-1 text-sm font-bold text-emerald-400">
                <span>Net Operating Income (EBITDA):</span>
                <span>{formatCurrency(results.annualNOICAD)} CAD ({results.ebitdaMargin}%)</span>
              </div>
            </div>
          </div>

          {/* Action Row: Export & AI Stress Test & Firestore Persistence */}
          {firestoreSavedMsg && (
            <div className="p-2.5 bg-emerald-950/80 border border-emerald-500/50 rounded-lg text-emerald-300 text-xs font-mono flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-400" />
              <span>{firestoreSavedMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              <button
                onClick={copySummary}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-mono font-semibold text-slate-200 transition-colors hover:bg-slate-800"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied Summary' : 'Copy Snapshot'}
              </button>

              <button
                onClick={handleSaveToFirestore}
                disabled={savingFirestore}
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/40 bg-purple-950/60 hover:bg-purple-900/60 px-4 py-2 text-xs font-mono font-semibold text-purple-300 transition-colors"
                title="Save configuration to Firestore /simulations collection"
              >
                {savingFirestore ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Database className="h-3.5 w-3.5 text-purple-400" />}
                <span>Save to Firestore</span>
              </button>
            </div>

            <button
              onClick={() => {
                if (onSendParamsToAdvisor) {
                  onSendParamsToAdvisor(params);
                }
                onNavigateTab('advisor');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-gradient-to-r from-cyan-950/80 to-slate-900 px-4 py-2 text-xs font-mono font-semibold text-cyan-300 transition-all hover:bg-cyan-900/50 shadow-md shadow-cyan-500/10"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              Analyze with Gemini AI
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Recharts 5-Year Hardware ROI & Carbon Offset Visualization Engine */}
      <ProjectedRoiCarbonMetrics params={params} results={results} />

      {/* Institutional LP Syndicate & Capital Allocation Pipeline */}
      <InstitutionalSyndicatePipeline
        onNavigateToAdvisor={(prompt) => {
          if (onSendParamsToAdvisor) {
            onSendParamsToAdvisor(params);
          }
          onNavigateTab('advisor');
        }}
      />
    </div>
  );
};
