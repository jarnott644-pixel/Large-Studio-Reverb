import React, { useState, useMemo } from 'react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  AreaChart, 
  BarChart, 
  Area, 
  Bar, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ReferenceLine 
} from 'recharts';
import { SimulatorParams, SimulatorResults } from '../types';
import { 
  TrendingUp, 
  Leaf, 
  DollarSign, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Flame, 
  Activity, 
  Zap,
  Info,
  Calendar,
  CheckCircle2,
  TreePine,
  Car
} from 'lucide-react';

interface ProjectedRoiCarbonMetricsProps {
  params: SimulatorParams;
  results: SimulatorResults;
}

export const ProjectedRoiCarbonMetrics: React.FC<ProjectedRoiCarbonMetricsProps> = ({
  params,
  results
}) => {
  const [activeTab, setActiveTab] = useState<'roi' | 'carbon' | 'combined'>('combined');
  const [rampScenario, setRampScenario] = useState<'standard' | 'accelerated' | 'conservative'>('standard');
  const [currencyUnit, setCurrencyUnit] = useState<'millions' | 'exact'>('millions');

  // Ramp-up multipliers for Years 1 through 5
  const rampMultipliers = useMemo(() => {
    switch (rampScenario) {
      case 'accelerated':
        return [0.85, 0.96, 1.0, 1.0, 1.0];
      case 'conservative':
        return [0.60, 0.80, 0.90, 0.95, 1.0];
      case 'standard':
      default:
        return [0.72, 0.92, 0.98, 1.0, 1.0];
    }
  }, [rampScenario]);

  // Clean Tech Investment Tax Credit (ITC): 30% refundable tax credit on clean energy equipment & thermal recapture
  const cleanTechItcCAD = useMemo(() => {
    return results.totalCapexCAD * 0.30;
  }, [results.totalCapexCAD]);

  // Generate 5-Year Projections
  const projectionData = useMemo(() => {
    const data = [];
    let cumulativeNetCashFlow = -results.totalCapexCAD + cleanTechItcCAD; // Year 0 initial cash flow after 30% Clean Tech ITC
    let cumulativeCarbonAvoidedMT = 0;
    let cumulativeRevenueCAD = 0;
    let cumulativeOpexCAD = 0;
    let cumulativeNoiCAD = 0;

    // Year 0 Anchor (Day of Commissioning)
    data.push({
      year: 'Y0 (Deploy)',
      yearNumber: 0,
      annualRevenueM: 0,
      annualOpexM: 0,
      annualNoiM: 0,
      cumulativeNoiM: 0,
      cumulativeNetCashFlowM: Number((cumulativeNetCashFlow / 1_000_000).toFixed(2)),
      cumulativeRoiPercent: -100 + Number(((cleanTechItcCAD / results.totalCapexCAD) * 100).toFixed(1)),
      annualCarbonAvoidedMT: 0,
      cumulativeCarbonAvoidedMT: 0,
      districtHeatingHeatMWh: 0,
      equivalentTreesPlanted: 0,
      equivalentPassengerCarsDisplaced: 0,
      cleanTechTaxCreditBenefitM: Number((cleanTechItcCAD / 1_000_000).toFixed(2)),
      breakevenThreshold: 0
    });

    for (let y = 1; y <= 5; y++) {
      const ramp = rampMultipliers[y - 1];
      
      // Calculate annual values based on ramp and simulation results
      const annualRev = results.annualAetherRevenueCAD * ramp;
      const annualOpex = results.annualOpexCAD * (0.85 + 0.15 * ramp); // Fixed baseline + variable power
      const annualNoi = Math.max(0, annualRev - annualOpex);
      
      cumulativeRevenueCAD += annualRev;
      cumulativeOpexCAD += annualOpex;
      cumulativeNoiCAD += annualNoi;
      cumulativeNetCashFlow += annualNoi;

      const cumulativeRoi = ((cumulativeNoiCAD + cleanTechItcCAD) / results.totalCapexCAD) * 100 - 100;

      // Carbon calculations
      const annualCarbon = Math.round(results.annualCarbonSavedMT * ramp);
      cumulativeCarbonAvoidedMT += annualCarbon;

      // EPA equivalence standards
      // 1 MT CO2e = ~45 urban tree seedlings grown for 10 years
      // 1 MT CO2e = ~0.217 gasoline-powered passenger vehicles driven for 1 year (~2,480 miles)
      const trees = Math.round(cumulativeCarbonAvoidedMT * 45);
      const cars = Math.round(cumulativeCarbonAvoidedMT * 0.217);

      data.push({
        year: `Year ${y}`,
        yearNumber: y,
        annualRevenueM: Number((annualRev / 1_000_000).toFixed(2)),
        annualOpexM: Number((annualOpex / 1_000_000).toFixed(2)),
        annualNoiM: Number((annualNoi / 1_000_000).toFixed(2)),
        cumulativeNoiM: Number((cumulativeNoiCAD / 1_000_000).toFixed(2)),
        cumulativeNetCashFlowM: Number((cumulativeNetCashFlow / 1_000_000).toFixed(2)),
        cumulativeRoiPercent: Number(cumulativeRoi.toFixed(1)),
        annualCarbonAvoidedMT: annualCarbon,
        cumulativeCarbonAvoidedMT,
        districtHeatingHeatMWh: Math.round(results.totalAnnualEnergyMWh * 0.92 * (params.heatReusePercentage / 100) * ramp),
        equivalentTreesPlanted: trees,
        equivalentPassengerCarsDisplaced: cars,
        cleanTechTaxCreditBenefitM: Number((cleanTechItcCAD / 1_000_000).toFixed(2)),
        breakevenThreshold: 0
      });
    }

    return data;
  }, [results, params, rampMultipliers, cleanTechItcCAD]);

  // Overall 5-year aggregate KPIs
  const aggregateMetrics = useMemo(() => {
    const year5 = projectionData[5];
    const total5YrRevM = projectionData.slice(1).reduce((acc, d) => acc + d.annualRevenueM, 0);
    const total5YrNoiM = projectionData.slice(1).reduce((acc, d) => acc + d.annualNoiM, 0);
    const finalCumulativeCashFlowM = year5.cumulativeNetCashFlowM;
    const finalRoiPercent = year5.cumulativeRoiPercent;
    const totalCarbonAvoidedMT = year5.cumulativeCarbonAvoidedMT;

    // Estimate payback month with clean tech tax credit
    const netCapExAfterItc = results.totalCapexCAD - cleanTechItcCAD;
    const effectiveMonthlyNoi = results.annualNOICAD / 12;
    const paybackMonths = effectiveMonthlyNoi > 0 
      ? Math.round(netCapExAfterItc / effectiveMonthlyNoi)
      : 0;

    return {
      total5YrRevM: total5YrRevM.toFixed(1),
      total5YrNoiM: total5YrNoiM.toFixed(1),
      finalCumulativeCashFlowM: finalCumulativeCashFlowM.toFixed(1),
      finalRoiPercent: finalRoiPercent.toFixed(1),
      totalCarbonAvoidedMT: totalCarbonAvoidedMT.toLocaleString(),
      cleanTechItcCADM: (cleanTechItcCAD / 1_000_000).toFixed(1),
      paybackMonths,
      paybackYears: (paybackMonths / 12).toFixed(1)
    };
  }, [projectionData, results, cleanTechItcCAD]);

  const formatCurrency = (valM: number) => {
    if (currencyUnit === 'exact') {
      return `$${(valM * 1_000_000).toLocaleString()} CAD`;
    }
    return `$${valM.toFixed(1)}M CAD`;
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-7 space-y-6 shadow-xl backdrop-blur-sm">
      {/* Top Banner & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-0.5 text-[10px] font-mono font-bold text-cyan-400">
              <Activity className="h-3 w-3" />
              DYNAMIC RECHARTS VISUALIZATION ENGINE
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-mono font-bold text-emerald-400">
              <Leaf className="h-3 w-3" />
              CANADIAN CLEAN TECH ITC (30%) INCLUDED
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1.5 flex items-center gap-2">
            5-Year Hardware ROI & Sovereign Carbon Abatement Forecast
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
            Simulates dynamic cash flow horizon, capital payback inflection, and cumulative metric tons of CO₂e avoided across 60 months of high-density immersion operation.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg border border-slate-800 bg-slate-950 p-1">
            <button
              onClick={() => setActiveTab('combined')}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'combined'
                  ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Dual Overview
            </button>
            <button
              onClick={() => setActiveTab('roi')}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'roi'
                  ? 'bg-cyan-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <DollarSign className="h-3.5 w-3.5" />
              5-Yr ROI Curve
            </button>
            <button
              onClick={() => setActiveTab('carbon')}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'carbon'
                  ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Leaf className="h-3.5 w-3.5" />
              Carbon Abatement
            </button>
          </div>
        </div>
      </div>

      {/* KPI Highlight Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {/* KPI 1: 5-Yr Cumulative Revenue */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono">
            <span>5-YR GROSS REVENUE</span>
            <DollarSign className="h-3.5 w-3.5 text-cyan-400" />
          </div>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-white">
            ${aggregateMetrics.total5YrRevM}M <span className="text-xs font-normal text-slate-400">CAD</span>
          </div>
          <div className="text-[10px] text-slate-400">
            Immersion compute + district heat
          </div>
        </div>

        {/* KPI 2: 5-Yr Cumulative Net Cash Flow */}
        <div className="rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-950/30 to-slate-950 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono">
            <span>5-YR NET FREE CASH</span>
            <TrendingUp className="h-3.5 w-3.5 text-cyan-400" />
          </div>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-cyan-300">
            ${aggregateMetrics.finalCumulativeCashFlowM}M <span className="text-xs font-normal text-slate-400">CAD</span>
          </div>
          <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" /> CapEx repaid + ${aggregateMetrics.cleanTechItcCADM}M ITC
          </div>
        </div>

        {/* KPI 3: 5-Yr Cumulative ROI % */}
        <div className="rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/30 to-slate-950 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono">
            <span>5-YR HARDWARE ROI</span>
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-emerald-400">
            +{aggregateMetrics.finalRoiPercent}%
          </div>
          <div className="text-[10px] text-slate-400">
            Breakeven in <span className="text-white font-bold">{aggregateMetrics.paybackMonths} mos</span> ({aggregateMetrics.paybackYears} yrs)
          </div>
        </div>

        {/* KPI 4: 5-Yr Carbon Offset */}
        <div className="rounded-xl border border-emerald-500/40 bg-slate-950/70 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono">
            <span>5-YR CO2E AVOIDED</span>
            <Leaf className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-emerald-300">
            {aggregateMetrics.totalCarbonAvoidedMT} <span className="text-xs font-normal text-slate-400">MT</span>
          </div>
          <div className="text-[10px] text-slate-400">
            Equivalent to 100% hydro baseload
          </div>
        </div>

        {/* KPI 5: Clean Tech ITC Benefit */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-1 col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-mono">
            <span>CRA CLEAN TECH ITC</span>
            <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
          </div>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-amber-300">
            ${aggregateMetrics.cleanTechItcCADM}M <span className="text-xs font-normal text-slate-400">CAD</span>
          </div>
          <div className="text-[10px] text-slate-400">
            Direct 30% refundable tax credit
          </div>
        </div>
      </div>

      {/* Ramp Scenario Selector & Configuration Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 text-cyan-400" />
          <span className="text-slate-300 font-semibold">Deployment Ramp Scenario:</span>
          <div className="flex gap-1.5">
            <button
              onClick={() => setRampScenario('standard')}
              className={`px-2 py-0.5 rounded text-[11px] transition-colors ${
                rampScenario === 'standard'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Standard (Y1: 72% → Y5: 100%)
            </button>
            <button
              onClick={() => setRampScenario('accelerated')}
              className={`px-2 py-0.5 rounded text-[11px] transition-colors ${
                rampScenario === 'accelerated'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Accelerated (Y1: 85% → Y5: 100%)
            </button>
            <button
              onClick={() => setRampScenario('conservative')}
              className={`px-2 py-0.5 rounded text-[11px] transition-colors ${
                rampScenario === 'conservative'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Conservative (Y1: 60% → Y5: 100%)
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-slate-400 text-[11px]">
          <span>CapEx Basis: <span className="text-white font-bold">${(results.totalCapexCAD / 1_000_000).toFixed(1)}M CAD</span></span>
          <span className="text-slate-600">|</span>
          <span>Annual IT: <span className="text-cyan-300 font-bold">{results.itPowerMW} MW</span></span>
        </div>
      </div>

      {/* Main Recharts Visualization Area */}
      <div className="space-y-4">
        {/* Chart View 1: Combined / Dual Overview */}
        {activeTab === 'combined' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-slate-400">
                Left Axis: <strong className="text-cyan-400">Cash Flow & Revenue ($M CAD)</strong> | Right Axis:{' '}
                <strong className="text-emerald-400">Cumulative Carbon Avoided (MT CO₂e)</strong>
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                Zero line marks initial capital payback
              </span>
            </div>

            <div className="h-[360px] w-full rounded-xl border border-slate-800 bg-slate-950/80 p-3 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={projectionData} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="cashFlowGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="carbonGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="year" 
                    stroke="#64748b" 
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'monospace' }} 
                  />
                  <YAxis 
                    yAxisId="left"
                    stroke="#64748b"
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'monospace' }}
                    tickFormatter={(v) => `$${v}M`}
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right" 
                    stroke="#10b981"
                    tick={{ fill: '#10b981', fontSize: 11, fontFamily: 'monospace' }}
                    tickFormatter={(v) => `${(v / 1000).toFixed(0)}k MT`}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="rounded-xl border border-cyan-500/40 bg-slate-950/95 p-3.5 shadow-2xl backdrop-blur-md font-mono text-xs space-y-2 min-w-[240px]">
                            <div className="border-b border-slate-800 pb-1.5 flex items-center justify-between">
                              <span className="font-bold text-white text-sm">{label}</span>
                              <span className="text-[10px] text-cyan-400 font-semibold">
                                ROI: {d.cumulativeRoiPercent > 0 ? `+${d.cumulativeRoiPercent}%` : `${d.cumulativeRoiPercent}%`}
                              </span>
                            </div>
                            <div className="space-y-1 text-slate-300">
                              <div className="flex justify-between">
                                <span className="text-cyan-400">Annual Gross Revenue:</span>
                                <span className="font-bold text-white">${d.annualRevenueM}M CAD</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">Annual OPEX:</span>
                                <span className="text-slate-300">-${d.annualOpexM}M CAD</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-emerald-400">Annual NOI (EBITDA):</span>
                                <span className="font-bold text-emerald-300">${d.annualNoiM}M CAD</span>
                              </div>
                              <div className="flex justify-between border-t border-slate-800 pt-1">
                                <span className="text-cyan-300 font-semibold">Cumulative Net Cash:</span>
                                <span className={`font-bold ${d.cumulativeNetCashFlowM >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                                  ${d.cumulativeNetCashFlowM}M CAD
                                </span>
                              </div>
                              <div className="flex justify-between border-t border-slate-800 pt-1 text-emerald-400">
                                <span>CO₂e Avoided (Cumulative):</span>
                                <span className="font-bold text-white">{d.cumulativeCarbonAvoidedMT.toLocaleString()} MT</span>
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '10px', fontSize: '11px', fontFamily: 'monospace' }} 
                  />
                  <ReferenceLine yAxisId="left" y={0} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'CapEx Breakeven Baseline', fill: '#f87171', fontSize: 10, position: 'insideBottomLeft' }} />
                  
                  {/* Bars: Annual Revenue and NOI */}
                  <Bar yAxisId="left" dataKey="annualRevenueM" name="Annual Gross Revenue ($M)" fill="#0284c7" radius={[4, 4, 0, 0]} opacity={0.8} />
                  <Bar yAxisId="left" dataKey="annualNoiM" name="Annual NOI ($M CAD)" fill="#06b6d4" radius={[4, 4, 0, 0]} />

                  {/* Area: Cumulative Net Free Cash Flow */}
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="cumulativeNetCashFlowM"
                    name="Cumulative Net Cash Flow ($M CAD)"
                    stroke="#38bdf8"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#cashFlowGradient)"
                  />

                  {/* Line: Cumulative Carbon Offset */}
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="cumulativeCarbonAvoidedMT"
                    name="Cumulative CO₂e Offset (MT)"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={{ fill: '#10b981', r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Chart View 2: Dedicated 5-Year Hardware ROI & Payback */}
        {activeTab === 'roi' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-slate-400">
                Tracking Capital Deployment, Amortization, and Exponential Return Multiplier
              </span>
              <span className="font-mono text-cyan-400 font-semibold">
                Breakeven Month: {aggregateMetrics.paybackMonths} (Year {aggregateMetrics.paybackYears})
              </span>
            </div>

            <div className="h-[360px] w-full rounded-xl border border-slate-800 bg-slate-950/80 p-3 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={projectionData} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="roiGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="year" 
                    stroke="#64748b" 
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'monospace' }} 
                  />
                  <YAxis 
                    yAxisId="left"
                    stroke="#64748b"
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'monospace' }}
                    tickFormatter={(v) => `$${v}M`}
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right" 
                    stroke="#38bdf8"
                    tick={{ fill: '#38bdf8', fontSize: 11, fontFamily: 'monospace' }}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="rounded-xl border border-cyan-500/40 bg-slate-950/95 p-3.5 shadow-2xl backdrop-blur-md font-mono text-xs space-y-1.5 min-w-[220px]">
                            <div className="border-b border-slate-800 pb-1 font-bold text-white flex justify-between">
                              <span>{label}</span>
                              <span className="text-emerald-400">ROI: {d.cumulativeRoiPercent}%</span>
                            </div>
                            <div className="flex justify-between text-slate-300">
                              <span>Cumulative NOI:</span>
                              <span className="font-bold text-cyan-300">${d.cumulativeNoiM}M CAD</span>
                            </div>
                            <div className="flex justify-between text-slate-300">
                              <span>Net Cash Position:</span>
                              <span className={`font-bold ${d.cumulativeNetCashFlowM >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                                ${d.cumulativeNetCashFlowM}M CAD
                              </span>
                            </div>
                            <div className="flex justify-between text-slate-400 text-[11px] pt-1 border-t border-slate-800">
                              <span>Initial CapEx:</span>
                              <span>${(results.totalCapexCAD / 1_000_000).toFixed(1)}M</span>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '10px', fontSize: '11px', fontFamily: 'monospace' }} 
                  />
                  <ReferenceLine yAxisId="left" y={0} stroke="#f87171" strokeDasharray="3 3" />
                  
                  <Bar yAxisId="left" dataKey="annualNoiM" name="Annual NOI ($M CAD)" fill="#0284c7" radius={[4, 4, 0, 0]} />
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="cumulativeNetCashFlowM"
                    name="Cumulative Cash Flow ($M CAD)"
                    stroke="#10b981"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#roiGradient)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="cumulativeRoiPercent"
                    name="Cumulative ROI (%)"
                    stroke="#38bdf8"
                    strokeWidth={2.5}
                    dot={{ fill: '#38bdf8', r: 4 }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Chart View 3: Dedicated Carbon Abatement & ESG Yield */}
        {activeTab === 'carbon' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-slate-400">
                100% Zero-Carbon Hydro Baseload vs Conventional Coal/Gas Grid (0.385 MT CO₂e/MWh)
              </span>
              <span className="font-mono text-emerald-400 font-semibold">
                District Thermal Recovery: {params.heatReusePercentage}% Recaptured
              </span>
            </div>

            <div className="h-[360px] w-full rounded-xl border border-slate-800 bg-slate-950/80 p-3 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={projectionData.slice(1)} margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="carbonGreenGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="heatMWhGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="year" 
                    stroke="#64748b" 
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'monospace' }} 
                  />
                  <YAxis 
                    stroke="#64748b"
                    tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'monospace' }}
                    tickFormatter={(v) => `${(v / 1000).toFixed(0)}k MT`}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        const d = payload[0].payload;
                        return (
                          <div className="rounded-xl border border-emerald-500/40 bg-slate-950/95 p-3.5 shadow-2xl backdrop-blur-md font-mono text-xs space-y-2 min-w-[240px]">
                            <div className="border-b border-slate-800 pb-1 font-bold text-white flex justify-between">
                              <span>{label}</span>
                              <span className="text-emerald-400">{d.cumulativeCarbonAvoidedMT.toLocaleString()} MT CO₂e</span>
                            </div>
                            <div className="space-y-1 text-slate-300">
                              <div className="flex justify-between">
                                <span className="text-emerald-400">Annual Avoided:</span>
                                <span className="font-bold text-white">{d.annualCarbonAvoidedMT.toLocaleString()} MT</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-orange-400">District Heat Supplied:</span>
                                <span className="font-bold text-white">{d.districtHeatingHeatMWh.toLocaleString()} MWh</span>
                              </div>
                              <div className="flex justify-between border-t border-slate-800 pt-1 text-slate-300">
                                <span className="flex items-center gap-1"><TreePine className="h-3 w-3 text-emerald-400" /> Tree Seedlings Eq:</span>
                                <span className="font-semibold text-emerald-300">{d.equivalentTreesPlanted.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between text-slate-300">
                                <span className="flex items-center gap-1"><Car className="h-3 w-3 text-cyan-400" /> Gas Cars Displaced:</span>
                                <span className="font-semibold text-cyan-300">{d.equivalentPassengerCarsDisplaced.toLocaleString()}</span>
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '10px', fontSize: '11px', fontFamily: 'monospace' }} 
                  />
                  <Area
                    type="monotone"
                    dataKey="cumulativeCarbonAvoidedMT"
                    name="Cumulative CO₂e Offset (MT)"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#carbonGreenGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="annualCarbonAvoidedMT"
                    name="Annual CO₂e Offset (MT/yr)"
                    stroke="#38bdf8"
                    strokeWidth={2}
                    fillOpacity={0.2}
                    fill="#38bdf8"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      {/* Environmental & Financial Footnote Spec */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs font-mono">
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 space-y-1">
          <div className="text-slate-400 font-semibold flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-cyan-400" />
            Thermodynamic Baseline
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Eliminates 92% of chilling fan energy by running liquid immersion at <span className="text-cyan-300 font-bold">PUE {params.pue.toFixed(3)}</span> vs hyperscaler industry average 1.58.
          </p>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 space-y-1">
          <div className="text-slate-400 font-semibold flex items-center gap-1.5">
            <Flame className="h-3.5 w-3.5 text-orange-400" />
            District Heat Monetization
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Exports 68°C hot-side exit water to municipal networks at <span className="text-orange-300 font-bold">${params.heatReuseRateCAD}/MWh</span>, offsetting fossil boiler fuel and creating secondary cash flow.
          </p>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 space-y-1">
          <div className="text-slate-400 font-semibold flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            CRA Clean Tech ITC
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Eligible for Canadian Clean Technology Investment Tax Credit (30% refundable), lowering net initial capital outlay by <span className="text-emerald-300 font-bold">${aggregateMetrics.cleanTechItcCADM}M CAD</span>.
          </p>
        </div>
      </div>
    </div>
  );
};
