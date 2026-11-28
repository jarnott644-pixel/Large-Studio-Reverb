export type TabType = 'overview' | 'simulator' | 'blueprint' | 'fabric' | 'roadmap' | 'binders' | 'compliance' | 'elicitations' | 'advisor' | 'orchestrator' | 'brand' | 'biocompute';

export type ElicitationKey = 'pitch-deck' | 'cooling-blueprint' | 'playbook-90day';

export type SwarmId = 'Swarm_A_Sovereign_Infra' | 'Swarm_B_Financial_Engineering' | 'Swarm_C_Spatial_Design' | 'Swarm_D_Global_Brand';

export interface TaskPayloadItem {
  task_id: string;
  target_swarm: SwarmId;
  priority: 'CRITICAL' | 'HIGH' | 'STANDARD';
  action_type: string;
  estimated_cost_cad: number;
  parameters: Record<string, any>;
  timestamp: string;
}

export interface AgentResponseItem {
  task_id: string;
  target_swarm: SwarmId;
  status: 'PENDING_VERIFICATION' | 'APPROVED' | 'AUTO_EXECUTED' | 'REJECTED';
  execution_time_ms: number;
  output: Record<string, any>;
  verification_hash: string;
  mesh_attestation?: {
    predecessor_swarm: SwarmId;
    successor_swarm: SwarmId;
    predecessor_verified: boolean;
    successor_notified: boolean;
    handoff_hash: string;
  };
}

export type AgentNodeHealthStatus = 'OPTIMAL' | 'HEALING' | 'DEGRADED';

export interface AgentMeshNode {
  id: SwarmId;
  shortCode: string;
  name: string;
  domainRole: string;
  predecessorId: SwarmId;
  successorId: SwarmId;
  status: AgentNodeHealthStatus;
  healthScore: number;
  capacityPercent: number;
  latencyMs: number;
  lastHeartbeatAt: string;
  predecessorVerified: boolean;
  successorReady: boolean;
  lastHandoffHash: string;
  tasksProcessed: number;
  autoHealsPerformed: number;
  activeFault: string | null;
  liveTelemetrySummary: string;
}

export interface MeshLinkEdge {
  id: string;
  from: SwarmId;
  to: SwarmId;
  status: 'SYNCHRONIZED' | 'BACKPRESSURE_BUFFER' | 'RECOVERING';
  throughputMbps: number;
  latencyMs: number;
  lastHandoffHash: string;
  verifiedAt: string;
}

export interface InterAgentMessage {
  id: string;
  timestamp: string;
  fromSwarm: SwarmId;
  toSwarm: SwarmId;
  messageType:
    | 'VERIFY_UPSTREAM'
    | 'HANDOFF_COMMIT'
    | 'BACKPRESSURE_HOLD'
    | 'SELF_HEAL_PULSE'
    | 'CAPACITY_RESTORED'
    | 'PIPELINE_STAGE';
  summary: string;
  verificationHash: string;
  latencyMs: number;
}

export interface AutonomousPipelineStage {
  step: number;
  swarm: SwarmId;
  predecessor: SwarmId;
  successor: SwarmId;
  action: string;
  status: 'COMPLETED' | 'PENDING_VERIFICATION' | 'HEALED_AND_COMPLETED';
  inputFromPredecessor: string;
  outputToSuccessor: string;
  verificationHash: string;
  elapsedMs: number;
}

export interface AutonomousPipelineRun {
  pipeline_id: string;
  mission_name: string;
  started_at: string;
  completed_at: string;
  overall_status: 'FULL_CAPACITY_COMMITTED' | 'ESCALATED_ESCROW_CONTINUITY';
  system_capacity_after: number;
  stages: AutonomousPipelineStage[];
}

export interface MeshTelemetrySnapshot {
  timestamp: string;
  label: string;
  cycle: number;
  systemCapacityPercent: number;
  mutualReliabilityPercent: number;
  throughputTasksPerSec: number;
}

export interface MeshStatusResponse {
  mode: 'CONTINUOUS_MAX_CAPACITY' | 'PAUSED';
  system_capacity_percent: number;
  mutual_reliability_index: number;
  total_cycles: number;
  total_auto_heals: number;
  total_handoffs: number;
  agents: AgentMeshNode[];
  links: MeshLinkEdge[];
  messages: InterAgentMessage[];
  pipelines: AutonomousPipelineRun[];
  telemetry_history: MeshTelemetrySnapshot[];
}

export interface SiliconMixItem {
  name: string;
  tdpWatts: number;
  fp16Flops: number; // in TFLOPS
  costPerUnit: number; // in USD
  share: number; // 0 to 100 percentage
}

export interface SimulatorParams {
  powerCapacityMW: number; // 10 to 2500 MW
  rackDensityKW: number; // 40 to 180 kW/rack
  pue: number; // 1.02 to 1.65 (AETHER default 1.04 vs legacy 1.58)
  electricityRateCAD: number; // CAD per kWh (e.g. 0.045 for hydro/SMR microgrid vs 0.14 legacy)
  heatReuseRateCAD: number; // CAD per MWh thermal recovered (e.g. 28)
  heatReusePercentage: number; // 0 to 90%
  hyperscalerHourlyRateUSD: number; // e.g. $2.80 - $4.50/GPU-hr equivalent
  aetherHourlyRateUSD: number; // e.g. $1.90 - $2.80/GPU-hr (30-40% discount)
  acceleratorType: 'mixed' | 'b200' | 'gb200' | 'mi300x' | 'custom_asic';
  siliconMix: SiliconMixItem[];
  capexPerMWCAD: number; // Millions CAD per MW datacenter shell + pod (e.g. 6.5M CAD)
  utilizationRate: number; // 0.6 to 0.98 (e.g. 0.88)
}

