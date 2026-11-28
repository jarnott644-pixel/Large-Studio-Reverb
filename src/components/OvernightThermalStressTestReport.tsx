import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Flame,
  Cpu,
  Gauge,
  Zap,
  Copy,
  Check,
  FileText,
  Activity,
  ChevronDown,
  ChevronUp,
  Sliders,
  Sparkles,
} from 'lucide-react';

interface OvernightThermalStressTestReportProps {
  onApplyBenchmarkToController?: () => void;
  className?: string;
}

export const RAW_ASCII_STRESS_TEST_REPORT = `================================================================================
AETHER OVERNIGHT THERMAL STRESS TEST REPORT
================================================================================
Test Duration         : 8.0 Hours Continuous (28,800 Cycles)
Active Load           : 140 kW / Rack (100% Compute Duty Cycle)
Fluid Temp Peak       : 51.67 °C (Safety Margin Ceiling: 65.0 °C)
Die Temp Peak         : 74.20 °C (Safety Margin Ceiling: 85.0 °C)
Average PUE           : 1.0411 (Target: <1.050)
Peak PUE              : 1.0417
System Stability      : 100% NOMINAL — ZERO THROTTLING / ZERO FAULTS
================================================================================`;

export const STRESS_TEST_METRICS = {
  testDurationHours: 8.0,
  continuousCycles: 28800,
  activeLoadKwPerRack: 140.0,
  computeDutyCyclePercent: 100.0,
  fluidTempPeakC: 51.67,
  fluidTempCeilingC: 65.0,
  fluidSafetyMarginC: 13.33,
  dieTempPeakC: 74.20,
  dieTempCeilingC: 85.0,
  dieSafetyMarginC: 10.80,
  averagePue: 1.0411,
  targetPue: 1.050,
  peakPue: 1.0417,
  pueVariance: 0.0006,
  systemStability: '100% NOMINAL — ZERO THROTTLING / ZERO FAULTS',
  throttlingEvents: 0,
  hardwareFaults: 0,
};

// Hourly equilibrium telemetry samples across the 8-hour soak
const HOURLY_SOAK_SAMPLES = [
  { hour: '0h', fluidC: 38.2, dieC: 58.4, pue: 1.038, status: 'WARMUP' },
  { hour: '1h', fluidC: 46.8, dieC: 69.1, pue: 1.040, status: 'EQUILIBRIUM' },
  { hour: '2h', fluidC: 49.2, dieC: 72.3, pue: 1.041, status: 'EQUILIBRIUM' },
  { hour: '3h', fluidC: 50.4, dieC: 73.5, pue: 1.041, status: 'STEADY_STATE' },
  { hour: '4h', fluidC: 51.1, dieC: 73.8, pue: 1.041, status: 'STEADY_STATE' },
  { hour: '5h', fluidC: 51.4, dieC: 74.0, pue: 1.041, status: 'STEADY_STATE' },
  { hour: '6h', fluidC: 51.5, dieC: 74.1, pue: 1.041, status: 'STEADY_STATE' },
  { hour: '7h', fluidC: 51.6, dieC: 74.15, pue: 1.042, status: 'STEADY_STATE' },
  { hour: '8h', fluidC: 51.67, dieC: 74.20, pue: 1.0417, status: 'PEAK_NOMINAL' },
];

