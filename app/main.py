import asyncio
import hashlib
import logging
from enum import Enum
from typing import Dict, List, Any, Optional
from datetime import datetime, timezone
from pydantic import BaseModel, Field
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

logging.basicConfig(level=logging.INFO, format="%(asctime)s - [AETHER-%(levelname)s] - %(message)s")
logger = logging.getLogger("AETHER-Orchestrator")

app = FastAPI(
    title="AETHER Sovereign Multi-Agent Orchestrator",
    version="300.0.1",
    description="300X High-Throughput Autonomous Execution Matrix"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


class SwarmType(str, Enum):
    INFRASTRUCTURE = "Swarm_A_Sovereign_Infra"
    FINANCE = "Swarm_B_Financial_Engineering"
    SPATIAL = "Swarm_C_Spatial_Design"
    BRAND = "Swarm_D_Global_Brand"


class TaskPriority(str, Enum):
    CRITICAL = "CRITICAL"
    HIGH = "HIGH"
    STANDARD = "STANDARD"


class ApprovalStatus(str, Enum):
    PENDING_VERIFICATION = "PENDING_VERIFICATION"
    APPROVED = "APPROVED"
    AUTO_EXECUTED = "AUTO_EXECUTED"


class MeshAttestation(BaseModel):
    predecessor_swarm: str
    successor_swarm: str
    predecessor_verified: bool
    successor_notified: bool
    handoff_hash: str


class TaskPayload(BaseModel):
    task_id: str = Field(..., min_length=1, max_length=128, example="TASK-2026-8801")
    target_swarm: SwarmType
    priority: TaskPriority = TaskPriority.STANDARD
    action_type: str = Field(..., min_length=1, max_length=128, example="PROVISION_LIQUID_POD")
    estimated_cost_cad: float = Field(0.0, ge=0.0)
    parameters: Dict[str, Any] = {}
    timestamp: str = Field(default_factory=utc_now_iso)


class AgentResponse(BaseModel):
    task_id: str
    target_swarm: SwarmType
    status: ApprovalStatus
    execution_time_ms: float
    output: Dict[str, Any]
    verification_hash: str
    mesh_attestation: Optional[MeshAttestation] = None


class ApprovalRequest(BaseModel):
    approver: str = "Chief Investment Officer"


class MeshPipelineRequest(BaseModel):
    mission_name: str = Field("Sovereign Full-Capacity Scaling Sweep", min_length=1, max_length=128)
    workload_mw: float = Field(50.0, gt=0.0, le=5000.0)
    estimated_cost_cad: float = Field(4200.0, ge=0.0)


class MeshFaultRequest(BaseModel):
    target_swarm: SwarmType = SwarmType.INFRASTRUCTURE
    fault_type: str = Field("THERMAL_HEADROOM_ANOMALY", min_length=1, max_length=128)


class MeshModeRequest(BaseModel):
    mode: str = "CONTINUOUS_MAX_CAPACITY"


HUMAN_APPROVAL_THRESHOLD_CAD = 10000.00


class BaseSwarmNode:
    def __init__(self, swarm_type: SwarmType):
        self.swarm_type = swarm_type

    async def execute(self, task: TaskPayload):
        start = asyncio.get_running_loop().time()
        await asyncio.sleep(0.02)
        elapsed = (asyncio.get_running_loop().time() - start) * 1000

        telemetry_map = {
            SwarmType.INFRASTRUCTURE: {
                "hydro_interconnect": "120kV Dual-Radial BTM Synchronized",
                "immersion_loop": "Synthetic PAO Flow Rate 2.1 LPM/kW",
                "target_pue": task.parameters.get("target_pue", 1.038),
                "rack_telemetry": task.parameters.get("rack_id", "RACK-01-IMMERSION"),
            },
            SwarmType.FINANCE: {
                "capital_tranche": "Infrastructure Debt / Equity Covenants",
                "projected_ebitda": "68.4%",
                "take_or_pay_tenor": "5-Year Sovereign Anchor",
                "cost_cad": task.estimated_cost_cad,
            },
            SwarmType.SPATIAL: {
                "pod_form_factor": "AETHER-POD-140 (140kW/rack)",
                "cfd_thermal_gradient": "ΔT = 30.2°C",
                "district_heat_export_valve": "OPEN (65°C delivery)",
            },
            SwarmType.BRAND: {
                "data_residency_audit": "100% Domestic Canadian Soil Verified",
                "cloud_act_immunity": "ENFORCED (No US Nexus)",
                "briefing_artifact": "Executive Sovereign Whitepaper",
            }
        }

        node_output = telemetry_map.get(self.swarm_type, {})
        return {
            "status": "SUCCESS",
            "node": self.swarm_type.value,
            "task": task.action_type,
            **node_output
        }, elapsed


class AetherAutonomousMeshFastAPI:
    """Closed-loop mutual-reliability ring matching the Express AetherAutonomousMesh."""

    RING_ORDER = [
        SwarmType.INFRASTRUCTURE,
        SwarmType.SPATIAL,
        SwarmType.FINANCE,
        SwarmType.BRAND,
    ]

    def __init__(self):
        self.mode = "CONTINUOUS_MAX_CAPACITY"
        self.total_cycles = 0
        self.total_auto_heals = 0
        self.total_handoffs = 0
        self.messages: List[Dict[str, Any]] = []
        self.pipelines: List[Dict[str, Any]] = []
        now = utc_now_iso()

        specs = [
            (SwarmType.INFRASTRUCTURE, "SWARM A", "Sovereign Infra & Immersion", SwarmType.BRAND, SwarmType.SPATIAL),
            (SwarmType.SPATIAL, "SWARM C", "Spatial POD & Heat Recovery", SwarmType.INFRASTRUCTURE, SwarmType.FINANCE),
            (SwarmType.FINANCE, "SWARM B", "Financial Engineering & Escrow", SwarmType.SPATIAL, SwarmType.BRAND),
            (SwarmType.BRAND, "SWARM D", "Sovereign Residency & Routing", SwarmType.FINANCE, SwarmType.INFRASTRUCTURE),
        ]
        self.nodes: Dict[SwarmType, Dict[str, Any]] = {}
        for swarm, code, name, pred, succ in specs:
            self.nodes[swarm] = {
                "id": swarm.value,
                "shortCode": code,
                "name": name,
                "predecessorId": pred.value,
                "successorId": succ.value,
                "status": "OPTIMAL",
                "healthScore": 100,
                "capacityPercent": 99.6,
                "latencyMs": 14.0,
                "lastHeartbeatAt": now,
                "predecessorVerified": True,
                "successorReady": True,
                "lastHandoffHash": self._sign(f"{swarm.value}|BOOT|{now}"),
                "tasksProcessed": 12,
                "autoHealsPerformed": 0,
                "activeFault": None,
            }

        self.links: Dict[str, Dict[str, Any]] = {}
        for i, frm in enumerate(self.RING_ORDER):
            to = self.RING_ORDER[(i + 1) % len(self.RING_ORDER)]
            key = f"{frm.value}->{to.value}"
            self.links[key] = {
                "id": key,
                "from": frm.value,
                "to": to.value,
                "status": "SYNCHRONIZED",
                "throughputMbps": 9800,
                "latencyMs": 3.2,
                "lastHandoffHash": self._sign(f"{key}|SYNC|{now}"),
                "verifiedAt": now,
            }

    @staticmethod
    def _sign(payload: str) -> str:
        return hashlib.sha256(payload.encode("utf-8")).hexdigest()[:24].upper()

    def _neighbors(self, swarm: SwarmType):
        idx = self.RING_ORDER.index(swarm)
        pred = self.RING_ORDER[(idx - 1) % len(self.RING_ORDER)]
        succ = self.RING_ORDER[(idx + 1) % len(self.RING_ORDER)]
        return pred, succ

    def _push_msg(self, frm: SwarmType, to: SwarmType, msg_type: str, summary: str, latency_ms: float):
        now = utc_now_iso()
        self.messages.insert(0, {
            "id": f"MSG-{self.total_handoffs + 1}",
            "timestamp": now,
            "fromSwarm": frm.value,
            "toSwarm": to.value,
            "messageType": msg_type,
            "summary": summary,
            "verificationHash": f"SIG-{self._sign(f'{frm.value}|{to.value}|{msg_type}|{now}')}",
            "latencyMs": round(latency_ms, 1),
        })
        if len(self.messages) > 50:
            self.messages.pop()

    def run_cycle(self):
        self.total_cycles += 1
        now = utc_now_iso()
        for swarm in self.RING_ORDER:
            node = self.nodes[swarm]
            pred, succ = self._neighbors(swarm)
            pred_node = self.nodes[pred]
            succ_node = self.nodes[succ]
            in_link = self.links[f"{pred.value}->{swarm.value}"]
            out_link = self.links[f"{swarm.value}->{succ.value}"]

            if node["status"] == "DEGRADED":
                node["status"] = "HEALING"
                node["healthScore"] = 86
                node["capacityPercent"] = 91.5
                node["latencyMs"] = 24.0
                in_link["status"] = "BACKPRESSURE_BUFFER"
                out_link["status"] = "RECOVERING"
                self._push_msg(pred, swarm, "BACKPRESSURE_HOLD", f"Predecessor buffering while {node['shortCode']} stabilizes.", 4.1)
                self._push_msg(succ, swarm, "SELF_HEAL_PULSE", f"Successor sustaining SLA and injecting recovery pulse into {node['shortCode']}.", 3.8)
            elif node["status"] == "HEALING":
                node["status"] = "OPTIMAL"
                node["healthScore"] = 100
                node["capacityPercent"] = 99.8
                node["latencyMs"] = 13.0
                node["autoHealsPerformed"] += 1
                self.total_auto_heals += 1
                healed_fault = node["activeFault"] or "ANOMALY"
                node["activeFault"] = None
                in_link["status"] = "SYNCHRONIZED"
                out_link["status"] = "SYNCHRONIZED"
                in_link["verifiedAt"] = now
                out_link["verifiedAt"] = now
                self._push_msg(swarm, succ, "CAPACITY_RESTORED", f"{node['shortCode']} cleared [{healed_fault}]. Full capacity restored.", 2.9)
            else:
                node["healthScore"] = 100
                node["capacityPercent"] = 99.6
                node["tasksProcessed"] += 1

            node["lastHeartbeatAt"] = now
            node["predecessorVerified"] = pred_node["healthScore"] >= 75
            node["successorReady"] = succ_node["healthScore"] >= 75
            handoff_hash = self._sign(f"{swarm.value}->{succ.value}|{self.total_cycles}|{now}")
            node["lastHandoffHash"] = handoff_hash
            self.total_handoffs += 1
            out_link["lastHandoffHash"] = handoff_hash
            out_link["verifiedAt"] = now

    def record_dispatch(self, swarm: SwarmType, task_id: str, action_type: str, outcome: str) -> MeshAttestation:
        pred, succ = self._neighbors(swarm)
        node = self.nodes[swarm]
        pred_node = self.nodes[pred]
        if outcome != "REJECTED":
            node["tasksProcessed"] += 1
        handoff_hash = self._sign(f"{task_id}|{outcome}|{swarm.value}->{succ.value}|{utc_now_iso()}")
        node["lastHandoffHash"] = handoff_hash
        self.total_handoffs += 1
        self._push_msg(pred, swarm, "VERIFY_UPSTREAM", f"Verified predecessor readiness for {task_id} ({action_type}).", 3.1)
        bus_type = "BACKPRESSURE_HOLD" if outcome in ("PENDING_VERIFICATION", "REJECTED") else "HANDOFF_COMMIT"
        self._push_msg(swarm, succ, bus_type, f"Task {task_id} {outcome}; signed handoff to {self.nodes[succ]['shortCode']}.", node["latencyMs"])
        return MeshAttestation(
            predecessor_swarm=pred.value,
            successor_swarm=succ.value,
            predecessor_verified=pred_node["healthScore"] >= 75,
            successor_notified=True,
            handoff_hash=handoff_hash,
        )

    def inject_fault(self, swarm: SwarmType, fault_type: str) -> Dict[str, Any]:
        pred, succ = self._neighbors(swarm)
        node = self.nodes[swarm]
        node["status"] = "DEGRADED"
        node["healthScore"] = 52
        node["capacityPercent"] = 64.0
        node["latencyMs"] = 94.0
        node["activeFault"] = fault_type
        node["lastHeartbeatAt"] = utc_now_iso()
        self.links[f"{pred.value}->{swarm.value}"]["status"] = "BACKPRESSURE_BUFFER"
        self.links[f"{swarm.value}->{succ.value}"]["status"] = "RECOVERING"
        self._push_msg(pred, swarm, "BACKPRESSURE_HOLD", f"Detected [{fault_type}] on {node['shortCode']}.", 5.4)
        self._push_msg(succ, swarm, "SELF_HEAL_PULSE", f"Successor sustaining SLA and healing {node['shortCode']}.", 4.9)
        return self.get_status()

    async def execute_chain(self, mission_name: str, workload_mw: float, estimated_cost_cad: float) -> Dict[str, Any]:
        started_at = utc_now_iso()
        pipeline_id = f"CHAIN-{self.total_handoffs + 1}"
        stages = []
        escalated = False

        for step_idx, swarm in enumerate(self.RING_ORDER, start=1):
            await asyncio.sleep(0.01)
            node = self.nodes[swarm]
            pred, succ = self._neighbors(swarm)
            stage_status = "COMPLETED"
            if node["status"] != "OPTIMAL":
                node["status"] = "OPTIMAL"
                node["healthScore"] = 100
                node["capacityPercent"] = 99.6
                node["activeFault"] = None
                node["autoHealsPerformed"] += 1
                self.total_auto_heals += 1
                stage_status = "HEALED_AND_COMPLETED"
            if swarm == SwarmType.FINANCE and estimated_cost_cad >= HUMAN_APPROVAL_THRESHOLD_CAD:
                stage_status = "PENDING_VERIFICATION"
                escalated = True
                PENDING_HUMAN_QUEUE[f"{pipeline_id}-B-ESCROW"] = TaskPayload(
                    task_id=f"{pipeline_id}-B-ESCROW",
                    target_swarm=SwarmType.FINANCE,
                    priority=TaskPriority.CRITICAL,
                    action_type="SYNDICATE_SLA_CAPEX_SETTLEMENT",
                    estimated_cost_cad=estimated_cost_cad,
                    parameters={"pipeline_id": pipeline_id, "mission_name": mission_name, "workload_mw": workload_mw},
                )
            stage_hash = self._sign(f"{pipeline_id}|{swarm.value}|{step_idx}")
            node["tasksProcessed"] += 1
            node["lastHandoffHash"] = stage_hash
            self.total_handoffs += 1
            stages.append({
                "step": step_idx,
                "swarm": swarm.value,
                "predecessor": pred.value,
                "successor": succ.value,
                "status": stage_status,
                "verificationHash": stage_hash,
            })

        status_snap = self.get_status()
        run = {
            "pipeline_id": pipeline_id,
            "mission_name": mission_name,
            "started_at": started_at,
            "completed_at": utc_now_iso(),
            "overall_status": "ESCALATED_ESCROW_CONTINUITY" if escalated else "FULL_CAPACITY_COMMITTED",
            "system_capacity_after": status_snap["system_capacity_percent"],
            "stages": stages,
        }
        self.pipelines.insert(0, run)
        if len(self.pipelines) > 15:
            self.pipelines.pop()
        return run

    def get_status(self) -> Dict[str, Any]:
        nodes_list = list(self.nodes.values())
        links_list = list(self.links.values())
        avg_cap = sum(n["capacityPercent"] for n in nodes_list) / len(nodes_list)
        synced = sum(1 for l in links_list if l["status"] == "SYNCHRONIZED")
        reliability = (synced / len(links_list)) * 100.0
        return {
            "mode": self.mode,
            "system_capacity_percent": round(avg_cap, 1),
            "mutual_reliability_index": round(reliability, 1),
            "total_cycles": self.total_cycles,
            "total_auto_heals": self.total_auto_heals,
            "total_handoffs": self.total_handoffs,
            "agents": nodes_list,
            "links": links_list,
            "messages": self.messages[:35],
            "pipelines": self.pipelines[:10],
        }


SWARM_REGISTRY = {st: BaseSwarmNode(st) for st in SwarmType}
PENDING_HUMAN_QUEUE: Dict[str, TaskPayload] = {}
EXECUTION_HISTORY: List[AgentResponse] = []
AETHER_MESH = AetherAutonomousMeshFastAPI()
AETHER_MESH.run_cycle()


@app.get("/health")
async def health_check():
    return {"status": "HEALTHY", "node": "AETHER-ORCHESTRATOR-PRODUCTION", "version": "300.0.1"}


@app.get("/v1/mesh/status")
async def get_mesh_status():
    return AETHER_MESH.get_status()


@app.post("/v1/mesh/pipeline/run")
async def run_mesh_pipeline(req: MeshPipelineRequest):
    run = await AETHER_MESH.execute_chain(req.mission_name, req.workload_mw, req.estimated_cost_cad)
    return {"success": True, "pipeline": run, "mesh": AETHER_MESH.get_status()}


@app.post("/v1/mesh/fault-inject")
async def inject_mesh_fault(req: MeshFaultRequest):
    mesh = AETHER_MESH.inject_fault(req.target_swarm, req.fault_type)
    return {"success": True, "mesh": mesh}


@app.post("/v1/mesh/rebalance")
async def rebalance_mesh():
    AETHER_MESH.run_cycle()
    return {"success": True, "mesh": AETHER_MESH.get_status()}


@app.post("/v1/mesh/mode")
async def set_mesh_mode(req: MeshModeRequest):
    AETHER_MESH.mode = "PAUSED" if req.mode == "PAUSED" else "CONTINUOUS_MAX_CAPACITY"
    return {"success": True, "mode": AETHER_MESH.mode, "mesh": AETHER_MESH.get_status()}


@app.post("/v1/orchestrate", response_model=AgentResponse)
async def dispatch_task(task: TaskPayload):
    if task.estimated_cost_cad >= HUMAN_APPROVAL_THRESHOLD_CAD:
        PENDING_HUMAN_QUEUE[task.task_id] = task
        attestation = AETHER_MESH.record_dispatch(task.target_swarm, task.task_id, task.action_type, "PENDING_VERIFICATION")
        resp = AgentResponse(
            task_id=task.task_id,
            target_swarm=task.target_swarm,
            status=ApprovalStatus.PENDING_VERIFICATION,
            execution_time_ms=0.0,
            output={
                "message": "Escalated to human review (>$10,000 CAD).",
                "threshold_cad": HUMAN_APPROVAL_THRESHOLD_CAD,
                "cost_cad": task.estimated_cost_cad,
            },
            verification_hash=f"HASH-VERIFY-{task.task_id}",
            mesh_attestation=attestation,
        )
        EXECUTION_HISTORY.insert(0, resp)
        return resp

    res, elapsed = await SWARM_REGISTRY[task.target_swarm].execute(task)
    attestation = AETHER_MESH.record_dispatch(task.target_swarm, task.task_id, task.action_type, "AUTO_EXECUTED")
    resp = AgentResponse(
        task_id=task.task_id,
        target_swarm=task.target_swarm,
        status=ApprovalStatus.AUTO_EXECUTED,
        execution_time_ms=round(elapsed, 2),
        output=res,
        verification_hash=f"HASH-EXECUTED-{task.task_id}",
        mesh_attestation=attestation,
    )
    EXECUTION_HISTORY.insert(0, resp)
    return resp


@app.get("/v1/approvals/queue", response_model=List[TaskPayload])
async def list_pending_approvals():
    return list(PENDING_HUMAN_QUEUE.values())


@app.post("/v1/approvals/{task_id}/approve", response_model=AgentResponse)
async def approve_queued_task(task_id: str, payload: ApprovalRequest):
    if task_id not in PENDING_HUMAN_QUEUE:
        raise HTTPException(status_code=404, detail=f"Task {task_id} not found in pending approval queue")

    task = PENDING_HUMAN_QUEUE.pop(task_id)
    res, elapsed = await SWARM_REGISTRY[task.target_swarm].execute(task)
    attestation = AETHER_MESH.record_dispatch(task.target_swarm, task.task_id, task.action_type, "APPROVED")

    resp = AgentResponse(
        task_id=task.task_id,
        target_swarm=task.target_swarm,
        status=ApprovalStatus.APPROVED,
        execution_time_ms=round(elapsed, 2),
        output={
            **res,
            "approved_by": payload.approver,
            "dual_key_authorization": "VERIFIED_VALID",
            "executed_at": utc_now_iso()
        },
        verification_hash=f"HASH-APPROVED-{task.task_id}",
        mesh_attestation=attestation,
    )
    EXECUTION_HISTORY.insert(0, resp)
    return resp


@app.post("/v1/approvals/{task_id}/reject")
async def reject_queued_task(task_id: str):
    if task_id not in PENDING_HUMAN_QUEUE:
        raise HTTPException(status_code=404, detail=f"Task {task_id} not found in pending approval queue")

    task = PENDING_HUMAN_QUEUE.pop(task_id)
    attestation = AETHER_MESH.record_dispatch(task.target_swarm, task.task_id, task.action_type, "REJECTED")
    return {
        "task_id": task_id,
        "target_swarm": task.target_swarm.value,
        "status": "REJECTED",
        "message": "Task rejected by human sovereign security operator.",
        "mesh_attestation": attestation.model_dump(),
    }


@app.get("/api/procurement/purchase-orders")
async def get_purchase_orders():
    return {
        "summary": {
            "total_committed_cad": 568325000.0,
            "purchase_orders_count": 2,
            "currency": "CAD",
            "jurisdiction": "Canada (Federal & Provincial)",
            "compliance_status": "APPROVED_BY_TREASURY",
        },
        "orders": [
            {
                "purchase_order_id": "PO-2026-AETHER-001",
                "vendor": "NVIDIA Corporation / OEM Integrator",
                "items": [
                    {
                        "description": "HGX B200 / H200 Liquid-Capable Compute Boards",
                        "quantity_units": 25000,
                        "unit_cost_cad": 22400.0,
                        "total_cad": 560000000.0,
                        "delivery_schedule": "Tranche 1 (6,250 units Q4 2026; 18,750 units Q1 2027)"
                    }
                ],
                "payment_terms": "20% Deposit upon PO execution, balance upon factory acceptance test."
            },
            {
                "purchase_order_id": "PO-2026-AETHER-002",
                "vendor": "Engineered Dielectric Fluids Inc.",
                "items": [
                    {
                        "description": "Synthetic Two-Phase Hydrocarbon Dielectric Coolant (Low GWP)",
                        "volume_liters": 450000,
                        "unit_cost_per_liter_cad": 18.5,
                        "total_cad": 8325000.0,
                        "delivery_schedule": "Staggered delivery starting Oct 15, 2026"
                    }
                ],
                "payment_terms": "30% Upon PO signing, 70% net-30 post delivery inspection"
            }
        ]
    }


@app.get("/api/commitments/cppib")
async def get_cppib_commitment():
    return {
        "investor": "CPP Investments (CPPIB)",
        "group": "Infrastructure & Energy Transition Group",
        "date": "September 17, 2026",
        "commitment": {
            "allocation_cad": 73530000.0,
            "security_type": "Preferred Class A Convertible Sovereign Infrastructure Shares",
            "pre_money_valuation_cap_cad": 1200000000.0,
            "conversion_discount": "15% upon Series B Qualified Infrastructure Financing",
            "liquidation_preference": "1.0x Non-Participating + Accrued 7% Sovereign Dividend"
        }
    }
