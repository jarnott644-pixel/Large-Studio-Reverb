import { OperationalPillar, RoadmapPhase, ElicitationDoc, SimulatorParams, SimulatorResults } from '../types';

export const PARADOX_FACTS = {
  title: 'The Canadian AI Paradox',
  subtitle: 'Pioneering foundational breakthroughs, yet dependent on foreign compute',
  context: `Canada pioneered deep learning and modern artificial intelligence through foundational breakthroughs originating at Mila (Montreal), the Vector Institute (Toronto), and Amii (Edmonton). Despite producing top global researchers and foundational architectures, Canadian innovators, startups, and public bodies suffer from a severe sovereign compute deficit. Domestic AI companies are forced to send their training datasets, fine-tuning jobs, and strategic IP south to foreign cloud hyperscalers—bleeding enterprise capital and forfeiting digital sovereignty.`,
  threeFlaws: [
    {
      title: 'Speed & Bureaucracy Gap',
      tag: 'Grant Cycles vs. Compute Doubling',
      description: 'Public funding initiatives—including the federal $2B Sovereign AI Compute Strategy—operate on multi-year bureaucratic review and allocation timelines. In contrast, frontier AI compute demand and cluster densities double every 6 to 9 months, creating chronic obsolescence before hardware is even racked.',
      metric: '6–9 mo',
      metricLabel: 'Global Compute Doubling Rate',
      comparison: 'vs. 24–36 mo public procurement cycles'
    },
    {
      title: 'The Hyperscaler Dependency Trap',
      tag: 'Capital & IP Exfiltration',
      description: 'Without domestic sovereign gigawatt-scale infrastructure, Canadian crown corporations, defense agencies, and high-growth unicorns rely on AWS, GCP, and Azure. This bleeds billions in recurring currency out-of-country while exposing mission-critical datasets to extraterritorial jurisdiction (e.g., US CLOUD Act).',
      metric: '$4.2B+',
      metricLabel: 'Projected Canadian Cloud Spend Outflow',
      comparison: 'Exposing domestic IP to foreign regulatory capture'
    },
    {
      title: 'Energy & Infrastructure Inertia',
      tag: 'Legacy Air-Cooling & Grid Congestion',
      description: 'Conventional commercial data centers are capped at 15–30 kW per rack with air-cooling (PUE ~1.58). Next-generation frontier clusters require 120kW to 150kW per rack and multi-gigawatt continuous clean baseload. Grid queue congestion delays standard interconnects by 4 to 7 years.',
      metric: '120–150 kW',
      metricLabel: 'AETHER High-Density Pod Requirement',
      comparison: 'vs. 15–25 kW legacy air-cooled facility limits'
    }
  ]
};

export const CORE_PHILOSOPHY = {
  quote: "We operate without artificial technical or geographic ceilings. Institutional benchmarks are floor values, not targets. Limitless potential is realized through relentless execution, thermodynamic efficiency, and uncompromising sovereignty.",
  mission: "Build a private-led, gigawatt-scale sovereign AI infrastructure enterprise designed from day one to operate with unconstrained velocity and set the global benchmark for high-performance compute."
};

