import React, { useState, useEffect, useCallback } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  Send,
  Activity,
  RefreshCw,
  XCircle,
  Check,
  Copy,
  Code2,
  Database,
  Zap,
  ArrowRight,
  Play,
  Pause,
  AlertTriangle,
  ShieldCheck,
  Network,
  Wrench,
  Layers
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import {
  SwarmId,
  TaskPayloadItem,
  AgentResponseItem,
  TabType,
  MeshStatusResponse,
  AutonomousPipelineRun
} from '../types';
import { PythonSdkViewer } from './PythonSdkViewer';

interface OrchestratorViewProps {
  onNavigateTab: (tab: TabType) => void;
  onSelectAiPrompt?: (prompt: string) => void;
}

const SWARM_SHORT_LABEL: Record<SwarmId, string> = {
  Swarm_A_Sovereign_Infra: 'SWARM A (Infra)',
  Swarm_C_Spatial_Design: 'SWARM C (Spatial)',
  Swarm_B_Financial_Engineering: 'SWARM B (Finance)',
  Swarm_D_Global_Brand: 'SWARM D (Residency)',
};

const FAULT_BY_SWARM: Record<SwarmId, { label: string; faultType: string }> = {
  Swarm_A_Sovereign_Infra: { label: 'Thermal Spike', faultType: 'DIELECTRIC_TEMP_SPIKE' },
  Swarm_C_Spatial_Design: { label: 'Valve Drift', faultType: 'CFD_HEAT_VALVE_DRIFT' },
  Swarm_B_Financial_Engineering: { label: 'Liquidity Lock', faultType: 'SYNDICATE_CLEARING_HOLD' },
  Swarm_D_Global_Brand: { label: 'Egress Probe', faultType: 'ENCLAVE_KEY_ROTATION_FAULT' },
};

