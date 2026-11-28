import React, { useState, useEffect, useRef } from 'react';
import {
  Activity,
  AlertTriangle,
  Flame,
  Gauge,
  Zap,
  Droplets,
  Server,
  Play,
  Pause,
  RefreshCw,
  Terminal,
  Code,
  Check,
  Copy,
  Cpu,
  ShieldAlert,
  ShieldCheck,
  ExternalLink,
  Award,
} from 'lucide-react';
import { PodStatus, RackTelemetry, TelemetryLogEntry } from '../types';
import { OvernightThermalStressTestReport } from './OvernightThermalStressTestReport';

interface ImmersionPodTelemetryProps {
  initialRackId?: string;
}

export const ImmersionPodTelemetry: React.FC<ImmersionPodTelemetryProps> = ({
  initialRackId = 'POD-01-RACK-14',
}) => {
  // Controller State
  const [rackId, setRackId] = useState<string>(initialRackId);
  const [itPowerKw, setItPowerKw] = useState<number>(140.0);
  const [auxPowerKw, setAuxPowerKw] = useState<number>(5.6);
  const [dieTempC, setDieTempC] = useState<number>(72.4);
  const [fluidTempC, setFluidTempC] = useState<number>(48.2);
  const [fluidFlowLpm, setFluidFlowLpm] = useState<number>(185.0);
  const [maxFluidTemp, setMaxFluidTemp] = useState<number>(65.0);
  const [maxDieTemp, setMaxDieTemp] = useState<number>(85.0);
  const [showStressTestReport, setShowStressTestReport] = useState<boolean>(true);

  // Execution & Live Stream State
  const [isLiveStreaming, setIsLiveStreaming] = useState<boolean>(false);
  const [activeEngine, setActiveEngine] = useState<'python' | 'v8'>('python');
  const [activeTab, setActiveTab] = useState<'console' | 'code' | 'logs'>('console');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [pythonSourceCode, setPythonSourceCode] = useState<string>('');
  const [pythonRawJson, setPythonRawJson] = useState<string | null>(null);

  // Latest Telemetry Reading
  const [telemetry, setTelemetry] = useState<RackTelemetry>({
    rack_id: initialRackId,
    it_power_kw: 140.0,
    aux_power_kw: 5.6,
    die_temp_celsius: 72.4,
    fluid_temp_celsius: 48.2,
    fluid_flow_lpm: 185.0,
    pue: 1.04,
    status: 'NOMINAL',
    timestamp: new Date().toISOString(),
  });

  // Telemetry Log History
  const [logs, setLogs] = useState<TelemetryLogEntry[]>([
    {
      id: 'log-0',
      timestamp: new Date().toLocaleTimeString(),
      level: 'INFO',
      rack_id: initialRackId,
      message: `Daemon initialized on ${initialRackId}. Max Fluid: 65.0°C | Max Die: 85.0°C`,
    },
    {
      id: 'log-1',
      timestamp: new Date().toLocaleTimeString(),
      level: 'INFO',
      rack_id: initialRackId,
      message: `Initial sensor poll: 140 kW IT load, 5.6 kW Aux load. PUE: 1.040 [NOMINAL]`,
    },
  ]);

  const logContainerRef = useRef<HTMLDivElement>(null);

  // Fetch Python Source Code on mount
  useEffect(() => {
    fetch('/api/telemetry/immersion-pod/source')
      .then((res) => res.json())
      .then((data) => {
        if (data.source_code) {
          setPythonSourceCode(data.source_code);
        }
      })
      .catch(() => {
        // Fallback static source
        setPythonSourceCode(`# Immersion Pod Controller
class ImmersionPodController:
    def __init__(self, rack_id: str, max_fluid_temp: float = 65.0, max_die_temp: float = 85.0):
        self.rack_id = rack_id
        self.max_fluid_temp = max_fluid_temp
        self.max_die_temp = max_die_temp

    def calculate_pue(self, it_power: float, aux_power: float) -> float:
        if it_power <= 0:
            return 1.0
        return round((it_power + aux_power) / it_power, 3)
`);
      });
  }, []);

  // Process Readings function
  const executeController = async (params?: {
    it?: number;
    aux?: number;
    die?: number;
    fluid?: number;
    flow?: number;
    overrideRackId?: string;
  }) => {
    setIsProcessing(true);
    const targetIt = params?.it ?? itPowerKw;
    const targetAux = params?.aux ?? auxPowerKw;
    const targetDie = params?.die ?? dieTempC;
    const targetFluid = params?.fluid ?? fluidTempC;
    const targetFlow = params?.flow ?? fluidFlowLpm;
    const targetRack = params?.overrideRackId ?? rackId;

    try {
      const res = await fetch('/api/telemetry/immersion-pod/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rack_id: targetRack,
          it_power_kw: targetIt,
          aux_power_kw: targetAux,
          die_temp_celsius: targetDie,
          fluid_temp_celsius: targetFluid,
          fluid_flow_lpm: targetFlow,
          max_fluid_temp: maxFluidTemp,
          max_die_temp: maxDieTemp,
          use_python: activeEngine === 'python',
        }),
      });

      const data = await res.json();
      if (data.success && data.telemetry) {
        setTelemetry(data.telemetry);
        setPythonRawJson(JSON.stringify(data.telemetry, null, 2));

        // Add log entry
        let level: 'INFO' | 'WARNING' | 'CRITICAL' = 'INFO';
        let logMsg = `Sensor reading processed. PUE: ${data.telemetry.pue} [${data.telemetry.status}]`;

        if (data.telemetry.status === 'THERMAL_SHEDDING_ACTIVE') {
          level = 'CRITICAL';
          logMsg = `CRITICAL: ${targetRack} Exceeded Thermal Limit! Fluid: ${targetFluid.toFixed(1)}°C, Die: ${targetDie.toFixed(1)}°C. Throttling workload 40%.`;
        } else if (data.telemetry.status === 'PUE_DEGRADED_WARNING') {
          level = 'WARNING';
          logMsg = `ALERT: ${targetRack} PUE degraded to ${data.telemetry.pue}. Check auxiliary pump efficiency.`;
        }

        const newEntry: TelemetryLogEntry = {
          id: `log-${Date.now()}-${Math.random()}`,
          timestamp: new Date().toLocaleTimeString(),
          level,
          rack_id: targetRack,
          message: data.stderr || logMsg,
        };

        setLogs((prev) => [newEntry, ...prev.slice(0, 40)]);
      }
    } catch (err: any) {
      console.warn('Telemetry process error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  // Live polling stream effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isLiveStreaming) {
      interval = setInterval(async () => {
        try {
          // Slight realistic thermodynamic fluctuations
          const jitterIt = Number((itPowerKw + (Math.random() - 0.5) * 1.8).toFixed(1));
          const jitterAux = Number((auxPowerKw + (Math.random() - 0.5) * 0.25).toFixed(2));
          const jitterDie = Number((dieTempC + (Math.random() - 0.5) * 0.6).toFixed(1));
          const jitterFluid = Number((fluidTempC + (Math.random() - 0.5) * 0.4).toFixed(1));
          const jitterFlow = Number((fluidFlowLpm + (Math.random() - 0.5) * 2.0).toFixed(1));

          executeController({
            it: jitterIt,
            aux: jitterAux,
            die: jitterDie,
            fluid: jitterFluid,
            flow: jitterFlow,
          });
        } catch {
          // silent in stream
        }
      }, 2000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLiveStreaming, itPowerKw, auxPowerKw, dieTempC, fluidTempC, fluidFlowLpm, rackId, activeEngine]);

  // Scenario presets
  const applyPreset = (preset: 'nominal' | 'cavitation' | 'shedding' | 'arctic' | 'overnight') => {
    if (preset === 'overnight') {
      setItPowerKw(140.0);
      setAuxPowerKw(5.755); // (140 + 5.755) / 140 = 1.0411 PUE
      setDieTempC(74.20);
      setFluidTempC(51.67);
      setFluidFlowLpm(192.4);
      executeController({ it: 140.0, aux: 5.755, die: 74.20, fluid: 51.67, flow: 192.4 });
    } else if (preset === 'nominal') {
      setItPowerKw(140.0);
      setAuxPowerKw(5.6);
      setDieTempC(72.4);
      setFluidTempC(48.2);
      setFluidFlowLpm(185.0);
      executeController({ it: 140.0, aux: 5.6, die: 72.4, fluid: 48.2, flow: 185.0 });
    } else if (preset === 'cavitation') {
      setItPowerKw(140.0);
      setAuxPowerKw(14.8);
      setDieTempC(74.0);
      setFluidTempC(50.5);
      setFluidFlowLpm(145.0);
      executeController({ it: 140.0, aux: 14.8, die: 74.0, fluid: 50.5, flow: 145.0 });
    } else if (preset === 'shedding') {
      setItPowerKw(165.0);
      setAuxPowerKw(8.2);
      setDieTempC(89.5);
      setFluidTempC(68.4);
      setFluidFlowLpm(205.0);
      executeController({ it: 165.0, aux: 8.2, die: 89.5, fluid: 68.4, flow: 205.0 });
    } else if (preset === 'arctic') {
      setItPowerKw(140.0);
      setAuxPowerKw(3.8);
      setDieTempC(64.2);
      setFluidTempC(41.0);
      setFluidFlowLpm(190.0);
      executeController({ it: 140.0, aux: 3.8, die: 64.2, fluid: 41.0, flow: 190.0 });
    }
  };

  const copyPythonCode = () => {
    navigator.clipboard.writeText(pythonSourceCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const totalPodPower = Number((telemetry.it_power_kw + telemetry.aux_power_kw).toFixed(2));
  const isThermalShedding = telemetry.status === 'THERMAL_SHEDDING_ACTIVE';
  const isPueDegraded = telemetry.status === 'PUE_DEGRADED_WARNING';
  const isNominal = telemetry.status === 'NOMINAL';

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-950 p-5 sm:p-6 shadow-2xl space-y-6">
      {/* Top Header & Telemetry Status Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <Activity className="h-3.5 w-3.5 animate-pulse text-cyan-400" />
            <span>AETHER THERMODYNAMIC TELEMETRY DAEMON</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300">PYTHON 3.10 MICRO-CONTROLLER</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              Immersion Pod Controller
              <span className="font-mono text-xs font-normal text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                {rackId}
              </span>
            </h3>

            {/* Status Pill */}
            {isNominal && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-3 py-1 font-mono text-xs font-bold text-emerald-300 shadow-sm shadow-emerald-500/20">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                STATUS: NOMINAL (100% WORKLOAD)
              </span>
            )}
            {isPueDegraded && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/50 bg-amber-950/60 px-3 py-1 font-mono text-xs font-bold text-amber-300 shadow-sm shadow-amber-500/20 animate-pulse">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                ALERT: PUE DEGRADED (&gt;1.08)
              </span>
            )}
            {isThermalShedding && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/60 bg-rose-950/80 px-3 py-1 font-mono text-xs font-bold text-rose-200 shadow-lg shadow-rose-500/30 animate-pulse">
                <Flame className="h-3.5 w-3.5 text-rose-400" />
                CRITICAL: THERMAL SHEDDING ACTIVE (40% THROTTLE)
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 max-w-2xl">
            Real-time closed-loop supervisor running <code className="text-cyan-300 font-mono">ImmersionPodController</code> logic. Continuously computes PUE, validates fluid and die limits, and commands workload throttling.
          </p>
        </div>

        {/* Live Controls & Engine Select */}
        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
          <button
            onClick={() => setShowStressTestReport(!showStressTestReport)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-mono text-xs font-bold transition-all ${
              showStressTestReport
                ? 'bg-emerald-500/20 border border-emerald-500/60 text-emerald-300'
                : 'border border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Award className="h-3.5 w-3.5 text-emerald-400" />
            <span>{showStressTestReport ? 'Hide 8.0h Report' : 'View 8.0h Soak Report'}</span>
          </button>

          <button
            onClick={() => setIsLiveStreaming(!isLiveStreaming)}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-bold transition-all ${
              isLiveStreaming
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/30'
                : 'border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
            }`}
          >
            {isLiveStreaming ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Live Stream Active (2s)</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-emerald-400" />
                <span>Start Live Stream</span>
              </>
            )}
          </button>

          <button
            onClick={() => executeController()}
            disabled={isProcessing}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/40 px-3 py-2 font-mono text-xs font-semibold text-cyan-300 hover:bg-cyan-900/40 transition-colors"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isProcessing ? 'animate-spin' : ''}`} />
            <span>Poll Now</span>
          </button>

          {/* Engine Selector */}
          <div className="flex rounded-lg border border-slate-800 bg-slate-900/80 p-0.5 font-mono text-[11px]">
            <button
              onClick={() => setActiveEngine('python')}
              className={`px-2.5 py-1 rounded transition-colors ${
                activeEngine === 'python'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Python 3.10
            </button>
            <button
              onClick={() => setActiveEngine('v8')}
              className={`px-2.5 py-1 rounded transition-colors ${
                activeEngine === 'v8'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              V8 Engine
            </button>
          </div>
        </div>
      </div>

      {/* Critical Thermal Warning Banner if Throttled */}
      {isThermalShedding && (
        <div className="rounded-xl border border-rose-500/60 bg-gradient-to-r from-rose-950/90 via-red-950/60 to-rose-950/90 p-4 shadow-lg shadow-rose-950/50 flex items-start gap-3">
          <Flame className="h-5 w-5 text-rose-400 shrink-0 mt-0.5 animate-bounce" />
          <div className="space-y-1">
            <h4 className="font-mono text-xs font-bold text-rose-200 uppercase tracking-wide">
              Thermodynamic Shedding Safeguard Triggered
            </h4>
            <p className="text-xs text-rose-300/90 leading-relaxed">
              Temperatures have exceeded safety envelope (Die: {telemetry.die_temp_celsius}°C vs max {maxDieTemp}°C | Fluid: {telemetry.fluid_temp_celsius}°C vs max {maxFluidTemp}°C). Workload throttled to <strong>60% capacity (40% shed)</strong> to protect silicon dies and prevent vapor cavitation.
            </p>
          </div>
        </div>
      )}

      {isPueDegraded && (
        <div className="rounded-xl border border-amber-500/50 bg-amber-950/60 p-4 shadow-md flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-mono text-xs font-bold text-amber-200 uppercase tracking-wide">
              Auxiliary Pump Efficiency Degradation (PUE: {telemetry.pue})
            </h4>
            <p className="text-xs text-amber-300/90 leading-relaxed">
              Auxiliary pumping load ({telemetry.aux_power_kw} kW) is consuming &gt;7.4% of total pod energy. Check CDU primary mag-drive pump curve and secondary loop hydraulic filters.
            </p>
          </div>
        </div>
      )}

      {/* Live Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Metric 1: PUE */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Computed PUE</span>
            <Gauge className="h-3.5 w-3.5 text-cyan-400" />
          </div>
          <div
            className={`text-2xl font-mono font-black ${
              telemetry.pue <= 1.05
                ? 'text-emerald-400'
                : telemetry.pue <= 1.08
                ? 'text-cyan-300'
                : 'text-amber-400'
            }`}
          >
            {telemetry.pue.toFixed(3)}
          </div>
          <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
            <span>(IT+Aux)/IT</span>
            <span className="text-emerald-400 font-semibold">Legacy: 1.58</span>
          </div>
        </div>

        {/* Metric 2: IT Load */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">IT Workload</span>
            <Server className="h-3.5 w-3.5 text-blue-400" />
          </div>
          <div className="text-2xl font-mono font-black text-white">
            {telemetry.it_power_kw.toFixed(1)} <span className="text-xs font-normal text-slate-400">kW</span>
          </div>
          <div className="text-[10px] font-mono text-slate-400">
            {isThermalShedding ? (
              <span className="text-rose-400 font-bold">Throttled (40% Shed)</span>
            ) : (
              <span className="text-slate-400">48U Submerged Compute</span>
            )}
          </div>
        </div>

        {/* Metric 3: Aux Load */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Aux Pump Load</span>
            <Zap className="h-3.5 w-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-mono font-black text-white">
            {telemetry.aux_power_kw.toFixed(2)} <span className="text-xs font-normal text-slate-400">kW</span>
          </div>
          <div className="text-[10px] font-mono text-slate-400">
            {((telemetry.aux_power_kw / totalPodPower) * 100).toFixed(1)}% of total power
          </div>
        </div>

        {/* Metric 4: Die Temp */}
        <div
          className={`rounded-xl border p-3.5 space-y-1 transition-all ${
            telemetry.die_temp_celsius > maxDieTemp
              ? 'border-rose-500/80 bg-rose-950/40'
              : 'border-slate-800 bg-slate-900/60'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Die Junction</span>
            <Cpu
              className={`h-3.5 w-3.5 ${
                telemetry.die_temp_celsius > maxDieTemp ? 'text-rose-400' : 'text-cyan-400'
              }`}
            />
          </div>
          <div
            className={`text-2xl font-mono font-black ${
              telemetry.die_temp_celsius > maxDieTemp
                ? 'text-rose-400 animate-pulse'
                : telemetry.die_temp_celsius > 80
                ? 'text-amber-300'
                : 'text-white'
            }`}
          >
            {telemetry.die_temp_celsius.toFixed(1)} <span className="text-xs font-normal text-slate-400">°C</span>
          </div>
          <div className="text-[10px] font-mono text-slate-400 flex justify-between">
            <span>Threshold:</span>
            <span className="text-slate-300 font-bold">&lt; {maxDieTemp}°C</span>
          </div>
        </div>

        {/* Metric 5: Fluid Temp */}
        <div
          className={`rounded-xl border p-3.5 space-y-1 transition-all ${
            telemetry.fluid_temp_celsius > maxFluidTemp
              ? 'border-rose-500/80 bg-rose-950/40'
              : 'border-slate-800 bg-slate-900/60'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">PAO Fluid</span>
            <Droplets
              className={`h-3.5 w-3.5 ${
                telemetry.fluid_temp_celsius > maxFluidTemp ? 'text-rose-400' : 'text-blue-400'
              }`}
            />
          </div>
          <div
            className={`text-2xl font-mono font-black ${
              telemetry.fluid_temp_celsius > maxFluidTemp
                ? 'text-rose-400 animate-pulse'
                : telemetry.fluid_temp_celsius > 55
                ? 'text-amber-300'
                : 'text-cyan-300'
            }`}
          >
            {telemetry.fluid_temp_celsius.toFixed(1)} <span className="text-xs font-normal text-slate-400">°C</span>
          </div>
          <div className="text-[10px] font-mono text-slate-400 flex justify-between">
            <span>Threshold:</span>
            <span className="text-slate-300 font-bold">&lt; {maxFluidTemp}°C</span>
          </div>
        </div>

        {/* Metric 6: Flow Rate */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Coolant Flow</span>
            <Activity className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="text-2xl font-mono font-black text-white">
            {telemetry.fluid_flow_lpm.toFixed(1)} <span className="text-xs font-normal text-slate-400">LPM</span>
          </div>
          <div className="text-[10px] font-mono text-slate-400">
            {(telemetry.fluid_flow_lpm / telemetry.it_power_kw).toFixed(2)} LPM/kW Velocity
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs: Console vs Python Code vs Event Logs */}
      <div className="border-b border-slate-800 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1 font-mono text-xs">
          <button
            onClick={() => setActiveTab('console')}
            className={`flex items-center gap-2 py-2.5 px-3 border-b-2 font-bold transition-colors ${
              activeTab === 'console'
                ? 'border-cyan-400 text-cyan-300 bg-cyan-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Gauge className="h-3.5 w-3.5" />
            <span>Interactive Calibration & Presets</span>
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-2 py-2.5 px-3 border-b-2 font-bold transition-colors ${
              activeTab === 'code'
                ? 'border-cyan-400 text-cyan-300 bg-cyan-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Code className="h-3.5 w-3.5" />
            <span>Python Controller Source Code</span>
          </button>

          <button
            onClick={() => setActiveTab('logs')}
            className={`flex items-center gap-2 py-2.5 px-3 border-b-2 font-bold transition-colors ${
              activeTab === 'logs'
                ? 'border-cyan-400 text-cyan-300 bg-cyan-950/20'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>Telemetry Audit Stream ({logs.length})</span>
          </button>
        </div>

        {/* Rack Selector */}
        <div className="hidden sm:flex items-center gap-2 font-mono text-xs">
          <span className="text-slate-500">SELECT POD:</span>
          <select
            value={rackId}
            onChange={(e) => {
              const newId = e.target.value;
              setRackId(newId);
              executeController({ overrideRackId: newId });
            }}
            className="rounded bg-slate-900 border border-slate-800 px-2 py-1 text-cyan-300 text-xs focus:outline-none focus:border-cyan-500"
          >
            <option value="POD-01-RACK-14">POD-01-RACK-14 (140 kW Spec)</option>
            <option value="POD-01-RACK-08">POD-01-RACK-08 (120 kW Spec)</option>
            <option value="POD-02-RACK-22">POD-02-RACK-22 (160 kW Peak)</option>
            <option value="POD-03-RACK-01">POD-03-RACK-01 (Testing Bench)</option>
          </select>
        </div>
      </div>

      {/* TAB 1: Console Calibration & Presets */}
      {activeTab === 'console' && (
        <div className="space-y-6">
          {/* Overnight Thermal Stress Test Report Embed */}
          {showStressTestReport && (
            <OvernightThermalStressTestReport
              onApplyBenchmarkToController={() => applyPreset('overnight')}
            />
          )}

          {/* Preset Buttons */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-slate-300 uppercase tracking-wider">
                Automated Stress Testing & Diagnostic Presets
              </span>
              <span className="font-mono text-[10px] text-slate-500">
                Instantly trigger controller guardrails & verified benchmarks
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <button
                onClick={() => applyPreset('overnight')}
                className="rounded-xl border border-emerald-500/50 bg-gradient-to-b from-emerald-950/40 to-slate-900/90 hover:border-emerald-400 p-3 text-left transition-all group shadow-sm shadow-emerald-500/20"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] font-bold text-emerald-400">BENCHMARK</span>
                  <Award className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <div className="text-xs font-bold text-white group-hover:text-emerald-300">
                  8.0h Overnight Soak
                </div>
                <div className="text-[10px] font-mono text-emerald-300/90 mt-1">
                  140 kW • 51.67°C • PUE 1.0411 [CERTIFIED]
                </div>
              </button>

              <button
                onClick={() => applyPreset('nominal')}
                className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 hover:bg-emerald-950/40 p-3 text-left transition-all group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] font-bold text-emerald-400">PRESET 01</span>
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <div className="text-xs font-bold text-white group-hover:text-emerald-300">
                  Nominal 140 kW Load
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-1">
                  140 kW IT • 5.6 kW Aux • PUE 1.040 [NOMINAL]
                </div>
              </button>

              <button
                onClick={() => applyPreset('cavitation')}
                className="rounded-xl border border-amber-500/30 bg-amber-950/20 hover:bg-amber-950/40 p-3 text-left transition-all group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] font-bold text-amber-400">PRESET 02</span>
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                </div>
                <div className="text-xs font-bold text-white group-hover:text-amber-300">
                  Pump Degradation Warning
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-1">
                  140 kW IT • 14.8 kW Aux • PUE 1.106 [&gt;1.08 Alert]
                </div>
              </button>

              <button
                onClick={() => applyPreset('shedding')}
                className="rounded-xl border border-rose-500/40 bg-rose-950/30 hover:bg-rose-950/50 p-3 text-left transition-all group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] font-bold text-rose-400">PRESET 03</span>
                  <Flame className="h-3.5 w-3.5 text-rose-400" />
                </div>
                <div className="text-xs font-bold text-white group-hover:text-rose-300">
                  Thermal Shedding Emergency
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-1">
                  Die: 89.5°C (&gt;85°C) • Fluid: 68.4°C • 40% Throttle
                </div>
              </button>

              <button
                onClick={() => applyPreset('arctic')}
                className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 hover:bg-cyan-950/40 p-3 text-left transition-all group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] font-bold text-cyan-400">PRESET 04</span>
                  <Activity className="h-3.5 w-3.5 text-cyan-400" />
                </div>
                <div className="text-xs font-bold text-white group-hover:text-cyan-300">
                  Deep Winter Free Cooling
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-1">
                  140 kW IT • 3.8 kW Aux • PUE 1.027 [Cryo-Loop]
                </div>
              </button>
            </div>
          </div>

          {/* Interactive Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/40 border border-slate-800 rounded-xl p-5">
            {/* IT Power Slider */}
            <div className="space-y-2">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-slate-400">IT Power Load (kW):</span>
                <span className="text-cyan-300 font-bold">{itPowerKw.toFixed(1)} kW</span>
              </div>
              <input
                type="range"
                min="50"
                max="180"
                step="1"
                value={itPowerKw}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setItPowerKw(val);
                  executeController({ it: val });
                }}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-500">
                <span>50 kW</span>
                <span>140 kW (AETHER Design)</span>
                <span>180 kW Max</span>
              </div>
            </div>

            {/* Aux Power Slider */}
            <div className="space-y-2">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-slate-400">Auxiliary Pumping Load (kW):</span>
                <span className="text-amber-300 font-bold">{auxPowerKw.toFixed(2)} kW</span>
              </div>
              <input
                type="range"
                min="2"
                max="25"
                step="0.2"
                value={auxPowerKw}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setAuxPowerKw(val);
                  executeController({ aux: val });
                }}
                className="w-full accent-amber-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-500">
                <span>2.0 kW</span>
                <span>5.6 kW Nominal</span>
                <span>25.0 kW Cavitation</span>
              </div>
            </div>

            {/* Die Temp Slider */}
            <div className="space-y-2">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-slate-400">Silicon Die Junction Temp (°C):</span>
                <span
                  className={`font-bold ${
                    dieTempC > maxDieTemp ? 'text-rose-400 animate-pulse' : 'text-cyan-300'
                  }`}
                >
                  {dieTempC.toFixed(1)}°C (Limit: {maxDieTemp}°C)
                </span>
              </div>
              <input
                type="range"
                min="45"
                max="95"
                step="0.5"
                value={dieTempC}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setDieTempC(val);
                  executeController({ die: val });
                }}
                className={`w-full cursor-pointer h-1.5 bg-slate-800 rounded-lg ${
                  dieTempC > maxDieTemp ? 'accent-rose-500' : 'accent-cyan-400'
                }`}
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-500">
                <span>45°C</span>
                <span className="text-rose-400 font-semibold">85°C Max Guardrail</span>
                <span>95°C Danger</span>
              </div>
            </div>

            {/* Fluid Temp Slider */}
            <div className="space-y-2">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-slate-400">PAO Dielectric Fluid Temp (°C):</span>
                <span
                  className={`font-bold ${
                    fluidTempC > maxFluidTemp ? 'text-rose-400 animate-pulse' : 'text-blue-300'
                  }`}
                >
                  {fluidTempC.toFixed(1)}°C (Limit: {maxFluidTemp}°C)
                </span>
              </div>
              <input
                type="range"
                min="30"
                max="75"
                step="0.5"
                value={fluidTempC}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setFluidTempC(val);
                  executeController({ fluid: val });
                }}
                className={`w-full cursor-pointer h-1.5 bg-slate-800 rounded-lg ${
                  fluidTempC > maxFluidTemp ? 'accent-rose-500' : 'accent-blue-400'
                }`}
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-500">
                <span>30°C</span>
                <span className="text-rose-400 font-semibold">65°C Max Guardrail</span>
                <span>75°C Degraded</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Python Controller Source Code */}
      {activeTab === 'code' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div>
              <div className="font-mono text-xs font-bold text-cyan-400 flex items-center gap-2">
                <span>scripts/immersion_pod_controller.py</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">Production Python 3.10 Runtime</span>
              </div>
              <p className="text-xs text-slate-400">
                Executable micro-controller script. Integrated directly into the AETHER telemetry daemon.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={copyPythonCode}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:bg-slate-800 transition-colors"
              >
                {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedCode ? 'Copied to Clipboard' : 'Copy Python Source'}</span>
              </button>

              <button
                onClick={() => executeController()}
                disabled={isProcessing}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/60 px-3 py-1.5 font-mono text-xs text-cyan-300 hover:bg-cyan-900/60 transition-colors"
              >
                <Play className="h-3.5 w-3.5 text-cyan-400" />
                <span>Execute Script</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Code Box */}
            <div className="lg:col-span-8 bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs overflow-x-auto text-slate-300 max-h-96">
              <pre>
                <code>{pythonSourceCode}</code>
              </pre>
            </div>

            {/* Output Raw JSON */}
            <div className="lg:col-span-4 flex flex-col space-y-2 bg-slate-900/50 border border-slate-800 rounded-xl p-4 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                <span className="font-bold text-cyan-400">JSON STDOUT (asdict)</span>
                <span className="text-[10px] text-slate-500">Exit Code 0</span>
              </div>
              <pre className="text-emerald-300 text-[11px] overflow-auto flex-1 max-h-80">
                {pythonRawJson || JSON.stringify(telemetry, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Event Logs */}
      {activeTab === 'logs' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Terminal className="h-4 w-4 text-cyan-400" />
              Live Telemetry Stream Logger ([AETHER-TELEMETRY])
            </span>
            <button
              onClick={() => setLogs([])}
              className="text-[11px] font-mono text-slate-500 hover:text-slate-300"
            >
              Clear Buffer
            </button>
          </div>

          <div
            ref={logContainerRef}
            className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-300 space-y-2 max-h-80 overflow-y-auto"
          >
            {logs.length === 0 ? (
              <div className="text-slate-600 text-center py-6">Buffer empty. Run controller to log events.</div>
            ) : (
              logs.map((log) => (
                <div
                  key={log.id}
                  className={`p-2 rounded border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    log.level === 'CRITICAL'
                      ? 'border-rose-500/40 bg-rose-950/40 text-rose-200'
                      : log.level === 'WARNING'
                      ? 'border-amber-500/40 bg-amber-950/30 text-amber-200'
                      : 'border-slate-800/80 bg-slate-900/40 text-slate-300'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-2.5">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                        log.level === 'CRITICAL'
                          ? 'bg-rose-500 text-slate-950'
                          : log.level === 'WARNING'
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-cyan-900 text-cyan-200'
                      }`}
                    >
                      {log.level}
                    </span>
                    <span className="text-slate-400 text-[11px]">{log.timestamp}</span>
                    <span className="font-semibold">{log.message}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono self-end sm:self-auto">
                    {log.rack_id}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