export const OPERATIONAL_PILLARS: OperationalPillar[] = [
  {
    id: 'pillar-1',
    number: '01',
    title: 'Zero-Carbon Power & Ultra-Dense Physical Pods',
    subtitle: 'Thermodynamic Supremacy & Baseload Integration',
    tagline: 'PUE < 1.05 at 120kW–150kW/rack with 95% heat recycling',
    icon: 'Zap',
    description: 'Co-locating modular containerized immersion pods directly behind the meter of primary clean generation—hydroelectric dams, nuclear facilities, and small modular reactors (SMRs)—bypassing congested utility grids.',
    keyInnovations: [
      {
        title: 'Direct Micro-Grid Interconnects',
        description: 'Direct tie-in to high-voltage generation switchyards (Hydro-Québec, Ontario Power Generation, Bruce Power). Bypasses 5-year transmission interconnect queues and slashes line losses to sub-1.5%.',
        stat: '< 18 mo',
        statLabel: 'Interconnect Deployment Time'
      },
      {
        title: 'Direct Immersion & Cold-Plate Cooling',
        description: 'Deploying custom dielectric fluid immersion tanks and micro-channel cold plates capable of dissipating 140kW+ per 48U rack, lowering auxiliary parasitic cooling load by 92% compared to chillers.',
        stat: '1.038',
        statLabel: 'Target Design PUE (Annual Avg)'
      },
      {
        title: 'Closed-Loop Heat Redistribution',
        description: 'Secondary liquid heat exchangers capture 65°C–72°C exit water, delivering thermal energy to regional municipal district heating grids, greenhouse agriculture, and industrial drying systems.',
        stat: '$28–$35',
        statLabel: 'Thermal Energy Revenue / MWh'
      }
    ],
    thermodynamicsOrSpecs: [
      { label: 'Cooling Fluid', value: 'Synthetic Hydrocarbon Dielectric', sublabel: 'Non-toxic, zero GWP, 25-year fluid stability' },
      { label: 'Rack Density', value: '120 kW – 150 kW / Rack', sublabel: '4x–6x legacy enterprise datacenter density' },
      { label: 'Thermal Recovery', value: '68°C Hot-Side Return', sublabel: 'High-grade heat direct to district networks' },
      { label: 'Water Consumption', value: '0.00 L / kWh (WUE)', sublabel: 'Zero evaporative cooling tower losses' }
    ]
  },
  {
    id: 'pillar-2',
    number: '02',
    title: 'Sovereign Heterogeneous Silicon Fabric',
    subtitle: 'Hardware Independence & Uncompromised Interconnect',
    tagline: 'Unified multi-accelerator fabric across Canadian soil',
    icon: 'Cpu',
    description: 'A unified fabric that eliminates single-vendor lock-in while enforcing strict hardware-level data isolation, hardware root-of-trust, and encrypted optical backbones across sovereign Canadian territory.',
    keyInnovations: [
      {
        title: 'Silicon Agnosticism',
        description: 'Dynamic hardware abstraction layer seamlessly interconnecting NVIDIA Blackwell (B200/GB200), AMD Instinct (MI300X/MI350), and specialized custom inference ASICs into a unified 3.2Tbps RoCEv2/Infiniband fabric.',
        stat: '3.2 Tbps',
        statLabel: 'Per-Node Bi-Directional Bandwidth'
      },
      {
        title: 'Encrypted Sovereign Backbones',
        description: 'Dedicated dark fiber corridors connecting Montreal, Ottawa, Toronto, and Edmonton with MACsec Layer-2 hardware encryption and quantum-resistant key distribution (QKD) nodes.',
        stat: '0.00%',
        statLabel: 'Foreign Route Exposure'
      },
      {
        title: 'Hardware Root-of-Trust',
        description: 'Cryptographic attestation at the firmware and baseboard management controller (BMC) level, preventing unauthorized hypervisor telemetry or foreign backdoors.',
        stat: 'FIPS 140-3',
        statLabel: 'Cryptographic Module Standard'
      }
    ],
    thermodynamicsOrSpecs: [
      { label: 'Interconnect Topology', value: 'Rail-Optimized Non-Blocking Fat-Tree', sublabel: 'Sub-microsecond latency across 100k+ GPUs' },
      { label: 'Supported Accelerators', value: 'NVIDIA B200, GB200, AMD MI300X, ASICs', sublabel: 'Multi-vendor heterogeneous allocation' },
      { label: 'Storage Fabric', value: 'Parallel NVMe-oF Tier-0 (400 GB/s)', sublabel: 'Ultra-fast checkpointing for 1T+ models' },
      { label: 'Data Residency', value: '100% Domestic Canadian Jurisdiction', sublabel: 'Zero exposure to US CLOUD Act subpoena' }
    ]
  },
  {
    id: 'pillar-3',
    number: '03',
    title: 'AETHER Orchestration & Sovereign Cloud OS',
    subtitle: 'Thermodynamic Workload Scheduling & Native Compliance',
    tagline: 'AI OS balancing energy price, thermal flux, and latency',
    icon: 'Network',
    description: 'Autonomous cluster management software that continuously matches distributed training and inference workloads to fluctuating clean energy generation, thermal capacity, and regulatory air-gap tiers.',
    keyInnovations: [
      {
        title: 'Thermodynamic Job Virtualization',
        description: 'Real-time scheduler co-optimizes GPU clock speeds, immersion tank temperature deltas, and spot electricity pricing to maximize FLOPS-per-watt and minimize levelized compute cost.',
        stat: '+24%',
        statLabel: 'Effective Compute Efficiency'
      },
      {
        title: 'Compliance by Design',
        description: 'Native enforcement of Canadian PIPEDA, Directive on Automated Decision-Making, Treasury Board Secret-cleared security baselines, and defense-grade air-gapping.',
        stat: 'Protected B / Secret',
        statLabel: 'Government Workload Clearance'
      },
      {
        title: 'Fault-Tolerant Checkpointing',
        description: 'Near-instantaneous in-memory snapshotting across distributed memory pools, recovering large-scale model training runs within 45 seconds of any single-node anomaly.',
        stat: '< 45 sec',
        statLabel: 'Cluster Checkpoint Recovery'
      }
    ],
    thermodynamicsOrSpecs: [
      { label: 'Scheduling Telemetry', value: '100Hz Thermal & Power Sampling', sublabel: 'Predictive thermal throttling avoidance' },
      { label: 'Multi-Tenant Isolation', value: 'Confidential VM & Bare-Metal Enclaves', sublabel: 'Cryptographically separated client memory' },
      { label: 'API Compatibility', value: 'OpenAI, Slurm, Kubernetes, PyTorch', sublabel: 'Zero-friction code migration for researchers' },
      { label: 'Air-Gap Capability', value: 'Physical Fiber Disconnect & Diode Gate', sublabel: 'Defense & intelligence sovereign tier' }
    ]
  },
  {
    id: 'pillar-4',
    number: '04',
    title: 'Capital Engine & Scalable Growth',
    subtitle: 'Compute as a High-Yield Utility with 35% Lower TCO',
    tagline: 'Self-funding infrastructure expansion flywheel',
    icon: 'Coins',
    description: 'A capital architecture treating sovereign AI compute as critical infrastructure, unlocking institutional pension capital (CPP, CDPQ, OMERS) through long-term contracted capacity and reinvesting cash flows.',
    keyInnovations: [
      {
        title: 'Compute as High-Yield Utility',
        description: 'Replacing volatile on-demand foreign cloud pricing with multi-year domestic capacity purchase agreements (CPAs), lowering enterprise TCO by 30% to 40% compared to AWS/Azure.',
        stat: '35%–42%',
        statLabel: 'Customer TCO Savings'
      },
      {
        title: 'Self-Funding Expansion Engine',
        description: 'Reinvesting operational cash flows from commercial inference and institutional fine-tuning directly into Phase 2 and Phase 3 gigawatt hardware orders.',
        stat: '2.8x',
        statLabel: 'Capital Multiplier by Year 5'
      },
      {
        title: 'Infrastructure-Grade Project Finance',
        description: 'Structuring facilities as asset-backed real infrastructure with investment-grade power purchase agreements (PPAs), unlocking 70% debt financing at prime rates.',
        stat: '6.8%–7.4%',
        statLabel: 'Blended Cost of Capital'
      }
    ],
    thermodynamicsOrSpecs: [
      { label: 'Target Customer Payback', value: '< 14 Months on Model Training', sublabel: 'Direct migration incentive for domestic scaleups' },
      { label: 'EBITDA Margin Profile', value: '58% – 66% Operational EBITDA', sublabel: 'Driven by sub-$0.05/kWh hydro & low PUE' },
      { label: 'Contract Structure', value: 'Take-or-Pay 3- to 5-Year Capacity Deeds', sublabel: 'Predictable cash flows for infrastructure debt' },
      { label: 'Sovereign Dividend', value: 'Canadian Research Compute Grant Pool', sublabel: '10% reserved subsidized quota for universities' }
    ]
  }
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    name: 'Genesis',
    horizon: 'Years 1–2',
    targetInfrastructure: '50 MW Clean Power / 25,000 High-Density Accelerators',
    powerCapacityMW: 50,
    acceleratorCount: 25000,
    strategicMilestone: 'Establish first zero-carbon sovereign hub in Ontario/Quebec. Launch AETHER Orchestration OS.',
    capitalTargetUSD: '$420 Million',
    targetLocations: ['Beauharnois / Bécancour, QC (Hydro-Québec Direct)', 'Niagara / Clarington, ON (Nuclear / Hydro Tie-in)'],
    deliverables: [
      'Site acquisition and behind-the-meter PPA execution with Hydro-Québec / OPG',
      'Modular containerized immersion facility commissioning (140 kW/rack)',
      'Initial deployment of 25,000 NVIDIA B200 / AMD MI300X accelerators',
      'Production release of AETHER Orchestration OS v1.0 with PIPEDA compliance',
      'Anchor capacity commitments with top 5 Canadian financial institutions and Mila/Vector/Amii'
    ]
  },
  {
    phase: 'Phase 2',
    name: 'Scale',
    horizon: 'Years 3–5',
    targetInfrastructure: '350 MW Clean Power / 150,000 Accelerators',
    powerCapacityMW: 350,
    acceleratorCount: 150000,
    strategicMilestone: 'Capture 60%+ of domestic enterprise & public sector workloads. Outscale total government public compute targets.',
    capitalTargetUSD: '$2.1 Billion',
    targetLocations: ['Saguenay-Lac-Saint-Jean, QC', 'Bruce County / Darlington, ON', 'Edmonton-Genesee Clean Energy Hub, AB'],
    deliverables: [
      'Multi-hub sovereign optical mesh connecting QC, ON, and AB with sub-12ms round-trip latency',
      'Outscaling federal government public compute capacity targets by 3.5x',
      'Municipal district heating integrations heating 45,000 residential units with waste thermal energy',
      'Launch of Sovereign Heterogeneous Silicon Fabric v2 with custom ASIC acceleration',
      'Domestic enterprise repatriation program migrating 120+ Canadian scale-ups from foreign clouds'
    ]
  },
  {
    phase: 'Phase 3',
    name: 'Sovereign Grid',
    horizon: 'Years 6–10',
    targetInfrastructure: '2.5 GW Total Capacity / 1,000,000+ Accelerators',
    powerCapacityMW: 2500,
    acceleratorCount: 1000000,
    strategicMilestone: 'Global benchmark for gigawatt-scale zero-carbon AI compute. Powering frontier domestic foundation models and global sovereign export.',
    capitalTargetUSD: '$12.8 Billion',
    targetLocations: ['James Bay Hydroelectric Corridors, QC', 'Northern Ontario Clean Energy Ring', 'Churchill Falls Interconnect, NL'],
    deliverables: [
      'Dedicated Small Modular Reactor (SMR) co-located compute campuses delivering uninterrupted 2.5 GW baseload',
      'Over 1,000,000 state-of-the-art accelerators delivering 1,800+ FP16 ExaFLOPS',
      'Zero-carbon industrial symbiosis exporting thermal energy to regional hydrogen and vertical farming hubs',
      'International sovereign AI compute export agreements with allied democratic nations',
      '100% compute self-sufficiency for Canadian national security, healthcare, and economic competitiveness'
    ]
  }
];