export interface SimulatorResults {
  totalRacks: number;
  totalAccelerators: number;
  totalFP16Exaflops: number;
  itPowerMW: number;
  coolingPowerMW: number;
  totalAnnualEnergyMWh: number;
  conventionalEnergyMWh: number; // at 1.58 PUE
  annualEnergySavedMWh: number;
  annualCarbonSavedMT: number; // metric tons of CO2e
  annualDistrictHeatRevenueCAD: number;
  annualAetherRevenueCAD: number;
  annualOpexCAD: number; // power + facility + ops
  annualNOICAD: number; // Net Operating Income
  ebitdaMargin: number;
  totalCapexCAD: number;
  paybackPeriodYears: number;
  hyperscalerCustomerAnnualCostCAD: number;
  aetherCustomerAnnualCostCAD: number;
  clientAnnualTcoSavingsCAD: number;
  clientTcoSavingsPercent: number;
}

export interface OperationalPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  icon: string;
  description: string;
  keyInnovations: {
    title: string;
    description: string;
    stat: string;
    statLabel: string;
  }[];
  thermodynamicsOrSpecs: {
    label: string;
    value: string;
    sublabel: string;
  }[];
}

export interface RoadmapPhase {
  phase: string;
  name: string;
  horizon: string;
  targetInfrastructure: string;
  powerCapacityMW: number;
  acceleratorCount: number;
  strategicMilestone: string;
  deliverables: string[];
  capitalTargetUSD: string;
  targetLocations: string[];
}

export interface ElicitationDoc {
  id: ElicitationKey;
  label: string;
  query: string;
  summary: string;
  executiveAbstract: string;
  sections: {
    title: string;
    content: string;
    callout?: {
      title: string;
      value: string;
      detail: string;
    };
    tables?: {
      headers: string[];
      rows: string[][];
    };
  }[];
}

export type PodStatus = 'NOMINAL' | 'THERMAL_SHEDDING_ACTIVE' | 'PUE_DEGRADED_WARNING';

export interface RackTelemetry {
  rack_id: string;
  it_power_kw: number;
  aux_power_kw: number;
  die_temp_celsius: number;
  fluid_temp_celsius: number;
  fluid_flow_lpm: number;
  pue: number;
  status: PodStatus;
  timestamp?: string;
  log_message?: string;
}

export interface TelemetryLogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARNING' | 'CRITICAL';
  rack_id: string;
  message: string;
}

export interface SovereignTenantRecord {
  tenant_id: string;
  zone_id: string;
  isolation_key_hash: string;
  zero_egress_enforced: boolean;
  pipeda_compliant: boolean;
  aca_accessibility_audit_status: string;
  provisioned_at_utc: string;
  classification_tier?: 'PROTECTED_B' | 'SECRET' | 'TOP_SECRET_CANADIAN_EYES_ONLY' | 'COMMERCIAL_CONFIDENTIAL';
  hardware_enclave?: string;
  egress_firewall_rule?: string;
}

export type FundType =
  | 'Sovereign Pension Fund'
  | 'Institutional Investor'
  | 'Infrastructure Private Equity'
  | 'Strategic Clean Energy'
  | 'Pension Fund'
  | 'Energy Transition Equity';

export interface InstitutionalFundRecord {
  id: string;
  fundName: string;
  fundType: FundType;
  aumBillionsCAD: number;
  docsViewed: number;
  requestedAllocationMillionsCAD: number;
  ndaSigned: boolean;
  intentScore: number; // 1-100
  allocatedAmountMillionsCAD?: number;
  status?: 'TERM_SHEET_ISSUED' | 'DUE_DILIGENCE_ACTIVE' | 'IC_REVIEW' | 'COMMITMENT_PENDING';
  mandateFit?: string;
  primaryContact?: string;
}

export interface SyndicateSummary {
  targetRaiseMillionsCAD: number;
  totalRequestedAllocationCAD: number;
  totalAumBillionsCAD: number;
  oversubscriptionMultiple: number;
  averageIntentScore: number;
  ndaExecutionRatePercent: number;
  totalDocsViewed: number;
}

export interface Tranche1AllocationRecord {
  investorKey: string;
  institutionalInvestor: string;
  requestedM: number;
  baseProRataM: number;
  upsizedAccordionM: number;
  baseSharePercent: number;
  upsizedSharePercent: number;
  requestedDemandSharePercent: number;
}

export interface Tranche1SyndicateModel {
  title: string;
  totalDemandM: number;
  baseCapM: number;
  upsizedCapM: number;
  oversubscriptionBaseMultiple: number;
  oversubscriptionAccordionMultiple: number;
  investors: Tranche1AllocationRecord[];
}

export interface PurchaseOrderItem {
  description: string;
  quantity_units?: number;
  volume_liters?: number;
  unit_cost_cad?: number;
  unit_cost_per_liter_cad?: number;
  total_cad: number;
  delivery_schedule: string;
}

export interface PurchaseOrderRecord {
  purchase_order_id: string;
  vendor: string;
  items: PurchaseOrderItem[];
  payment_terms?: string;
  status?: 'EXECUTED_PENDING_DELIVERY' | 'IN_PRODUCTION' | 'FACTORY_ACCEPTANCE_TEST' | 'DELIVERED';
  category: 'SILICON_COMPUTE' | 'DIELECTRIC_COOLANT' | 'FACILITY_INFRASTRUCTURE';
  executed_at_utc?: string;
  deposit_amount_cad?: number;
  balance_upon_fat_cad?: number;
}
