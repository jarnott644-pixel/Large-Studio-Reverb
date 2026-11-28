import React, { useState } from 'react';
import {
  Terminal,
  Code2,
  Play,
  Copy,
  Check,
  Download,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowUpRight,
  ShieldAlert,
  Server,
  Cpu,
  Droplets,
  Layers,
  FileCode,
  ShieldCheck,
  FolderLock
} from 'lucide-react';

export const RAW_PYTHON_SDK_CODE = `"""
AETHER Sovereign Cloud Core Python SDK (v1.0.0-alpha)
Usage:
    from aether import AetherClient
    client = AetherClient(api_key="aether_sk_live_...", endpoint="http://localhost:3000")
    job = client.submit_compute_job(
        task_id="JOB-001",
        swarm="Swarm_A_Sovereign_Infra",
        action_type="RUN_INFERENCE",
        cost_cad=450.0
    )
    queue = client.get_approval_queue()
"""

import sys
import json
from typing import Dict, Any, Optional, List

try:
    import requests
    _HAS_REQUESTS = True
except ImportError:
    import urllib.request
    import urllib.error
    _HAS_REQUESTS = False


class AetherClient:
    def __init__(self, api_key: str = "aether_sk_live_mock", endpoint: str = "http://localhost:3000"):
        self.api_key = api_key
        self.endpoint = endpoint.rstrip("/")
        self.headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
            "X-AETHER-SDK-VERSION": "1.0.0-alpha"
        }

    def _request(self, method: str, path: str, payload: Optional[Dict[str, Any]] = None, timeout: int = 10) -> Dict[str, Any]:
        url = f"{self.endpoint}{path}"
        if _HAS_REQUESTS:
            if method.upper() == "GET":
                resp = requests.get(url, headers=self.headers, timeout=timeout)
            else:
                resp = requests.post(url, headers=self.headers, json=payload or {}, timeout=timeout)
            if resp.status_code not in (200, 201, 202):
                raise RuntimeError(f"AETHER API Error [{resp.status_code}]: {resp.text}")
            return resp.json()
        else:
            req_data = json.dumps(payload).encode("utf-8") if payload is not None else None
            req = urllib.request.Request(url, data=req_data, headers=self.headers, method=method.upper())
            try:
                with urllib.request.urlopen(req, timeout=timeout) as response:
                    res_body = response.read().decode("utf-8")
                    return json.loads(res_body)
            except urllib.error.HTTPError as e:
                err_text = e.read().decode("utf-8")
                raise RuntimeError(f"AETHER API Error [{e.code}]: {err_text}")

    def submit_compute_job(
        self,
        task_id: str,
        swarm: str,
        action_type: str,
        cost_cad: float = 0.0,
        parameters: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        """Dispatches an autonomous compute job to the AETHER Multi-Agent Orchestrator."""
        payload = {
            "task_id": task_id,
            "target_swarm": swarm,
            "priority": "HIGH",
            "action_type": action_type,
            "estimated_cost_cad": cost_cad,
            "parameters": parameters or {}
        }
        return self._request("POST", "/v1/orchestrate", payload)

    def get_approval_queue(self) -> Any:
        """Retrieves high-value jobs currently held in the human verification queue (> $10k CAD)."""
        return self._request("GET", "/v1/approvals/queue")

    def approve_task(self, task_id: str, approver: str = "Chief Investment Officer") -> Dict[str, Any]:
        """Approves a queued high-value action in the dual-key verification queue."""
        return self._request("POST", f"/v1/approvals/{task_id}/approve", {"approver": approver})

    def get_purchase_orders(self) -> Dict[str, Any]:
        """Retrieves executed hardware and fluid purchase orders (PO-001, PO-002)."""
        return self._request("GET", "/api/procurement/purchase-orders")

    def get_syndicate_allocation(self) -> Dict[str, Any]:
        """Retrieves the Tranche 1 Syndicate Allocation Model ($150M Base / $250M Accordion)."""
        return self._request("GET", "/api/syndicate/tranche-1-allocation-model")

    def get_binders(self) -> Dict[str, Any]:
        """Retrieves the official 5 AETHER Corporate & Regulatory Binders manifest."""
        return self._request("GET", "/api/binders")

    def get_cppib_allocation_notice(self) -> Dict[str, Any]:
        """Retrieves the formal $73,530,000 CAD CPPIB Lead Investment Commitment Notice."""
        return self._request("GET", "/api/commitments/cppib")

    def get_compliance_matrix(self) -> Dict[str, Any]:
        """Retrieves dynamic regulatory frameworks and compliance audit status (SOC2, ISO, FedRAMP, PIPEDA)."""
        return self._request("GET", "/api/compliance/frameworks")

    def get_mesh_status(self) -> Dict[str, Any]:
        """Retrieves live state of the closed-loop autonomous agent mesh, capacity %, and neighbor handshakes."""
        return self._request("GET", "/v1/mesh/status")

    def run_autonomous_chain(
        self,
        mission_name: str = "Sovereign Full-Capacity Scaling Sweep",
        workload_mw: float = 50.0,
        estimated_cost_cad: float = 4200.0
    ) -> Dict[str, Any]:
        """Executes a 4-stage predecessor-to-successor verified pipeline across Swarms A -> C -> B -> D."""
        return self._request(
            "POST",
            "/v1/mesh/pipeline/run",
            {
                "mission_name": mission_name,
                "workload_mw": workload_mw,
                "estimated_cost_cad": estimated_cost_cad,
            },
        )

    def inject_mesh_fault(self, target_swarm: str, fault_type: str = "THERMAL_HEADROOM_ANOMALY") -> Dict[str, Any]:
        """Injects a controlled fault to test predecessor backpressure and successor self-healing."""
        return self._request(
            "POST",
            "/v1/mesh/fault-inject",
            {"target_swarm": target_swarm, "fault_type": fault_type},
        )


if __name__ == "__main__":
    print("AETHER SDK Initialized. Ready for client integration.")
`;