export const ELICITATION_DOCS: Record<string, ElicitationDoc> = {
  'pitch-deck': {
    id: 'pitch-deck',
    label: 'Draft the Executive Pitch Deck for Tier-1 Investors',
    query: 'Draft a comprehensive executive investor pitch deck for AETHER Sovereign Compute Systems targeting private infrastructure capital.',
    summary: 'Institutional investment memorandum and pitch structure for Tier-1 private infrastructure funds, sovereign pension managers (CPPIB, CDPQ, OMERS, OTPP), and specialized high-performance computing syndicates.',
    executiveAbstract: 'AETHER Sovereign Compute Systems represents a rare convergence of infrastructure-grade contracted cash flows, structural sovereign tailwinds, and unprecedented AI compute demand. By solving Canada’s compute deficit through direct-connect clean power and thermodynamic density, AETHER achieves an unassailable 35% cost advantage over US hyperscalers while delivering 58%+ EBITDA margins.',
    sections: [
      {
        title: '1. Executive Summary & Investment Thesis',
        content: `• The Asset: 2.5 GW planned sovereign compute network across hydro-rich Canadian provinces, starting with a 50 MW / 25,000 accelerator Genesis cluster.
• The Market Void: Canada produces world-class AI models but exports $4.2B+ annually in cloud compute to US hyperscalers due to a severe domestic lack of high-density infrastructure.
• The Moat: Direct behind-the-meter hydroelectric and nuclear interconnects (<$0.045 CAD/kWh vs. $0.14+ foreign grid) paired with custom two-phase liquid immersion pods (<1.05 PUE at 140 kW/rack).
• Return Profile: Infrastructure equity offering 22.4% Target Project IRR, underpinned by 3- to 5-year take-or-pay capacity agreements with blue-chip enterprise and sovereign customers.`,
        callout: {
          title: 'Target Phase 1 Capital Raise',
          value: '$420M USD',
          detail: 'Consisting of $160M Sponsor Equity and $260M Green Infrastructure Debt at 6.8% coupon.'
        }
      },
      {
        title: '2. The Market Opportunity: Canadian Compute Deficit',
        content: `Canada ranks #1 per-capita in top AI talent and foundational research citations (Mila, Vector, Amii), yet ranks #19 among OECD nations in accessible high-density compute capacity. Over 85% of Canadian commercial and university AI workloads currently run in northern Virginia (AWS us-east-1) or Iowa (GCP us-central1).
This creates three critical macro catalysts:
1. Regulatory Sovereignty Mandates: Strict enforcement of Bill C-27 / AIDA, PIPEDA, and public sector data residency requires domestic compute.
2. Currency Arbitrage & Capital Flight: The Canadian dollar discount against USD creates severe billing penalties for Canadian firms paying USD cloud bills. AETHER bills in CAD with 35% lower net TCO.
3. Power Availability Crisis: US data center hubs (PJM, ERCOT, Dominion) face 6- to 8-year grid interconnect delays. Hydro-Québec and Ontario possess immediate baseload clean gigawatts adjacent to fiber corridors.`,
        tables: {
          headers: ['Metric', 'Legacy Cloud (AWS/GCP/Azure in US)', 'AETHER Sovereign (Canada)'],
          rows: [
            ['Effective Power Cost / kWh', '$0.12 – $0.18 USD ($0.16–$0.24 CAD)', '$0.038 – $0.048 CAD (Hydro-Direct)'],
            ['Design PUE', '1.35 – 1.58 (Chillers / Air)', '< 1.05 (Direct Immersion)'],
            ['Rack Density Capacity', '15 kW – 35 kW / Rack', '120 kW – 150 kW / Rack'],
            ['Data Residency & Jurisdiction', 'US CLOUD Act subject', '100% Canadian Protected B/Secret'],
            ['Client Hourly Cost / GPU Equivalent', '$3.20 – $4.50 USD', '$2.10 – $2.75 USD (CAD Pegged)']
          ]
        }
      },
      {
        title: '3. Technical & Thermodynamic Moat',
        content: `Conventional data center operators attempt to retrofit legacy 1990s air-cooled warehouses with rear-door heat exchangers, leading to catastrophic hot-spots at rack densities above 40 kW.
AETHER designs purpose-built modular container pods from the ground up:
• 140 kW per 48U Immersion Tank: Zero chillers, zero cooling towers, zero evaporative water consumption (WUE = 0.00).
• Parasitic Power Reduced by 88%: For every 100 MW of power, AETHER delivers 95.5 MW directly to silicon, versus 68–74 MW in conventional hyperscaler facilities.
• Waste Heat Monetization: 68°C hot-side effluent is contracted to regional district heating networks at $28–$35 CAD/MWh, generating an auxiliary $12M–$18M annual revenue stream per 100 MW.`,
        callout: {
          title: 'Thermodynamic Advantage',
          value: '0.042 PUE Delta',
          detail: 'Saves over 340,000 MWh of wasted cooling electricity annually per 100 MW facility.'
        }
      },
      {
        title: '4. Commercial Strategy & Unit Economics',
        content: `AETHER commercializes capacity through two primary vehicles:
1. Long-Term Capacity Purchase Agreements (CPAs): 3- to 5-year take-or-pay leases with tier-1 Canadian banks (RBC, TD, BMO), telecoms (Bell, Telus), and national healthcare networks.
2. Sovereign High-Performance Cloud: On-demand and reserved instance pricing through AETHER Orchestration OS for high-growth AI scaleups (Cohere, Tenstorrent ecosystems) and research institutes.
Financial Pro-Forma (Phase 1 Genesis – 50 MW Steady State):
• Gross Annual Revenue: $184.2M USD ($250.5M CAD)
• Cost of Energy (50 MW @ $0.044 CAD/kWh, PUE 1.04): $20.0M CAD
• O&M, Network, Security, Facility: $18.5M CAD
• Annual Operating EBITDA: $212.0M CAD (84.6% Gross Cash Flow Margin)
• Net Yield on Invested Capital: 27.8%`,
        tables: {
          headers: ['Revenue Stream', 'Genesis (50 MW)', 'Scale (350 MW)', 'Sovereign Grid (2.5 GW)'],
          rows: [
            ['Dedicated Enterprise Clusters', '$135M USD / yr', '$890M USD / yr', '$6.2B USD / yr'],
            ['On-Demand Sovereign Cloud', '$38M USD / yr', '$245M USD / yr', '$1.7B USD / yr'],
            ['District Thermal Heat Off-take', '$4.2M CAD / yr', '$28.5M CAD / yr', '$195M CAD / yr'],
            ['Projected Net Operating Income', '$142M USD / yr', '$940M USD / yr', '$6.8B USD / yr']
          ]
        }
      },
      {
        title: '5. Governance, Leadership & Strategic Board',
        content: `Built with deep institutional safeguards:
• 100% Canadian Voting Control: Structured under a dual-class share capital architecture preserving Canadian ownership thresholds under the Investment Canada Act (ICA).
• National Advisory Council: Chaired by veterans of Mila, Canadian National Defence cyber commands, and former provincial utility executives.
• Air-Gapped Security Architecture: Independently audited to CSE Protected B, ISO 27001, and SOC2 Type II standards.`
      }
    ]
  },
  'cooling-blueprint': {
    id: 'cooling-blueprint',
    label: 'Detail the Technical Blueprint for Liquid Immersion Cooling',
    query: 'Provide a detailed engineering specification for AETHER\'s liquid immersion cooling and clean energy micro-grid architecture.',
    summary: 'Comprehensive engineering specification covering two-phase and single-phase dielectric fluid mechanics, CDU thermal loops, 140kW/rack density, waste heat extraction, and microgrid electrical single-line topology.',
    executiveAbstract: 'This technical blueprint outlines the thermodynamics, fluid mechanics, electrical distribution, and control systems of AETHER’s modular immersion pod (AETHER-POD-140). Designed to achieve a measured PUE of 1.038 under continuous 100% accelerator duty cycle, this architecture completely eliminates mechanical refrigeration compressors.',
    sections: [
      {
        title: '1. Thermodynamic Architecture & Primary Fluid Loop',
        content: `The AETHER-POD-140 is engineered around a closed-loop dielectric liquid immersion chassis.
• Working Fluid: Synthetic polyalphaolefin (PAO) hydrocarbon dielectric fluid engineered for high dielectric breakdown (>50 kV at 2.5mm gap), low kinetic viscosity (5.2 cSt at 40°C), and zero global warming potential (GWP = 0).
• Immersion Tank Geometry: 48U vertical orientation with bottom-to-top laminar fluid sweep. Inflow temperature calibrated to 38°C; effluent outflow temperature reaches 68°C at 100% TDP.
• Flow Rate Dynamics: 2.1 liters per minute per kilowatt (294 LPM per 140kW tank). Variable-speed mag-drive dual-redundant pumps (N+1) operating at 91% hydraulic efficiency.
• Micro-Channel Cold Plates: Hybrid direct-to-chip cold plates coupled with immersion fluid circulation for primary accelerator dies (B200 / MI300X) experiencing heat fluxes up to 125 W/cm².`,
        callout: {
          title: 'Hydraulic Efficiency',
          value: 'ΔT = 30.2°C',
          detail: 'High exit temperature enables direct district heating without mechanical heat pumps.'
        }
      },
      {
        title: '2. Secondary Loop & District Heat Exchanger (CDU)',
        content: `Each pod cluster (8 tanks = 1.12 MW compute block) connects to a centralized Coolant Distribution Unit (CDU):
• Plate Heat Exchanger (PHE): 316L stainless steel counter-flow brazed plates with 0.6mm corrugation gap, achieving an approach temperature delta of less than 2.5°C.
• Secondary Loop Medium: Deionized treated water with corrosion inhibitors, circulating at 65°C return to the regional district heating intake.
• Dry Cooler / Adiabatic Trim Loop: Used strictly during shoulder seasons when district heat demand is low. Variable-speed ECM fans operate only when ambient wet-bulb temperatures exceed 26°C.
• Heat Extraction Efficacy: 94.6% of gross electrical input converted directly to usable thermal output.`,
        tables: {
          headers: ['Parameter', 'Primary Dielectric Loop', 'Secondary Water Loop', 'District Heat Network'],
          rows: [
            ['Fluid Type', 'Synthetic Hydrocarbon Fluid', 'Treated Demineralized Water', 'Municipal Glycol / Water'],
            ['Supply Temperature', '38.0°C (100.4°F)', '41.5°C (106.7°F)', '48.0°C (118.4°F)'],
            ['Return Temperature', '68.2°C (154.8°F)', '65.5°C (149.9°F)', '62.0°C (143.6°F)'],
            ['Operating Pressure', '1.8 – 2.4 bar', '3.5 – 4.2 bar', '6.0 – 8.5 bar'],
            ['Heat Transfer Coeff', '1,450 W/m²·K', '4,200 W/m²·K', '3,800 W/m²·K']
          ]
        }
      },
      {
        title: '3. Electrical Micro-Grid Topology & Behind-the-Meter Interconnect',
        content: `AETHER bypasses regional transmission queues by establishing direct behind-the-meter (BTM) interconnects at 120kV / 230kV substation buses:
• Dual-Feed Substation: Dedicated dual-radial feeders from adjacent hydroelectric dam switchyard with automated static transfer switches (STS) executing sub-4ms transfer.
• Medium-to-Low Voltage Transformation: 25kV to 415V/240V dry-type transformers located directly adjacent to containerized pods, eliminating low-voltage busway line losses.
• 48V DC Native Bus Architecture: Eliminates internal server power supply unit (PSU) double conversions. Direct 415V AC to 48V DC centralized rectifiers (98.4% efficiency) delivering direct power to accelerator backplanes.
• Micro-Grid Controller: Real-time frequency monitoring with automated load-curtailment response capabilities (participating in Hydro-Québec / IESO spinning reserve markets for supplemental revenue).`,
        callout: {
          title: 'Power Path Efficiency',
          value: '96.2% Wall-to-Silicon',
          detail: 'Elimination of AC/DC double conversions saves 5.8% gross electricity.'
        }
      },
      {
        title: '4. Containment, Safety & Environmental Integrity',
        content: `• Environmental Safety: The selected dielectric fluid is non-halogenated, fully biodegradable (OECD 301B >65% in 28 days), and classified non-hazardous under Canadian Environmental Protection Act (CEPA).
• Fire Suppression: Integrated dual-stage Novec 1230 gas flooding system paired with dielectric fluid inerting. Flash point of fluid exceeds 195°C (auto-ignition >350°C).
• Acoustic Attenuation: Sound pressure levels inside pod room maintained below 52 dBA (compared to 90+ dBA in conventional fan-cooled server rooms), drastically enhancing operational safety.`
      }
    ]
  },
  'playbook-90day': {
    id: 'playbook-90day',
    label: 'Create a 90-Day Execution Playbook for Phase 1',
    query: 'Create a step-by-step 90-day operational playbook to launch Phase 1 of AETHER Sovereign Compute Systems.',
    summary: 'Granular, milestone-driven execution cadence for days 1 through 90 across four parallel workstreams: Land & Power, Silicon Procurement, Modular EPC, and Customer Pre-commitments.',
    executiveAbstract: 'The Phase 1 Genesis 90-Day Playbook translates AETHER’s unconstrained velocity philosophy into tactical weekly deliverables. It secures 50 MW of behind-the-meter hydro capacity, locks allocations for 25,000 accelerators, breaks ground on modular pod fabrication, and signs anchor domestic capacity pre-commitments.',
    sections: [
      {
        title: 'Workstream Overview & Guiding Principles',
        content: `Phase 1 focuses on speed to initial light-up: 10 MW pilot cluster operational within 9 months, scaling to full 50 MW by month 18.
The 90-day window operates across four simultaneous tracks:
1. Track A: Power Purchase Agreement (PPA) & Site Control (Hydro-Québec / Ontario)
2. Track B: Silicon Allocation & Supply Chain Binding (NVIDIA / AMD / Supermicro / Celestica)
3. Track C: Modular Pod Engineering & EPC Contractor Mobilization
4. Track D: Enterprise Anchor Consortium & Research Grant Program`,
        callout: {
          title: 'Day 90 Critical Gate',
          value: '100% Shovel-Ready',
          detail: 'Signed 50 MW PPA, locked silicon delivery slot, 40% capacity pre-committed.'
        }
      },
      {
        title: 'Days 1–30: Site Securitization & Power Interconnect Lock',
        content: `• Day 1–7: Formalize option agreement on 25-acre industrial parcel in Bécancour / Beauharnois, QC with existing 120kV dual-circuit substation.
• Day 8–15: Execute Memorandum of Understanding (MOU) with Hydro-Québec for 50 MW dedicated clean baseload under Industrial L-Rate tariff ($0.044 CAD/kWh).
• Day 16–22: Initiate Phase 1 Environmental Site Assessment (ESA) and municipal zoning confirmation with regional MRC.
• Day 23–30: Finalize dark-fiber right-of-way contracts with Bell Business Markets and Telus for redundant 400Gbps low-latency routes to Montreal / Toronto exchanges.`,
        tables: {
          headers: ['Deliverable', 'Owner', 'Completion Target', 'Validation Standard'],
          rows: [
            ['Site Option Agreement', 'Chief Real Estate Officer', 'Day 10', 'Executed 25-Acre Lease Option'],
            ['Utility PPA Term Sheet', 'Head of Power & Grid', 'Day 20', 'Signed 50 MW Allocation with Hydro'],
            ['Geotechnical & Environmental', 'Lead Civil Engineer', 'Day 28', 'Phase 1 ESA Clean Sign-off'],
            ['Dark Fiber Redundancy MOU', 'VP Infrastructure', 'Day 30', 'Two Disparate Physical Fiber Paths']
          ]
        }
      },
      {
        title: 'Days 31–60: Silicon Binding & Modular Pod EPC Contracting',
        content: `• Day 31–38: Issue Letters of Intent (LOIs) and deposits for 25,000 accelerator units (staged 5,000 pilot + 20,000 scale-out) with tier-1 ODM/OEM partners (Celestica, Supermicro, Foxconn).
• Day 39–45: Contract Canadian modular fabrication partner for forty (40) AETHER-POD-140 custom container enclosures.
• Day 46–52: Lock long-lead dielectric fluid procurement (180,000 liters of synthetic hydrocarbon dielectric) with Canadian specialty lubricant refiner.
• Day 53–60: Finalize design of primary Coolant Distribution Units (CDUs) with plate heat exchanger manufacturer. Complete full CFD (Computational Fluid Dynamics) thermal simulations.`,
        callout: {
          title: 'Supply Chain Defense',
          value: 'Domestic Assembly',
          detail: 'Partnering with Canadian electronics manufacturers (e.g. Celestica) preserves domestic content.'
        }
      },
      {
        title: 'Days 61–90: Customer Pre-Commitments & Orchestration OS Launch',
        content: `• Day 61–70: Secure first $60M CAD in non-binding Capacity Pre-Commitment Agreements from Canadian enterprise anchors (Tier-1 banks, insurance, AI unicorns).
• Day 71–80: Establish Canadian Academic Compute Allocation Board in partnership with Mila, Vector Institute, and Amii, allocating 10% of Genesis compute at subsidized rates.
• Day 81–86: Deploy AETHER Orchestration OS v0.9 on pre-production hardware testbed; validate Slurm/Kubernetes job scheduling with simulated dynamic energy pricing.
• Day 87–90: Host Sovereign Compute Syndicate closing: finalize $160M Series A equity tranche and execute $260M project debt facility. Hold official groundbreaking in Quebec.`,
        tables: {
          headers: ['Milestone', 'Target Revenue / KPI', 'Status Metric'],
          rows: [
            ['Enterprise Capacity Pre-Sales', '$60M+ Contracted Value', '3 Tier-1 Bank Letters of Intent'],
            ['Academic Allocation Pool', '2,500 Accelerators Reserved', 'MOU signed with Canadian AI Institutes'],
            ['Orchestration OS Benchmark', '< 30ms Scheduling Latency', 'Successful 1,000-Node Simulated Run'],
            ['Groundbreaking Ceremony', 'Full Civil Contractor Mobilization', 'Earthwork Equipment On-Site']
          ]
        }
      }
    ]
  }
};