export const OvernightThermalStressTestReport: React.FC<OvernightThermalStressTestReportProps> = ({
  onApplyBenchmarkToController,
  className = '',
}) => {
  const [copiedAscii, setCopiedAscii] = useState<boolean>(false);
  const [showHourlySoak, setShowHourlySoak] = useState<boolean>(false);

  const copyAsciiReport = () => {
    navigator.clipboard.writeText(RAW_ASCII_STRESS_TEST_REPORT);
    setCopiedAscii(true);
    setTimeout(() => setCopiedAscii(false), 2000);
  };

  return (
    <div
      id="overnight-thermal-stress-test-card"
      className={`rounded-2xl border border-emerald-500/40 bg-gradient-to-b from-emerald-950/30 via-slate-950 to-slate-950 p-5 sm:p-7 shadow-2xl space-y-6 ${className}`}
    >
      {/* Header Badge & Title */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold text-emerald-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>AETHER VALIDATED CERTIFICATION</span>
            <span className="text-slate-600">•</span>
            <span className="bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded text-emerald-300">
              8.0-HOUR THERMAL SOAK TEST PASSED
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            Overnight Thermal Stress Test Report
          </h3>
          <p className="text-xs text-slate-400 max-w-2xl">
            Continuous 28,800-cycle high-throughput stress test conducted on 48U direct immersion rack under 100% compute duty cycle (140 kW active load). Validating sub-1.05 PUE and thermodynamic headroom.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs self-start lg:self-center">
          <button
            id="btn-copy-ascii-report"
            onClick={copyAsciiReport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-slate-200 hover:bg-slate-800 hover:text-white transition-colors"
          >
            {copiedAscii ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedAscii ? 'Copied ASCII' : 'Copy Raw Report'}</span>
          </button>

          {onApplyBenchmarkToController && (
            <button
              id="btn-apply-overnight-benchmark"
              onClick={onApplyBenchmarkToController}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/60 px-3.5 py-2 text-emerald-300 hover:bg-emerald-900/50 transition-colors shadow-sm shadow-emerald-500/20"
            >
              <Sliders className="h-3.5 w-3.5 text-emerald-400" />
              <span>Load In Controller</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Metric Cards with Safety Margins */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Metric 1: Test Duration */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Test Duration</span>
            <Clock className="h-3.5 w-3.5 text-cyan-400" />
          </div>
          <div className="text-2xl font-mono font-black text-white">8.0 <span className="text-xs font-normal text-slate-400">Hours</span></div>
          <div className="text-[10px] font-mono text-cyan-300">28,800 Cycles Continuous</div>
        </div>

        {/* Metric 2: Active Load */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Active Load</span>
            <Zap className="h-3.5 w-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-mono font-black text-white">140 <span className="text-xs font-normal text-slate-400">kW / Rack</span></div>
          <div className="text-[10px] font-mono text-emerald-400">100% Compute Duty Cycle</div>
        </div>

        {/* Metric 3: Fluid Temp Peak */}
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Fluid Temp Peak</span>
            <Flame className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-mono font-black text-emerald-300">51.67 <span className="text-xs font-normal text-slate-400">°C</span></div>
          <div className="text-[10px] font-mono text-emerald-400 flex items-center justify-between">
            <span>Safety Ceiling: 65.0°C</span>
            <span className="font-bold">+13.33°C</span>
          </div>
        </div>

        {/* Metric 4: Die Temp Peak */}
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Die Temp Peak</span>
            <Cpu className="h-3.5 w-3.5 text-cyan-400" />
          </div>
          <div className="text-2xl font-mono font-black text-cyan-300">74.20 <span className="text-xs font-normal text-slate-400">°C</span></div>
          <div className="text-[10px] font-mono text-cyan-400 flex items-center justify-between">
            <span>Safety Ceiling: 85.0°C</span>
            <span className="font-bold">+10.80°C</span>
          </div>
        </div>

        {/* Metric 5: Average PUE */}
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Average PUE</span>
            <Gauge className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-mono font-black text-emerald-300">1.0411</div>
          <div className="text-[10px] font-mono text-emerald-400 flex items-center justify-between">
            <span>Target: &lt;1.050</span>
            <span className="font-bold">Peak: 1.0417</span>
          </div>
        </div>

        {/* Metric 6: System Stability */}
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Stability</span>
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="text-xl font-mono font-black text-emerald-300">100% NOMINAL</div>
          <div className="text-[10px] font-mono text-emerald-400">Zero Throttling / 0 Faults</div>
        </div>
      </div>

      {/* Thermodynamic Headroom Comparison Bars */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 sm:p-5 space-y-4 font-mono text-xs">
        <div className="flex items-center justify-between">
          <span className="font-bold text-white uppercase tracking-wider text-xs">
            Safety Margin Headroom Analysis
          </span>
          <span className="text-[11px] text-slate-400">28,800 Soak Cycles Certified</span>
        </div>

        {/* Fluid Headroom Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-300">
              Dielectric Fluid Temperature: <strong className="text-emerald-300">51.67 °C</strong>
            </span>
            <span className="text-slate-400">
              Ceiling: 65.0 °C (<strong className="text-emerald-400">+13.33 °C / 20.5% Safety Margin</strong>)
            </span>
          </div>
          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden flex border border-slate-800">
            <div
              className="bg-emerald-500 h-full rounded-l-full"
              style={{ width: `${(51.67 / 65.0) * 100}%` }}
              title="Operating Peak: 51.67°C"
            />
            <div
              className="bg-emerald-950/80 h-full flex-1 border-l border-emerald-500/40"
              title="Headroom: 13.33°C"
            />
          </div>
        </div>

        {/* Die Headroom Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-300">
              Silicon Die Junction Peak: <strong className="text-cyan-300">74.20 °C</strong>
            </span>
            <span className="text-slate-400">
              Ceiling: 85.0 °C (<strong className="text-cyan-400">+10.80 °C / 12.7% Safety Margin</strong>)
            </span>
          </div>
          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden flex border border-slate-800">
            <div
              className="bg-cyan-500 h-full rounded-l-full"
              style={{ width: `${(74.20 / 85.0) * 100}%` }}
              title="Operating Peak: 74.20°C"
            />
            <div
              className="bg-cyan-950/80 h-full flex-1 border-l border-cyan-500/40"
              title="Headroom: 10.80°C"
            />
          </div>
        </div>

        {/* PUE Efficiency Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-slate-300">
              Power Usage Effectiveness (PUE): <strong className="text-emerald-300">1.0411 Avg</strong> (Peak: 1.0417)
            </span>
            <span className="text-slate-400">
              Sovereign Spec Target: &lt;1.050 (<strong className="text-emerald-400">-0.0089 Surplus Efficiency</strong>)
            </span>
          </div>
          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden flex border border-slate-800">
            <div
              className="bg-emerald-400 h-full rounded-l-full"
              style={{ width: `${(1.0411 / 1.58) * 100}%` }}
              title="AETHER PUE: 1.0411"
            />
            <div
              className="bg-slate-800/80 h-full flex-1 border-l border-slate-700"
              title="Legacy Air Chiller Baseline: 1.580"
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>AETHER Immersion: 1.041</span>
            <span>Target Cap: 1.050</span>
            <span>Legacy Air-Cooling: 1.580</span>
          </div>
        </div>
      </div>

      {/* Raw ASCII Report Container */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs overflow-x-auto">
        <div className="flex items-center justify-between text-slate-400 mb-2 border-b border-slate-850 pb-2">
          <span className="font-bold text-white flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-cyan-400" />
            OFFICIAL BENCHMARK LOG EMBED
          </span>
          <button
            onClick={() => setShowHourlySoak(!showHourlySoak)}
            className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 text-[11px]"
          >
            <span>{showHourlySoak ? 'Hide Hourly Soak Log' : 'View 8h Hourly Soak Curve'}</span>
            {showHourlySoak ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>

        <pre className="text-emerald-400 text-[11px] leading-relaxed select-all">
          {RAW_ASCII_STRESS_TEST_REPORT}
        </pre>

        {/* Expandable Hourly Soak Table */}
        {showHourlySoak && (
          <div className="mt-4 pt-3 border-t border-slate-850">
            <div className="text-[11px] text-slate-400 mb-2">Hourly Equilibrium Progression (140 kW Continuous):</div>
            <table className="w-full text-left text-[11px] text-slate-300">
              <thead className="text-slate-500 border-b border-slate-800">
                <tr>
                  <th className="py-1">Time Elapsed</th>
                  <th className="py-1">Fluid Temp (°C)</th>
                  <th className="py-1">Die Temp (°C)</th>
                  <th className="py-1">PUE Reading</th>
                  <th className="py-1">Thermodynamic Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {HOURLY_SOAK_SAMPLES.map((row) => (
                  <tr key={row.hour} className="hover:bg-slate-900/40">
                    <td className="py-1 font-bold text-white">{row.hour}</td>
                    <td className="py-1 text-emerald-300">{row.fluidC} °C</td>
                    <td className="py-1 text-cyan-300">{row.dieC} °C</td>
                    <td className="py-1 text-slate-200">{row.pue}</td>
                    <td className="py-1 font-bold text-emerald-400">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
