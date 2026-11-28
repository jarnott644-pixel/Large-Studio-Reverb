"""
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
            # Fallback to standard library urllib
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
    print("=" * 80)
    print("AETHER Sovereign Cloud Core Python SDK (v1.0.0-alpha)")
    print("=" * 80)
    client = AetherClient(api_key="aether_sk_live_demo", endpoint="http://localhost:3000")
    print(f"Client endpoint: {client.endpoint}")
    try:
        orders = client.get_purchase_orders()
        print(f"Connected to backend! Purchase Orders Count: {orders.get('summary', {}).get('purchase_orders_count')}")
        print(f"Total Committed CapEx: ${orders.get('summary', {}).get('total_committed_cad', 0):,.2f} CAD")
        cppib = client.get_cppib_allocation_notice()
        print(f"CPPIB Confirmed Allocation: ${cppib.get('commitment', {}).get('allocation_cad', 0):,.2f} CAD")
    except Exception as exc:
        print(f"Status Note: {exc}")