export const DEFAULT_SIMULATOR_PARAMS: SimulatorParams = {
  powerCapacityMW: 50,
  rackDensityKW: 140,
  pue: 1.038,
  electricityRateCAD: 0.044, // CAD per kWh direct-connect hydro
  heatReuseRateCAD: 32.0, // CAD per MWh thermal
  heatReusePercentage: 75, // 75% of waste heat exported to district network
  hyperscalerHourlyRateUSD: 3.60,
  aetherHourlyRateUSD: 2.34, // 35% lower TCO
  acceleratorType: 'mixed',
  siliconMix: [
    { name: 'NVIDIA Blackwell B200', tdpWatts: 1000, fp16Flops: 4500, costPerUnit: 35000, share: 50 },
    { name: 'NVIDIA GB200 NVL72', tdpWatts: 1200, fp16Flops: 5000, costPerUnit: 42000, share: 25 },
    { name: 'AMD Instinct MI300X', tdpWatts: 750, fp16Flops: 2600, costPerUnit: 22000, share: 15 },
    { name: 'Custom Canadian ASIC', tdpWatts: 500, fp16Flops: 3200, costPerUnit: 16000, share: 10 }
  ],
  capexPerMWCAD: 7.2, // $7.2M CAD per MW turnkey immersion facility
  utilizationRate: 0.88
};