interface PythonSdkViewerProps {
  className?: string;
  onNavigateToAdvisor?: (prompt?: string) => void;
}

export const PythonSdkViewer: React.FC<PythonSdkViewerProps> = ({
  className = '',
  onNavigateToAdvisor,
}) => {
  const [activeTab, setActiveTab] = useState<'interactive' | 'source'>('interactive');
  const [copiedSdk, setCopiedSdk] = useState<boolean>(false);
  const [selectedPreset, setSelectedPreset] = useState<
    'po_silicon' | 'po_coolant' | 'inference_job' | 'approval_queue' | 'procurement' | 'syndicate' | 'cppib_notice' | 'binders' | 'compliance_matrix' | 'mesh_status' | 'autonomous_chain'
  >('po_silicon');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [terminalOutput, setTerminalOutput] = useState<string | null>(null);
  const [lastStatusCode, setLastStatusCode] = useState<number | null>(null);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(RAW_PYTHON_SDK_CODE);
    setCopiedSdk(true);
    setTimeout(() => setCopiedSdk(false), 2000);
  };

  const handleDownloadSdk = () => {
    const element = document.createElement('a');
    const file = new Blob([RAW_PYTHON_SDK_CODE], { type: 'text/x-python' });
    element.href = URL.createObjectURL(file);
    element.download = 'aether.py';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const executeSdkCall = async () => {
    setIsRunning(true);
    setTerminalOutput('>>> Initializing AetherClient(api_key="aether_sk_live_...", endpoint=window.location.origin)\n>>> Connecting to AETHER Orchestrator...');

    try {
      if (selectedPreset === 'po_silicon') {
        const payload = {
          task_id: `PO-SILICON-DEP-${Math.floor(100 + Math.random() * 900)}`,
          target_swarm: 'Swarm_B_Financial_Engineering',
          priority: 'CRITICAL',
          action_type: 'PO_SILICON_DEPOSIT_ESCROW',
          estimated_cost_cad: 112000000.0,
          parameters: {
            purchase_order_id: 'PO-2026-AETHER-001',
            vendor: 'NVIDIA Corporation / OEM Integrator',
            quantity_units: 25000,
            unit_cost_cad: 22400.0,
            total_cad: 560000000.0,
            deposit_due_cad: 112000000.0,
            delivery_schedule: 'Tranche 1 (6,250 units Q4 2026; 18,750 units Q1 2027)',
            payment_terms: '20% Deposit upon PO execution, balance upon factory acceptance test.'
          }
        };

        const res = await fetch('/v1/orchestrate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer aether_sk_live_interactive',
            'X-AETHER-SDK-VERSION': '1.0.0-alpha'
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.submit_compute_job(\n` +
          `...     task_id="${payload.task_id}",\n` +
          `...     swarm="${payload.target_swarm}",\n` +
          `...     action_type="${payload.action_type}",\n` +
          `...     cost_cad=112000000.0,\n` +
          `...     parameters={"po": "PO-2026-AETHER-001", "units": 25000}\n` +
          `... )\n` +
          `[HTTP ${res.status}] Response Received:\n` +
          JSON.stringify(data, null, 2)
        );
      } else if (selectedPreset === 'po_coolant') {
        const payload = {
          task_id: `PO-COOLANT-${Math.floor(100 + Math.random() * 900)}`,
          target_swarm: 'Swarm_A_Sovereign_Infra',
          priority: 'HIGH',
          action_type: 'COOLANT_PROCUREMENT_LOGISTICS',
          estimated_cost_cad: 8325000.0,
          parameters: {
            purchase_order_id: 'PO-2026-AETHER-002',
            vendor: 'Engineered Dielectric Fluids Inc.',
            volume_liters: 450000,
            unit_cost_per_liter_cad: 18.5,
            total_cad: 8325000.0,
            delivery_schedule: 'Staggered delivery starting Oct 15, 2026'
          }
        };

        const res = await fetch('/v1/orchestrate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer aether_sk_live_interactive',
            'X-AETHER-SDK-VERSION': '1.0.0-alpha'
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.submit_compute_job(\n` +
          `...     task_id="${payload.task_id}",\n` +
          `...     swarm="${payload.target_swarm}",\n` +
          `...     action_type="${payload.action_type}",\n` +
          `...     cost_cad=8325000.0\n` +
          `... )\n` +
          `[HTTP ${res.status}] Response Received:\n` +
          JSON.stringify(data, null, 2)
        );
      } else if (selectedPreset === 'inference_job') {
        const payload = {
          task_id: `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
          target_swarm: 'Swarm_A_Sovereign_Infra',
          priority: 'HIGH',
          action_type: 'RUN_INFERENCE',
          estimated_cost_cad: 450.0,
          parameters: {
            model: 'aether-sovereign-70b',
            batch_tokens: 128000,
            jurisdiction: 'Canada-Protected-B'
          }
        };

        const res = await fetch('/v1/orchestrate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer aether_sk_live_interactive',
            'X-AETHER-SDK-VERSION': '1.0.0-alpha'
          },
          body: JSON.stringify(payload)
        });

        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.submit_compute_job(\n` +
          `...     task_id="${payload.task_id}",\n` +
          `...     swarm="Swarm_A_Sovereign_Infra",\n` +
          `...     action_type="RUN_INFERENCE",\n` +
          `...     cost_cad=450.0\n` +
          `... )\n` +
          `[HTTP ${res.status}] Autonomous Execution Result:\n` +
          JSON.stringify(data, null, 2)
        );
      } else if (selectedPreset === 'approval_queue') {
        const res = await fetch('/v1/approvals/queue');
        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.get_approval_queue()\n` +
          `[HTTP ${res.status}] Human Verification Queue (> $10k CAD threshold):\n` +
          JSON.stringify(data, null, 2)
        );
      } else if (selectedPreset === 'procurement') {
        const res = await fetch('/api/procurement/purchase-orders');
        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.get_purchase_orders()\n` +
          `[HTTP ${res.status}] Committed Hardware & Fluid Purchase Orders:\n` +
          JSON.stringify(data, null, 2)
        );
      } else if (selectedPreset === 'syndicate') {
        const res = await fetch('/api/syndicate/tranche-1-allocation-model');
        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.get_syndicate_allocation()\n` +
          `[HTTP ${res.status}] Tranche 1 Syndicate Allocation Model:\n` +
          (data.ascii_table || JSON.stringify(data, null, 2))
        );
      } else if (selectedPreset === 'cppib_notice') {
        const res = await fetch('/api/commitments/cppib');
        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.get_cppib_allocation_notice()\n` +
          `[HTTP ${res.status}] CPPIB Lead Investment Commitment Notice ($73,530,000.00 CAD):\n` +
          JSON.stringify(data, null, 2)
        );
      } else if (selectedPreset === 'binders') {
        const res = await fetch('/api/binders');
        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.get_binders()\n` +
          `[HTTP ${res.status}] AETHER Corporate & Regulatory Binders Manifest (5 Binders):\n` +
          JSON.stringify(data, null, 2)
        );
      } else if (selectedPreset === 'compliance_matrix') {
        const res = await fetch('/api/compliance/frameworks');
        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.get_compliance_matrix()\n` +
          `[HTTP ${res.status}] AETHER Regulatory Frameworks & Compliance Audit Matrix (SOC2, ISO, FedRAMP, PIPEDA):\n` +
          JSON.stringify(data, null, 2)
        );
      } else if (selectedPreset === 'mesh_status') {
        const res = await fetch('/v1/mesh/status');
        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.get_mesh_status()\n` +
          `[HTTP ${res.status}] Closed-Loop Autonomous Mesh Status (Capacity ${data.system_capacity_percent}% | Reliability ${data.mutual_reliability_index}%):\n` +
          JSON.stringify(data, null, 2)
        );
      } else if (selectedPreset === 'autonomous_chain') {
        const res = await fetch('/v1/mesh/pipeline/run', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer aether_sk_live_interactive',
            'X-AETHER-SDK-VERSION': '1.0.0-alpha'
          },
          body: JSON.stringify({
            mission_name: 'Sovereign Full-Capacity Scaling Sweep',
            workload_mw: 50.0,
            estimated_cost_cad: 4200.0
          })
        });
        const data = await res.json();
        setLastStatusCode(res.status);
        setTerminalOutput(
          `>>> client.run_autonomous_chain("Sovereign Full-Capacity Scaling Sweep", workload_mw=50.0, estimated_cost_cad=4200.0)\n` +
          `[HTTP ${res.status}] 4-Stage Mutual-Reliability Pipeline Executed:\n` +
          JSON.stringify(data.pipeline, null, 2)
        );
      }
    } catch (err: any) {
      setLastStatusCode(500);
      setTerminalOutput(`>>> RuntimeError: Failed to execute SDK call: ${err.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className={`space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6 backdrop-blur-md ${className}`}>
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <FileCode className="h-4 w-4" />
            <span>AETHER SOVEREIGN CLOUD CORE PYTHON SDK</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px]">
              v1.0.0-alpha
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1 flex items-center gap-2">
            <span>Enterprise Python Client & Sandbox</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
            Native Python client library for automated cluster dispatch, dual-key high-value task escrow (&gt; $10k CAD), purchase order synchronization, and institutional syndicate querying.
          </p>
        </div>

        {/* Global Controls */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <button
            id="btn-copy-python-sdk"
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-1.5 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
          >
            {copiedSdk ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedSdk ? 'Copied Python SDK' : 'Copy aether.py'}</span>
          </button>

          <button
            id="btn-download-python-sdk"
            onClick={handleDownloadSdk}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/60 px-3 py-1.5 text-cyan-300 hover:bg-cyan-900/60 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download aether.py</span>
          </button>
        </div>
      </div>

      {/* Mode Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 font-mono text-xs">
        <button
          onClick={() => setActiveTab('interactive')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-colors ${
            activeTab === 'interactive'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Play className="h-3.5 w-3.5" />
          <span>Interactive SDK Sandbox</span>
        </button>
        <button
          onClick={() => setActiveTab('source')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg transition-colors ${
            activeTab === 'source'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Code2 className="h-3.5 w-3.5" />
          <span>SDK Source Code (aether.py)</span>
        </button>
      </div>

      {activeTab === 'interactive' ? (
        <div className="space-y-4">
          {/* Preset Selector */}
          <div className="space-y-2">
            <span className="font-mono text-xs font-bold text-slate-300 uppercase tracking-wider">
              Select Python SDK Method & Payload Preset:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 font-mono text-xs">
              {/* Preset 1: PO-001 Silicon Deposit */}
              <button
                type="button"
                onClick={() => setSelectedPreset('po_silicon')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'po_silicon'
                    ? 'border-purple-500 bg-purple-950/40 text-white shadow-md shadow-purple-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-purple-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5" />
                    PO-001 Silicon Deposit
                  </span>
                  <span className="text-[10px] bg-purple-950 px-1.5 py-0.5 rounded border border-purple-800/60">
                    $112.0M CAD
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  submit_compute_job() • Escrows 20% deposit on 25k HGX B200 boards.
                </p>
              </button>

              {/* Preset 2: PO-002 Coolant Procurement */}
              <button
                type="button"
                onClick={() => setSelectedPreset('po_coolant')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'po_coolant'
                    ? 'border-blue-500 bg-blue-950/40 text-white shadow-md shadow-blue-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-blue-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Droplets className="h-3.5 w-3.5" />
                    PO-002 Coolant Delivery
                  </span>
                  <span className="text-[10px] bg-blue-950 px-1.5 py-0.5 rounded border border-blue-800/60">
                    $8.325M CAD
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  submit_compute_job() • Staggered 450,000 L dielectric fluid delivery.
                </p>
              </button>

              {/* Preset 3: Standard Inference Job */}
              <button
                type="button"
                onClick={() => setSelectedPreset('inference_job')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'inference_job'
                    ? 'border-cyan-500 bg-cyan-950/40 text-white shadow-md shadow-cyan-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-cyan-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Server className="h-3.5 w-3.5" />
                    RUN_INFERENCE Job
                  </span>
                  <span className="text-[10px] bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800/60">
                    $450.00 CAD
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  submit_compute_job() • Autonomous dispatch below $10k auto-approval cap.
                </p>
              </button>

              {/* Preset 4: Get Approval Queue */}
              <button
                type="button"
                onClick={() => setSelectedPreset('approval_queue')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'approval_queue'
                    ? 'border-amber-500 bg-amber-950/40 text-white shadow-md shadow-amber-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-amber-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    get_approval_queue()
                  </span>
                  <span className="text-[10px] bg-amber-950 px-1.5 py-0.5 rounded border border-amber-800/60">
                    Review Queue
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Fetches tasks held for human dual-key approval (&gt; $10k threshold).
                </p>
              </button>

              {/* Preset 5: Get Purchase Orders */}
              <button
                type="button"
                onClick={() => setSelectedPreset('procurement')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'procurement'
                    ? 'border-emerald-500 bg-emerald-950/40 text-white shadow-md shadow-emerald-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-emerald-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    get_purchase_orders()
                  </span>
                  <span className="text-[10px] bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800/60">
                    $568.3M Total
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Queries full committed PO ledger and milestone delivery tranches.
                </p>
              </button>

              {/* Preset 6: Get Syndicate Allocation */}
              <button
                type="button"
                onClick={() => setSelectedPreset('syndicate')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'syndicate'
                    ? 'border-cyan-500 bg-cyan-950/40 text-white shadow-md shadow-cyan-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-cyan-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5" />
                    get_syndicate_allocation()
                  </span>
                  <span className="text-[10px] bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800/60">
                    $150M / $250M
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Retrieves Tranche 1 6-institution pro-rata & accordion allocation model.
                </p>
              </button>

              {/* Preset 7: Get CPPIB Commitment Notice */}
              <button
                type="button"
                onClick={() => setSelectedPreset('cppib_notice')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'cppib_notice'
                    ? 'border-purple-500 bg-purple-950/40 text-white shadow-md shadow-purple-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-purple-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    get_cppib_allocation_notice()
                  </span>
                  <span className="text-[10px] bg-purple-950 px-1.5 py-0.5 rounded border border-purple-800/60">
                    $73.53M Allocation
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Queries formal CPPIB commitment notice, board seat rights &amp; $1.2B valuation cap.
                </p>
              </button>

              {/* Preset 8: Get Corporate Binders Manifest */}
              <button
                type="button"
                onClick={() => setSelectedPreset('binders')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'binders'
                    ? 'border-cyan-500 bg-cyan-950/40 text-white shadow-md shadow-cyan-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-cyan-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <FolderLock className="h-3.5 w-3.5" />
                    get_binders()
                  </span>
                  <span className="text-[10px] bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800/60">
                    5 Master Binders
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Retrieves all 5 locked sovereign binders manifest and statutory audit status.
                </p>
              </button>

              {/* Preset 9: Get Compliance Matrix */}
              <button
                type="button"
                onClick={() => setSelectedPreset('compliance_matrix')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'compliance_matrix'
                    ? 'border-emerald-500 bg-emerald-950/40 text-white shadow-md shadow-emerald-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-emerald-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    get_compliance_matrix()
                  </span>
                  <span className="text-[10px] bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800/60">
                    SOC2 / ISO / FedRAMP
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Queries full regulatory compliance matrix, audited controls &amp; enclave attestation hashes.
                </p>
              </button>

              {/* Preset 10: Get Mesh Status */}
              <button
                type="button"
                onClick={() => setSelectedPreset('mesh_status')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'mesh_status'
                    ? 'border-cyan-500 bg-cyan-950/40 text-white shadow-md shadow-cyan-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-cyan-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Server className="h-3.5 w-3.5" />
                    get_mesh_status()
                  </span>
                  <span className="text-[10px] bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-800/60">
                    Autonomous Ring
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Reads live system capacity, mutual reliability index &amp; signed neighbor handshakes.
                </p>
              </button>

              {/* Preset 11: Run Autonomous Chain */}
              <button
                type="button"
                onClick={() => setSelectedPreset('autonomous_chain')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedPreset === 'autonomous_chain'
                    ? 'border-emerald-500 bg-emerald-950/40 text-white shadow-md shadow-emerald-500/10'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-emerald-400 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    run_autonomous_chain()
                  </span>
                  <span className="text-[10px] bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800/60">
                    4-Stage Mesh
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">
                  Executes end-to-end Swarm A → C → B → D chain with cryptographic verification.
                </p>
              </button>
            </div>
          </div>

          {/* Interactive Python Code Snippet & Trigger Button */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs space-y-3">
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
              <span className="text-cyan-400 font-bold flex items-center gap-1.5">
                <Terminal className="h-4 w-4" />
                Python Execution Script:
              </span>
              <button
                id="btn-run-sdk-method"
                onClick={executeSdkCall}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 px-3.5 py-1.5 font-bold text-slate-950 transition-colors disabled:opacity-50"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{isRunning ? 'Running...' : 'Execute SDK Call'}</span>
              </button>
            </div>

            <pre className="text-slate-300 text-[11px] overflow-x-auto leading-relaxed">
              {selectedPreset === 'po_silicon' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Dispatch $112M CAD Silicon deposit for 25,000 HGX B200 boards (escalates to review queue)
job = client.submit_compute_job(
    task_id="PO-SILICON-DEP-001",
    swarm="Swarm_B_Financial_Engineering",
    action_type="PO_SILICON_DEPOSIT_ESCROW",
    cost_cad=112000000.0,
    parameters={
        "purchase_order_id": "PO-2026-AETHER-001",
        "vendor": "NVIDIA Corporation / OEM Integrator",
        "quantity_units": 25000,
        "unit_cost_cad": 22400.0,
        "total_cad": 560000000.0,
        "deposit_due_cad": 112000000.0,
        "delivery_schedule": "Tranche 1 (6,250 units Q4 2026; 18,750 units Q1 2027)"
    }
)
print("Dispatched Task:", job)`}

              {selectedPreset === 'po_coolant' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Staggered delivery of 450,000 Liters Synthetic Dielectric Coolant
job = client.submit_compute_job(
    task_id="PO-COOLANT-001",
    swarm="Swarm_A_Sovereign_Infra",
    action_type="COOLANT_PROCUREMENT_LOGISTICS",
    cost_cad=8325000.0,
    parameters={
        "purchase_order_id": "PO-2026-AETHER-002",
        "volume_liters": 450000,
        "unit_cost_per_liter_cad": 18.50,
        "delivery_schedule": "Staggered delivery starting Oct 15, 2026"
    }
)
print("Dispatched Task:", job)`}

              {selectedPreset === 'inference_job' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Standard compute inference dispatch (auto-executes below $10,000 CAD)
job = client.submit_compute_job(
    task_id="INFER-9921",
    swarm="Swarm_A_Sovereign_Infra",
    action_type="RUN_INFERENCE",
    cost_cad=450.0,
    parameters={"model": "aether-sovereign-70b", "jurisdiction": "Canada-Protected-B"}
)
print("Autonomous Execution:", job)`}

              {selectedPreset === 'approval_queue' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Retrieve pending high-value tasks (> $10k CAD) requiring dual-key human authorization
queue = client.get_approval_queue()
print("Pending Review Queue:", queue)`}

              {selectedPreset === 'procurement' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Query executed POs (NVIDIA B200 Silicon + Dielectric Coolant)
pos = client.get_purchase_orders()
print("Committed Purchase Orders:", pos)`}

              {selectedPreset === 'syndicate' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Retrieve Tranche 1 $150M Base / $250M Accordion allocation table
model = client.get_syndicate_allocation()
print("Syndicate Allocation Model:", model)`}

              {selectedPreset === 'cppib_notice' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Retrieve formal $73,530,000.00 CAD CPPIB allocation confirmation & rights agreement
notice = client.get_cppib_allocation_notice()
print("CPPIB Allocation Notice:", notice)`}

              {selectedPreset === 'binders' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Query official 5 AETHER Corporate & Regulatory Binders manifest
manifest = client.get_binders()
print("Corporate Binders Manifest:", manifest)`}

              {selectedPreset === 'compliance_matrix' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Query dynamic regulatory compliance matrix (SOC2, ISO 27001, FedRAMP, PIPEDA)
matrix = client.get_compliance_matrix()
print("Regulatory Compliance Matrix:", matrix)`}

              {selectedPreset === 'mesh_status' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Retrieve closed-loop autonomous agent mesh health & neighbor verifications
status = client.get_mesh_status()
print("System Capacity %:", status["system_capacity_percent"])`}

              {selectedPreset === 'autonomous_chain' &&
`from aether import AetherClient

client = AetherClient(api_key="aether_sk_live_prod", endpoint="http://localhost:3000")

# Execute 4-stage mutually verified chain (Swarm A -> Swarm C -> Swarm B -> Swarm D)
run = client.run_autonomous_chain("Sovereign Full-Capacity Scaling Sweep", workload_mw=50.0, estimated_cost_cad=4200.0)
print("Pipeline Status:", run["pipeline"]["overall_status"])`}
            </pre>
          </div>

          {/* Terminal Console Output */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs space-y-2">
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-900 pb-2">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Python Interactive Terminal (stdout)</span>
              </span>
              {lastStatusCode && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                    lastStatusCode < 400
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      : 'bg-red-950 text-red-300 border border-red-800'
                  }`}
                >
                  HTTP {lastStatusCode}
                </span>
              )}
            </div>

            <pre className="text-slate-300 text-[11px] overflow-x-auto min-h-[140px] max-h-[300px] leading-relaxed p-2 bg-slate-900/50 rounded">
              {terminalOutput ||
                '>>> Ready. Click "Execute SDK Call" above to run the selected Python method live against the backend orchestrator.'}
            </pre>
          </div>
        </div>
      ) : (
        /* Source Code Tab */
        <div className="space-y-3">
          <div className="flex items-center justify-between font-mono text-xs text-slate-400">
            <span>aether.py (Production Ready Module)</span>
            <span>Language: Python 3.9+</span>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs overflow-x-auto max-h-[500px]">
            <pre className="text-slate-300 text-[11px] leading-relaxed">
              {RAW_PYTHON_SDK_CODE}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