export const OrchestratorView: React.FC<OrchestratorViewProps> = ({ onNavigateTab, onSelectAiPrompt }) => {
  const [pendingQueue, setPendingQueue] = useState<TaskPayloadItem[]>([]);
  const [history, setHistory] = useState<AgentResponseItem[]>([]);
  const [meshStatus, setMeshStatus] = useState<MeshStatusResponse | null>(null);
  const [latestPipeline, setLatestPipeline] = useState<AutonomousPipelineRun | null>(null);
  const [isLoadingQueue, setIsLoadingQueue] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRunningPipeline, setIsRunningPipeline] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Form State
  const [customTaskId, setCustomTaskId] = useState(`TASK-${Date.now().toString().slice(-4)}`);
  const [customSwarm, setCustomSwarm] = useState<SwarmId>('Swarm_A_Sovereign_Infra');
  const [customPriority, setCustomPriority] = useState<'CRITICAL' | 'HIGH' | 'STANDARD'>('HIGH');
  const [customAction, setCustomAction] = useState('COOLING_LOOP_OPTIMIZATION');
  const [customCostCAD, setCustomCostCAD] = useState<number>(1500);
  const [customParamsJson, setCustomParamsJson] = useState(
    JSON.stringify({ rack_id: 'RACK-44-A', target_pue: 1.04 }, null, 2)
  );

  const fetchMeshStatus = useCallback(async () => {
    try {
      const res = await fetch('/v1/mesh/status');
      if (res.ok) {
        const data: MeshStatusResponse = await res.json();
        setMeshStatus(data);
        if (data.pipelines && data.pipelines.length > 0) {
          setLatestPipeline((prev) => prev || data.pipelines[0]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch autonomous mesh status:', err);
    }
  }, []);

  const fetchQueue = useCallback(async () => {
    setIsLoadingQueue(true);
    try {
      const res = await fetch('/v1/approvals/queue');
      if (res.ok) {
        const data = await res.json();
        setPendingQueue(data);
      }
    } catch (err) {
      console.error('Failed to fetch approval queue:', err);
    } finally {
      setIsLoadingQueue(false);
    }
  }, []);

  const fetchHistory = useCallback(async () => {
    try {
      const res = await fetch('/v1/history');
      if (res.ok) {
        const data = await res.json();
        if (data.history) {
          setHistory(data.history);
        }
      }
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
  }, []);

  useEffect(() => {
    fetchMeshStatus();
    fetchQueue();
    fetchHistory();
    const interval = setInterval(() => {
      fetchMeshStatus();
      fetchQueue();
      fetchHistory();
    }, 2500);
    return () => clearInterval(interval);
  }, [fetchMeshStatus, fetchQueue, fetchHistory]);

  const showNotice = (msg: string, duration = 4500) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), duration);
  };

  const handleToggleMeshMode = async () => {
    if (!meshStatus) return;
    const nextMode = meshStatus.mode === 'CONTINUOUS_MAX_CAPACITY' ? 'PAUSED' : 'CONTINUOUS_MAX_CAPACITY';
    try {
      const res = await fetch('/v1/mesh/mode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: nextMode }),
      });
      if (res.ok) {
        const data = await res.json();
        setMeshStatus(data.mesh);
        showNotice(
          nextMode === 'CONTINUOUS_MAX_CAPACITY'
            ? 'Autonomous Mesh Continuous Max-Capacity Loop ENABLED.'
            : 'Autonomous Mesh Continuous Loop PAUSED (manual sync mode).'
        );
      }
    } catch (err: any) {
      showNotice(`Mesh mode toggle error: ${err.message}`);
    }
  };

  const handleForceRebalance = async () => {
    try {
      const res = await fetch('/v1/mesh/rebalance', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setMeshStatus(data.mesh);
        showNotice(`Full-ring synchronization cycle #${data.mesh.total_cycles} completed. System capacity: ${data.mesh.system_capacity_percent}%.`);
      }
    } catch (err: any) {
      showNotice(`Rebalance error: ${err.message}`);
    }
  };

  const handleInjectFault = async (targetSwarm: SwarmId) => {
    const fault = FAULT_BY_SWARM[targetSwarm];
    try {
      const res = await fetch('/v1/mesh/fault-inject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ target_swarm: targetSwarm, fault_type: fault.faultType }),
      });
      if (res.ok) {
        const data = await res.json();
        setMeshStatus(data.mesh);
        showNotice(
          `Injected [${fault.faultType}] on ${SWARM_SHORT_LABEL[targetSwarm]}. Predecessor engaged backpressure buffer & Successor launched autonomous self-heal!`,
          6000
        );
      }
    } catch (err: any) {
      showNotice(`Fault injection error: ${err.message}`);
    }
  };

  const handleRunAutonomousPipeline = async (
    missionName: string,
    workloadMw: number,
    estimatedCostCad: number
  ) => {
    setIsRunningPipeline(true);
    try {
      const res = await fetch('/v1/mesh/pipeline/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mission_name: missionName,
          workload_mw: workloadMw,
          estimated_cost_cad: estimatedCostCad,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setLatestPipeline(data.pipeline);
        setMeshStatus(data.mesh);
        fetchQueue();
        showNotice(
          data.pipeline.overall_status === 'ESCALATED_ESCROW_CONTINUITY'
            ? `Pipeline ${data.pipeline.pipeline_id} completed 4-agent handshake; Swarm B escalated $${estimatedCostCad.toLocaleString()} CAD to Human Escrow while cluster capacity held at ${data.pipeline.system_capacity_after}%.`
            : `Pipeline ${data.pipeline.pipeline_id} committed across all 4 agents (A → C → B → D) at ${data.pipeline.system_capacity_after}% capacity!`,
          5500
        );
      }
    } catch (err: any) {
      showNotice(`Pipeline error: ${err.message}`);
    } finally {
      setIsRunningPipeline(false);
    }
  };

  const dispatchTask = async (payload: TaskPayloadItem) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/v1/orchestrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data: AgentResponseItem = await res.json();

      setHistory((prev) => [data, ...prev.slice(0, 49)]);
      if (data.status === 'PENDING_VERIFICATION') {
        showNotice(
          `Task ${payload.task_id} ($${payload.estimated_cost_cad.toLocaleString()} CAD) escalated to Human Review queue; predecessor & successor holding SLA continuity.`
        );
      } else {
        showNotice(
          `Task ${payload.task_id} auto-executed by ${payload.target_swarm} in ${data.execution_time_ms}ms with signed successor handoff.`
        );
      }
      fetchQueue();
      fetchMeshStatus();
    } catch (err: any) {
      showNotice(`Error: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleApprove = async (taskId: string) => {
    try {
      const res = await fetch(`/v1/approvals/${taskId}/approve`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        setPendingQueue((prev) => prev.filter((item) => item.task_id !== taskId));
        setHistory((prev) => [data, ...prev]);
        showNotice(`Task ${taskId} approved and executed successfully!`);
        fetchMeshStatus();
      }
    } catch (err: any) {
      showNotice(`Approve error: ${err.message}`);
    }
  };

  const handleReject = async (taskId: string) => {
    try {
      const res = await fetch(`/v1/approvals/${taskId}/reject`, { method: 'POST' });
      if (res.ok) {
        setPendingQueue((prev) => prev.filter((item) => item.task_id !== taskId));
        showNotice(`Task ${taskId} rejected.`);
      }
    } catch (err: any) {
      showNotice(`Reject error: ${err.message}`);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="space-y-8 py-4">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-cyan-400">
              AETHER-ORCHESTRATOR-v300.0.1
            </span>
            <span className="text-slate-600">•</span>
            <span className="font-mono text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">
              AUTONOMOUS MUTUAL-RELIABILITY MESH ACTIVE
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Sovereign Autonomous Multi-Agent Mesh
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
            Closed-loop autonomous orchestration ring (<span className="text-cyan-300 font-mono">A ⇄ C ⇄ B ⇄ D</span>) where every agent cryptographically verifies the node before it, sustains the node after it, and auto-heals anomalies to operate at continuous full capacity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleToggleMeshMode}
            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
              meshStatus?.mode === 'PAUSED'
                ? 'border-amber-500/40 bg-amber-950/50 text-amber-300 hover:bg-amber-900/60'
                : 'border-emerald-500/40 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-900/60'
            }`}
          >
            {meshStatus?.mode === 'PAUSED' ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{meshStatus?.mode === 'PAUSED' ? 'Resume Auto-Mesh' : 'Auto-Mesh: ON'}</span>
          </button>

          <button
            onClick={handleForceRebalance}
            className="flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/60 px-3 py-1.5 font-mono text-xs text-cyan-300 hover:bg-cyan-900/60 transition-colors"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>Sync Full Ring</span>
          </button>

          <button
            onClick={() => {
              fetchQueue();
              fetchMeshStatus();
            }}
            className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 hover:bg-slate-800"
          >
            <RefreshCw className={`h-3 w-3 ${isLoadingQueue ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Action Notice Alert */}
      {actionNotice && (
        <div className="rounded-xl border border-cyan-500/40 bg-cyan-950/40 p-3.5 font-mono text-xs text-cyan-200 flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
            <span>{actionNotice}</span>
          </div>
          <button onClick={() => setActionNotice(null)} className="text-slate-400 hover:text-white">
            <XCircle className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* System-Wide Capacity & Mutual Reliability Telemetry KPI Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4">
          <div className="text-[11px] font-mono text-slate-400 uppercase">System Capacity</div>
          <div className="text-2xl font-black text-emerald-400 font-mono mt-1">
            {meshStatus ? `${meshStatus.system_capacity_percent.toFixed(1)}%` : '99.6%'}
          </div>
          <div className="text-[10px] font-mono text-emerald-300/80 mt-0.5">Full-Capacity Target Met</div>
        </div>

        <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-4">
          <div className="text-[11px] font-mono text-slate-400 uppercase">Mutual Reliability</div>
          <div className="text-2xl font-black text-cyan-400 font-mono mt-1">
            {meshStatus ? `${meshStatus.mutual_reliability_index.toFixed(1)}%` : '100.0%'}
          </div>
          <div className="text-[10px] font-mono text-cyan-300/80 mt-0.5">Before ↔ After Handshakes</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-[11px] font-mono text-slate-400 uppercase">Ring Sync Cycles</div>
          <div className="text-2xl font-black text-white font-mono mt-1">
            {meshStatus?.total_cycles ?? 4}
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-0.5">Continuous 3.5s Heartbeat</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
          <div className="text-[11px] font-mono text-slate-400 uppercase">Signed Handoffs</div>
          <div className="text-2xl font-black text-blue-400 font-mono mt-1">
            {meshStatus?.total_handoffs ?? 16}
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-0.5">SHA-256 Chain Attested</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 col-span-2 lg:col-span-1">
          <div className="text-[11px] font-mono text-slate-400 uppercase">Autonomous Heals</div>
          <div className="text-2xl font-black text-amber-400 font-mono mt-1">
            {meshStatus?.total_auto_heals ?? 0}
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-0.5">Self-Corrected Without Halting</div>
        </div>
      </div>

      {/* Closed-Loop Mutual-Reliability Topology Cards (A -> C -> B -> D -> A) */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Network className="h-4 w-4 text-cyan-400" />
            <h3 className="text-base font-bold text-white">
              Autonomous Predecessor ↔ Successor Dependency Ring
            </h3>
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            Click &ldquo;Test Fault Recovery&rdquo; on any swarm to watch its neighbors catch, buffer, and heal it automatically
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {(meshStatus?.agents || []).map((agent) => {
            const isDegraded = agent.status === 'DEGRADED';
            const isHealing = agent.status === 'HEALING';
            const borderClass = isDegraded
              ? 'border-red-500/60 bg-red-950/20'
              : isHealing
              ? 'border-amber-500/60 bg-amber-950/20'
              : 'border-slate-800 bg-slate-900/70';

            return (
              <div
                key={agent.id}
                className={`rounded-2xl border p-4 space-y-3 relative overflow-hidden transition-all ${borderClass}`}
              >
                {/* Top Node Status */}
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-cyan-300">{agent.shortCode}</span>
                  <span
                    className={`flex items-center gap-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      isDegraded
                        ? 'border-red-500/40 bg-red-500/15 text-red-300'
                        : isHealing
                        ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                        : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isDegraded
                          ? 'bg-red-400 animate-ping'
                          : isHealing
                          ? 'bg-amber-400 animate-pulse'
                          : 'bg-emerald-400 animate-ping'
                      }`}
                    />
                    {agent.status}
                  </span>
                </div>

                <div>
                  <div className="text-sm font-bold text-white">{agent.name}</div>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{agent.domainRole}</p>
                </div>

                {/* Before (Predecessor) & After (Successor) Contract Strip */}
                <div className="rounded-lg border border-slate-800/90 bg-slate-950/80 p-2.5 space-y-1.5 font-mono text-[10px]">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">BEFORE (Pred):</span>
                    <span className={agent.predecessorVerified ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>
                      {SWARM_SHORT_LABEL[agent.predecessorId]} {agent.predecessorVerified ? '✓' : '⟲'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">AFTER (Succ):</span>
                    <span className={agent.successorReady ? 'text-cyan-300 font-semibold' : 'text-amber-400 font-semibold'}>
                      {SWARM_SHORT_LABEL[agent.successorId]} {agent.successorReady ? '✓' : '⟲'}
                    </span>
                  </div>
                </div>

                {/* Live Domain Telemetry */}
                <div className="rounded-lg bg-slate-950/60 px-2.5 py-2 font-mono text-[10px] text-slate-300 border border-slate-800/60">
                  {agent.liveTelemetrySummary}
                </div>

                {/* Capacity Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-slate-400">Capacity: {agent.capacityPercent.toFixed(1)}%</span>
                    <span className="text-cyan-300">{agent.latencyMs}ms • Heals: {agent.autoHealsPerformed}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        isDegraded ? 'bg-red-500' : isHealing ? 'bg-amber-400' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${Math.min(100, agent.capacityPercent)}%` }}
                    />
                  </div>
                </div>

                {/* Fault Injection / Stress Test Button */}
                <div className="pt-1 flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] text-slate-500 truncate">
                    #{agent.lastHandoffHash.slice(0, 12)}
                  </span>
                  <button
                    onClick={() => handleInjectFault(agent.id)}
                    disabled={isDegraded}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-950 hover:border-amber-500/50 hover:text-amber-300 px-2 py-1 font-mono text-[10px] text-slate-300 transition-colors disabled:opacity-40"
                    title={`Inject ${FAULT_BY_SWARM[agent.id].faultType} to test predecessor/successor auto-recovery`}
                  >
                    <Wrench className="h-3 w-3" />
                    <span>Test {FAULT_BY_SWARM[agent.id].label}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Recharts Telemetry + 4-Agent Chained Pipeline Launcher */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Real-Time Capacity & Reliability Chart (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white">Live Capacity &amp; Reliability Curve</h3>
            </div>
            <span className="font-mono text-[10px] text-emerald-400">Real-Time Auto-Heal Proof</span>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={meshStatus?.telemetry_history || []}>
                <defs>
                  <linearGradient id="capGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="relGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="label" stroke="#64748b" tick={{ fontSize: 10 }} />
                <YAxis domain={[40, 100]} stroke="#64748b" tick={{ fontSize: 10 }} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderColor: '#1e293b',
                    borderRadius: '0.75rem',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="systemCapacityPercent"
                  name="Capacity %"
                  stroke="#10b981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#capGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="mutualReliabilityPercent"
                  name="Reliability %"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#relGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Directed Link Table */}
          <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
            <div className="font-mono text-[10px] text-slate-400 uppercase">Active Bidirectional Links</div>
            <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
              {(meshStatus?.links || []).map((link) => (
                <div
                  key={link.id}
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/80 px-2.5 py-1.5"
                >
                  <span className="text-slate-300">
                    {link.from.split('_')[1]} → {link.to.split('_')[1]}
                  </span>
                  <span
                    className={
                      link.status === 'SYNCHRONIZED'
                        ? 'text-emerald-400 font-bold'
                        : link.status === 'BACKPRESSURE_BUFFER'
                        ? 'text-amber-400 font-bold'
                        : 'text-cyan-400 font-bold'
                    }
                  >
                    {link.status === 'SYNCHRONIZED' ? `${link.latencyMs}ms` : link.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: End-to-End 4-Agent Autonomous Pipeline Launcher (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-cyan-400" />
              <h3 className="text-sm font-bold text-white">
                End-to-End Autonomous Agent Chain (A → C → B → D)
              </h3>
            </div>
            <span className="font-mono text-[10px] text-cyan-300">
              Each Agent Verifies Predecessor &amp; Hands Off to Successor
            </span>
          </div>

          {/* 3 One-Click Multi-Agent Chain Presets */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
            <button
              onClick={() => handleRunAutonomousPipeline('Phase 1 Hydro + Pod Scaling Sweep', 50, 4200)}
              disabled={isRunningPipeline}
              className="rounded-xl border border-emerald-500/30 bg-slate-950 p-3 text-left hover:border-emerald-400 hover:bg-slate-900 transition-all"
            >
              <div className="flex items-center justify-between text-emerald-400 font-bold">
                <span>50 MW Sweep</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
              <div className="text-[10px] text-slate-300 mt-1">Auto-commits A→C→B→D ($4.2k CAD)</div>
            </button>

            <button
              onClick={() => handleRunAutonomousPipeline('AlphaFold Sovereign Bio-Burst', 120, 7800)}
              disabled={isRunningPipeline}
              className="rounded-xl border border-cyan-500/30 bg-slate-950 p-3 text-left hover:border-cyan-400 hover:bg-slate-900 transition-all"
            >
              <div className="flex items-center justify-between text-cyan-400 font-bold">
                <span>120 MW Bio-Burst</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
              <div className="text-[10px] text-slate-300 mt-1">Full 4-stage Protected-B chain ($7.8k CAD)</div>
            </button>

            <button
              onClick={() => handleRunAutonomousPipeline('250 MW Tranche CapEx Chain', 250, 125000)}
              disabled={isRunningPipeline}
              className="rounded-xl border border-amber-500/30 bg-slate-950 p-3 text-left hover:border-amber-400 hover:bg-slate-900 transition-all"
            >
              <div className="flex items-center justify-between text-amber-400 font-bold">
                <span>250 MW CapEx</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
              <div className="text-[10px] text-slate-300 mt-1">Holds Swarm B in Escrow; keeps A/C/D live</div>
            </button>
          </div>

          {/* Latest Multi-Agent Chain Trace */}
          {latestPipeline ? (
            <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span className="font-bold text-white">{latestPipeline.pipeline_id}</span>
                  <span className="text-slate-400">• {latestPipeline.mission_name}</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                    latestPipeline.overall_status === 'FULL_CAPACITY_COMMITTED'
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {latestPipeline.overall_status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {latestPipeline.stages.map((st) => (
                  <div
                    key={st.step}
                    className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5 font-mono text-[10px] space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-cyan-300">
                        Step {st.step}: {SWARM_SHORT_LABEL[st.swarm]}
                      </span>
                      <span
                        className={
                          st.status === 'PENDING_VERIFICATION'
                            ? 'text-amber-300 font-bold'
                            : 'text-emerald-400 font-bold'
                        }
                      >
                        {st.status} ({st.elapsedMs}ms)
                      </span>
                    </div>
                    <div className="text-slate-400 truncate">In: {st.inputFromPredecessor}</div>
                    <div className="text-slate-200">Out: {st.outputToSuccessor}</div>
                    <div className="text-slate-500 truncate">Sig: {st.verificationHash}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-800 bg-slate-950/60 p-6 text-center font-mono text-xs text-slate-400">
              Launch any 4-Agent Chain above to watch Swarm A → Swarm C → Swarm B → Swarm D verify and hand off live cryptographic state.
            </div>
          )}
        </div>
      </div>

      {/* Live Inter-Agent Communication Bus */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-cyan-400" />
            <h3 className="text-sm font-bold text-white">Live Inter-Agent Communication &amp; Self-Healing Bus</h3>
          </div>
          <span className="font-mono text-[10px] text-slate-400">
            Peer-to-Peer Attestations • Backpressure Holds • Recovery Pulses
          </span>
        </div>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1 font-mono text-[11px]">
          {(meshStatus?.messages || []).map((msg) => {
            const badgeStyle =
              msg.messageType === 'BACKPRESSURE_HOLD'
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                : msg.messageType === 'SELF_HEAL_PULSE'
                ? 'bg-red-500/15 text-red-300 border-red-500/40'
                : msg.messageType === 'CAPACITY_RESTORED'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30';

            return (
              <div
                key={msg.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-slate-800/90 bg-slate-950/80 px-3 py-2"
              >
                <div className="flex items-start sm:items-center gap-2.5 flex-wrap">
                  <span className={`px-2 py-0.5 rounded border text-[9px] font-bold shrink-0 ${badgeStyle}`}>
                    {msg.messageType}
                  </span>
                  <span className="text-cyan-400 font-bold shrink-0">
                    {SWARM_SHORT_LABEL[msg.fromSwarm].split(' ')[1]} → {SWARM_SHORT_LABEL[msg.toSwarm].split(' ')[1]}
                  </span>
                  <span className="text-slate-300">{msg.summary}</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-slate-500 shrink-0">
                  <span>{msg.latencyMs}ms</span>
                  <span className="hidden md:inline">{msg.verificationHash.slice(0, 14)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Human Approval Queue Section */}
      <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-950/20 via-slate-900/80 to-slate-950 p-5 sm:p-6 space-y-4 shadow-lg shadow-amber-500/5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-amber-400" />
            <div>
              <h3 className="text-base font-bold text-white">
                Human-in-the-Loop Sovereign Review Queue
              </h3>
              <p className="text-xs text-slate-400">
                Security boundary: Tasks &ge;$10,000.00 CAD wait for human dual-key authorization while neighbor swarms maintain continuous SLA capacity.
              </p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-full">
            {pendingQueue.length} PENDING VERIFICATION
          </span>
        </div>

        {pendingQueue.length === 0 ? (
          <div className="text-center py-6 text-slate-400 text-xs font-mono">
            All autonomous swarm actions verified. No tasks pending human authorization.
          </div>
        ) : (
          <div className="space-y-3">
            {pendingQueue.map((item) => (
              <div
                key={item.task_id}
                className="rounded-xl border border-amber-500/40 bg-slate-950/90 p-4 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-white bg-slate-800 px-2 py-0.5 rounded">
                      {item.task_id}
                    </span>
                    <span className="font-mono text-xs text-amber-400 font-semibold">
                      {item.target_swarm}
                    </span>
                    <span className="rounded bg-red-950/80 border border-red-500/40 px-1.5 py-0.5 font-mono text-[10px] text-red-300 font-bold">
                      {item.priority}
                    </span>
                  </div>
                  <div className="font-mono text-sm font-extrabold text-amber-300">
                    ${item.estimated_cost_cad.toLocaleString()} CAD
                  </div>
                </div>

                <div className="text-xs text-slate-300 font-mono">
                  <span className="text-slate-500">Action:</span> {item.action_type}
                </div>

                <div className="rounded-lg bg-slate-900/90 p-2.5 font-mono text-[11px] text-slate-300 overflow-x-auto">
                  <span className="text-slate-500 block mb-1">Parameters:</span>
                  <pre className="text-cyan-300">{JSON.stringify(item.parameters, null, 2)}</pre>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    onClick={() => handleReject(item.task_id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-950/30 px-3 py-1.5 font-mono text-xs text-red-300 hover:bg-red-900/40 transition-colors"
                  >
                    <XCircle className="h-3.5 w-3.5" /> Reject Task
                  </button>
                  <button
                    onClick={() => handleApprove(item.task_id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500 px-4 py-1.5 font-mono text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors shadow-sm"
                  >
                    <Check className="h-3.5 w-3.5" /> Authorize &amp; Execute
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Task Dispatcher & Execution Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Dispatch Form & Presets (7 cols) */}
        <div className="lg:col-span-7 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Send className="h-4 w-4 text-cyan-400" />
              <h3 className="text-base font-bold text-white">Single-Node Task Dispatcher</h3>
            </div>
            <span className="font-mono text-xs text-slate-400">POST /v1/orchestrate (Mesh-Attested)</span>
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-mono text-slate-400">One-Click Dispatch Presets:</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                onClick={() =>
                  dispatchTask({
                    task_id: `EDGE-TASK-${Math.floor(100 + Math.random() * 900)}`,
                    target_swarm: 'Swarm_A_Sovereign_Infra',
                    priority: 'HIGH',
                    action_type: 'COOLING_LOOP_OPTIMIZATION',
                    estimated_cost_cad: 1500.0,
                    parameters: { rack_id: 'RACK-44-A', target_pue: 1.04 },
                    timestamp: new Date().toISOString(),
                  })
                }
                disabled={isSubmitting}
                className="p-3 rounded-xl border border-slate-800 bg-slate-950 text-left hover:border-cyan-500/50 hover:bg-slate-900 transition-all text-xs font-mono"
              >
                <div className="flex justify-between text-cyan-400 font-bold mb-1">
                  <span>EDGE-001</span>
                  <span className="text-emerald-400">$1,500</span>
                </div>
                <div className="text-slate-300 text-[10px] truncate">COOLING_LOOP_OPT</div>
                <div className="text-[9px] text-slate-500">Auto-executes + handoff</div>
              </button>

              <button
                onClick={() =>
                  dispatchTask({
                    task_id: `EDGE-TASK-${Math.floor(100 + Math.random() * 900)}`,
                    target_swarm: 'Swarm_B_Financial_Engineering',
                    priority: 'CRITICAL',
                    action_type: 'HARDWARE_CAPEX_EXPANSION',
                    estimated_cost_cad: 250000.0,
                    parameters: { nodes_requested: 64, accelerator: 'Blackwell B200' },
                    timestamp: new Date().toISOString(),
                  })
                }
                disabled={isSubmitting}
                className="p-3 rounded-xl border border-amber-500/30 bg-slate-950 text-left hover:border-amber-500 hover:bg-slate-900 transition-all text-xs font-mono"
              >
                <div className="flex justify-between text-amber-400 font-bold mb-1">
                  <span>EDGE-002</span>
                  <span className="text-amber-300 font-bold">$250k</span>
                </div>
                <div className="text-slate-300 text-[10px] truncate">CAPEX_EXPANSION</div>
                <div className="text-[9px] text-amber-500">Escalates to Review Queue</div>
              </button>

              <button
                onClick={() =>
                  dispatchTask({
                    task_id: '520fd334-17aa-4c7f-b87d-08a2aae6e7a4',
                    target_swarm: 'Swarm_A_Sovereign_Infra',
                    priority: 'CRITICAL',
                    action_type: 'SOVEREIGN_ENCLAVE_SYNCHRONIZATION',
                    estimated_cost_cad: 7500.0,
                    parameters: {
                      enclave_uuid: '520fd334-17aa-4c7f-b87d-08a2aae6e7a4',
                      hydro_substation: 'Beauharnois 120kV Dedicated',
                      pue_target: 1.038,
                      optical_diode: 'ZERO_EGRESS_VERIFIED',
                    },
                    timestamp: new Date().toISOString(),
                  })
                }
                disabled={isSubmitting}
                className="p-3 rounded-xl border border-cyan-500/40 bg-slate-950 text-left hover:border-cyan-400 hover:bg-slate-900 transition-all text-xs font-mono"
              >
                <div className="flex justify-between text-cyan-300 font-bold mb-1">
                  <span>UUID-520FD</span>
                  <span className="text-emerald-400">$7,500</span>
                </div>
                <div className="text-slate-300 text-[10px] truncate">ENCLAVE_SYNC</div>
                <div className="text-[9px] text-cyan-400">UUID Enclave Binding</div>
              </button>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              let parsedParams = {};
              try {
                parsedParams = JSON.parse(customParamsJson);
              } catch {
                showNotice('Form validation error: Invalid JSON parameters syntax.', 3500);
                return;
              }
              dispatchTask({
                task_id: customTaskId,
                target_swarm: customSwarm,
                priority: customPriority,
                action_type: customAction,
                estimated_cost_cad: customCostCAD,
                parameters: parsedParams,
                timestamp: new Date().toISOString(),
              });
              setCustomTaskId(`TASK-${Date.now().toString().slice(-4)}`);
            }}
            className="space-y-4 pt-2 border-t border-slate-800"
          >
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Task Identifier</label>
                <input
                  type="text"
                  value={customTaskId}
                  onChange={(e) => setCustomTaskId(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Target Swarm</label>
                <select
                  value={customSwarm}
                  onChange={(e) => setCustomSwarm(e.target.value as SwarmId)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-white"
                >
                  <option value="Swarm_A_Sovereign_Infra">Swarm A: Sovereign Infra</option>
                  <option value="Swarm_C_Spatial_Design">Swarm C: Spatial Design</option>
                  <option value="Swarm_B_Financial_Engineering">Swarm B: Financial Eng</option>
                  <option value="Swarm_D_Global_Brand">Swarm D: Global Brand</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Priority</label>
                <select
                  value={customPriority}
                  onChange={(e) => setCustomPriority(e.target.value as any)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-white"
                >
                  <option value="STANDARD">STANDARD</option>
                  <option value="HIGH">HIGH</option>
                  <option value="CRITICAL">CRITICAL</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Action Type</label>
                <input
                  type="text"
                  value={customAction}
                  onChange={(e) => setCustomAction(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Cost (CAD)</label>
                <input
                  type="number"
                  step="100"
                  value={customCostCAD}
                  onChange={(e) => setCustomCostCAD(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Parameters (JSON)</label>
              <textarea
                rows={2}
                value={customParamsJson}
                onChange={(e) => setCustomParamsJson(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 font-mono text-xs text-cyan-300"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-cyan-500 py-2.5 font-mono text-xs font-bold text-slate-950 hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{isSubmitting ? 'Dispatching to Swarm...' : 'Dispatch Task via /v1/orchestrate'}</span>
            </button>
          </form>
        </div>

        {/* Right: Live Execution Log & Verification Hashes (5 cols) */}
        <div className="lg:col-span-5 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-emerald-400" />
              <h3 className="text-base font-bold text-white">Task Execution Stream</h3>
            </div>
            <span className="font-mono text-xs text-slate-400">Mesh Attested</span>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            {history.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-xs font-mono">
                No single tasks dispatched in this session yet. Use the presets on the left or run a 4-Agent Pipeline above.
              </div>
            ) : (
              history.map((res, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-2 font-mono text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white font-bold">{res.task_id}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        res.status === 'AUTO_EXECUTED'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : res.status === 'APPROVED'
                          ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {res.status}
                    </span>
                  </div>

                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>{res.target_swarm}</span>
                    <span className="text-cyan-300">{res.execution_time_ms} ms</span>
                  </div>

                  {res.mesh_attestation && (
                    <div className="text-[10px] text-emerald-300 bg-emerald-950/30 border border-emerald-500/20 rounded px-2 py-1">
                      Pred Verified: {res.mesh_attestation.predecessor_swarm.split('_')[1]} → Succ Notified: {res.mesh_attestation.successor_swarm.split('_')[1]}
                    </div>
                  )}

                  <div className="text-[10px] text-slate-400 truncate">
                    Hash: <span className="text-slate-300">{res.verification_hash}</span>
                  </div>

                  <div className="rounded bg-slate-900 p-2 text-[10px] text-slate-300 overflow-x-auto max-h-24">
                    <pre>{JSON.stringify(res.output, null, 2)}</pre>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* AETHER Sovereign Cloud Core Python SDK & Sandbox */}
      <PythonSdkViewer onNavigateToAdvisor={onSelectAiPrompt} />

      {/* Docker Compose & Architecture Reference Drawer */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-cyan-400" />
            <h3 className="text-base font-bold text-white">Docker Compose &amp; FastAPI Specifications</h3>
          </div>
          <span className="font-mono text-xs text-slate-400">Standalone Microservice</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
            <div className="flex justify-between items-center text-slate-300">
              <span className="font-bold text-cyan-400">docker-compose.yml</span>
              <button
                onClick={() =>
                  handleCopy(
                    `version: '3.8'
services:
  aether-orchestrator:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: aether_orchestrator_node
    restart: always
    ports:
      - "8000:8000"
    environment:
      - ENVIRONMENT=production
      - REDIS_HOST=aether-redis
      - REDIS_PORT=6379
      - LOG_LEVEL=INFO
    depends_on:
      aether-redis:
        condition: service_healthy
    networks:
      - aether-mesh

  aether-redis:
    image: redis:7.2-alpine
    container_name: aether_redis_node
    restart: always
    ports:
      - "6379:6379"
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 5
    networks:
      - aether-mesh

networks:
  aether-mesh:
    driver: bridge

volumes:
  redis_data:
    driver: local`,
                    'compose'
                  )
                }
                className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
              >
                {copiedCode === 'compose' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copiedCode === 'compose' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="text-[10px] text-slate-400">
              Spins up the `aether_orchestrator_node` and `aether_redis_node` on bridge network `aether-mesh`.
            </p>
            <div className="bg-slate-900/80 rounded p-2 text-[10px] text-slate-300 overflow-x-auto">
              <code>docker compose up -d --build</code>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
            <div className="flex justify-between items-center text-slate-300">
              <span className="font-bold text-emerald-400">Full Autonomous Mesh CLI</span>
              <button
                onClick={() =>
                  handleCopy(
                    `curl -X POST "http://localhost:3000/v1/mesh/pipeline/run" \\
  -H "Content-Type: application/json" \\
  -d '{
    "mission_name": "Full Capacity Sovereign Scaling",
    "workload_mw": 50,
    "estimated_cost_cad": 4200
  }'`,
                    'curl'
                  )
                }
                className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1"
              >
                {copiedCode === 'curl' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copiedCode === 'curl' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <p className="text-[10px] text-slate-400">
              Executes a verified 4-stage predecessor-to-successor pipeline across the live autonomous mesh.
            </p>
            <div className="bg-slate-900/80 rounded p-2 text-[10px] text-slate-300 overflow-x-auto">
              <code>curl -X POST "http://localhost:3000/v1/mesh/pipeline/run" ...</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