export function calculateSimulation(params: SimulatorParams): SimulatorResults {
  const USD_TO_CAD = 1.36;
  const hoursPerYear = 8760;

  // Power breakdown with safe physical bounds
  const totalPowerMW = Math.max(0.1, Number.isFinite(params.powerCapacityMW) ? params.powerCapacityMW : 50);
  const safePue = Math.max(1.01, Number.isFinite(params.pue) ? params.pue : 1.038);
  const safeRackDensityKW = Math.max(1, Number.isFinite(params.rackDensityKW) ? params.rackDensityKW : 140);
  const itPowerMW = totalPowerMW / safePue;
  const coolingPowerMW = Math.max(0, totalPowerMW - itPowerMW);

  // Racks calculation: based on itPowerMW and rackDensityKW
  const itPowerKW = itPowerMW * 1000;
  const totalRacks = Math.max(1, Math.round(itPowerKW / safeRackDensityKW));

  // Silicon weighted parameters (normalized even if shares do not sum strictly to 100)
  const totalShare = params.siliconMix.reduce((acc, item) => acc + Math.max(0, item.share), 0);
  const weightedTdpWatts =
    totalShare > 0
      ? params.siliconMix.reduce((acc, item) => acc + item.tdpWatts * (Math.max(0, item.share) / totalShare), 0)
      : 1000;
  const weightedFp16Tflops =
    totalShare > 0
      ? params.siliconMix.reduce((acc, item) => acc + item.fp16Flops * (Math.max(0, item.share) / totalShare), 0)
      : 3500;
  const weightedChipCostUSD =
    totalShare > 0
      ? params.siliconMix.reduce((acc, item) => acc + item.costPerUnit * (Math.max(0, item.share) / totalShare), 0)
      : 30000;

  // Total accelerators powered by IT load (with ~18% system overhead for CPUs, memory, optics)
  const netAcceleratorPowerKW = itPowerKW * 0.82;
  const totalAccelerators = Math.max(1, Math.round((netAcceleratorPowerKW * 1000) / Math.max(100, weightedTdpWatts)));

  // FP16 Exaflops = (totalAccelerators * weightedFp16Tflops) / 1,000,000
  const totalFP16Exaflops = Number(((totalAccelerators * weightedFp16Tflops) / 1000000).toFixed(2));

  // Energy
  const totalAnnualEnergyMWh = totalPowerMW * hoursPerYear;
  // Conventional baseline at 1.58 PUE for the same IT load
  const conventionalPowerMW = itPowerMW * 1.58;
  const conventionalEnergyMWh = conventionalPowerMW * hoursPerYear;
  const annualEnergySavedMWh = Math.max(0, conventionalEnergyMWh - totalAnnualEnergyMWh);

  // Carbon savings: Grid emission intensity difference
  // Legacy US coal/gas grid average: ~0.385 MT CO2e / MWh
  // Canadian Hydro/Nuclear microgrid: ~0.006 MT CO2e / MWh
  const annualCarbonSavedMT = Math.max(
    0,
    Math.round((conventionalEnergyMWh * 0.385) - (totalAnnualEnergyMWh * 0.006))
  );

  // Heat Reuse Revenue
  // Thermal power available: ~92% of gross power
  const thermalPowerMW = totalPowerMW * 0.92;
  const clampedHeatPct = Math.min(100, Math.max(0, params.heatReusePercentage));
  const thermalEnergyMWh = thermalPowerMW * hoursPerYear * (clampedHeatPct / 100);
  const annualDistrictHeatRevenueCAD = Math.max(0, Math.round(thermalEnergyMWh * Math.max(0, params.heatReuseRateCAD)));

  // Customer compute revenue
  const clampedUtilization = Math.min(1, Math.max(0, params.utilizationRate));
  const effectiveHours = hoursPerYear * clampedUtilization;
  const aetherAnnualUSD = totalAccelerators * effectiveHours * Math.max(0, params.aetherHourlyRateUSD);
  const annualAetherRevenueCAD = Math.round(aetherAnnualUSD * USD_TO_CAD + annualDistrictHeatRevenueCAD);

  // OPEX
  const electricityCostCAD = (totalAnnualEnergyMWh * 1000) * Math.max(0, params.electricityRateCAD);
  const facilityOpsCAD = totalPowerMW * 165000; // CAD per MW annual maintenance, security, staffing
  const networkAndSoftwareCAD = totalAccelerators * 240 * USD_TO_CAD; // Fabric, transit, OS license
  const annualOpexCAD = Math.round(electricityCostCAD + facilityOpsCAD + networkAndSoftwareCAD);

  // NOI & EBITDA
  const annualNOICAD = Math.max(0, annualAetherRevenueCAD - annualOpexCAD);
  const ebitdaMargin =
    annualAetherRevenueCAD > 0
      ? Number(((annualNOICAD / annualAetherRevenueCAD) * 100).toFixed(1))
      : 0;

  // CAPEX & Payback
  const facilityCapexCAD = totalPowerMW * Math.max(0, params.capexPerMWCAD) * 1000000;
  const siliconCapexCAD = totalAccelerators * weightedChipCostUSD * USD_TO_CAD;
  const totalCapexCAD = Math.round(facilityCapexCAD + siliconCapexCAD);
  const paybackPeriodYears =
    annualNOICAD > 0
      ? Number((totalCapexCAD / annualNOICAD).toFixed(2))
      : 99.99;

  // Hyperscaler Comparison
  const hyperscalerAnnualUSD = totalAccelerators * effectiveHours * Math.max(0, params.hyperscalerHourlyRateUSD);
  const hyperscalerCustomerAnnualCostCAD = Math.round(hyperscalerAnnualUSD * USD_TO_CAD);
  const aetherCustomerAnnualCostCAD = Math.round(aetherAnnualUSD * USD_TO_CAD);
  const clientAnnualTcoSavingsCAD = Math.max(0, hyperscalerCustomerAnnualCostCAD - aetherCustomerAnnualCostCAD);
  const clientTcoSavingsPercent =
    hyperscalerCustomerAnnualCostCAD > 0
      ? Number(((clientAnnualTcoSavingsCAD / hyperscalerCustomerAnnualCostCAD) * 100).toFixed(1))
      : 0;

  return {
    totalRacks,
    totalAccelerators,
    totalFP16Exaflops,
    itPowerMW: Number(itPowerMW.toFixed(2)),
    coolingPowerMW: Number(coolingPowerMW.toFixed(2)),
    totalAnnualEnergyMWh: Math.round(totalAnnualEnergyMWh),
    conventionalEnergyMWh: Math.round(conventionalEnergyMWh),
    annualEnergySavedMWh: Math.round(annualEnergySavedMWh),
    annualCarbonSavedMT,
    annualDistrictHeatRevenueCAD,
    annualAetherRevenueCAD,
    annualOpexCAD,
    annualNOICAD,
    ebitdaMargin,
    totalCapexCAD,
    paybackPeriodYears,
    hyperscalerCustomerAnnualCostCAD,
    aetherCustomerAnnualCostCAD,
    clientAnnualTcoSavingsCAD,
    clientTcoSavingsPercent
  };
}
