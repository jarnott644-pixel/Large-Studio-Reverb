export interface BinderDocument {
  id: string;
  binderNumber: number;
  binderName: string;
  docNumber: string;
  title: string;
  category: 'LEGAL' | 'FINANCIAL' | 'REGULATORY' | 'TECHNICAL' | 'BRAND';
  status: 'FILED_AND_LOCKED' | 'RATIFIED' | 'EXECUTED';
  dateFiled: string;
  effectiveDate: string;
  signatories: string[];
  summary: string;
  content: string;
  keyCovenants?: string[];
  tables?: {
    headers: string[];
    rows: string[][];
  };
}

export interface BinderSection {
  binderNumber: number;
  romanNumeral: string;
  title: string;
  description: string;
  leadOfficer: string;
  documents: BinderDocument[];
}

export const CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE = {
  header: "CONFIDENTIAL COMMITMENT NOTICE & ALLOCATION CONFIRMATION",
  to: "CPP Investments (CPPIB) — Infrastructure & Energy Transition Group",
  from: "AETHER Sovereign Compute Systems Treasury & Governance Committee",
  date: "September 17, 2026",
  subject: "Formal Confirmation of $73,530,000 CAD Tranche 1 Allocation",
  allocationAmountCAD: 73530000.0,
  preMoneyValuationCapCAD: 1200000000.0,
  facility: "Series A Tranche 1 Accordion Facility ($250M Cap)",
  securityType: "Preferred Class A Convertible Sovereign Infrastructure Shares",
  conversionDiscount: "15% upon Series B Qualified Infrastructure Financing",
  liquidationPreference: "1.0x Non-Participating Preferred",
  boardRepresentation: "CPPIB is granted one (1) voting seat on the Board of Directors of AETHER Sovereign Compute Systems.",
  informationRights: "Real-time telemetry feed access to facility Power Usage Effectiveness (PUE) and monthly financial reporting.",
  antiDilution: "Standard weighted-average anti-dilution protection.",
  escrowWireDate: "September 22, 2026, by 15:00 EDT",
  releaseDate: "September 23, 2026 (Concurrent with Phase 1 Hardware Equipment Delivery locks)",
  signatories: {
    founder: "Joshua William Arnott, Founder & Lead Architect, AETHER Sovereign Compute Systems",
    investor: "Investment Committee Representative, CPP Investments (CPPIB)"
  },
  archiveStatus: {
    status: "ALL SYSTEMS FILED & LOCKED",
    timestamp: "September 17, 2026 - 04:06 AM EDT",
    location: "LONDON, ONTARIO, CANADA",
    signature: "[EXECUTED BY AETHER MULTI-AGENT MATRIX]"
  }
};

export const STATUTORY_COMPLIANCE_BINDINGS = [
  {
    act: "Accessible Canada Act (ACA)",
    scope: "Federal Accessibility Sovereignty",
    guardrail: "IAO Committee, CAO Veto Power, Automated Public Feedback Loop",
    jurisdiction: "Federal (Canada)",
    complianceStatus: "MANDATED_AUDITED"
  },
  {
    act: "AODA (Ontario)",
    scope: "Provincial Standards (Physical & Digital)",
    guardrail: "IASR Universal Workstation & Facility Access Mandates",
    jurisdiction: "Ontario",
    complianceStatus: "MANDATED_AUDITED"
  },
  {
    act: "PIPEDA",
    scope: "Domestic Privacy & Data Protection",
    guardrail: "Zero-Egress Hardware Enclaves, Local Cryptographic Key Escrow",
    jurisdiction: "Federal (Canada)",
    complianceStatus: "CERTIFIED"
  },
  {
    act: "PHIPA (Healthcare)",
    scope: "Personal Health Info (Provincial)",
    guardrail: "Air-gapped Diagnostic Training Enclaves with Zero Off-Site Transit",
    jurisdiction: "Ontario / Provincial",
    complianceStatus: "CERTIFIED"
  },
  {
    act: "Protected B / Secret",
    scope: "Federal Defense & Security Workloads",
    guardrail: "Biometric Perimeter Security, Canadian-Cleared SRE Personnel",
    jurisdiction: "Federal (Treasury Board Secretariat)",
    complianceStatus: "AUDITED_COMPLIANT"
  }
];

export const CORPORATE_BINDERS: BinderSection[] = [
  {
    binderNumber: 1,
    romanNumeral: "BINDER I",
    title: "CORPORATE GOVERNANCE, LEGAL & INVESTMENT AGREEMENTS",
    description: "Foundational sovereign corporate charters, IAO accessibility governance, syndicate accords, and institutional rights agreements.",
    leadOfficer: "Chief Legal Officer & General Counsel",
    documents: [
      {
        id: "doc-1-1",
        binderNumber: 1,
        binderName: "CORPORATE GOVERNANCE, LEGAL & INVESTMENT AGREEMENTS",
        docNumber: "Doc 1.1",
        title: "Certificate of Incorporation & Corporate Structure",
        category: "LEGAL",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-15",
        effectiveDate: "2026-09-15",
        signatories: ["Joshua William Arnott (Founder)", "Corporations Canada Registrar"],
        summary: "Federal Canada Business Corporations Act (CBCA) incorporation establishing AETHER Sovereign Compute Systems Inc. with headquarters in London, Ontario and dual operational corridors in Montréal and Edmonton.",
        content: `AETHER Sovereign Compute Systems Inc. is duly incorporated under the Canada Business Corporations Act (CBCA Corporation #1682914-0).

1. CORPORATE STRUCTURE & SHARE CAPITAL
- Authorized capital consists of an unlimited number of Class A Common Voting Shares and 50,000,000 Preferred Class A Convertible Sovereign Infrastructure Shares.
- Sovereign Golden Share: Entrenched covenant requiring 100% domestic Canadian data sovereignty and board majority composed of Canadian citizens residing in Canada.

2. REGISTERED OFFICES & INFRASTRUCTURE HUBS
- Primary Corporate & Engineering Headquarters: London, Ontario, Canada.
- Eastern Sovereign Compute Corridor: Beauharnois & Bécancour, Québec (Direct Hydro-Québec 735 kV interconnect).
- Western AI Corridor: Edmonton / Strathcona County, Alberta (Direct zero-carbon nuclear and industrial co-gen).`,
        keyCovenants: [
          "Mandatory domestic Canadian data residency",
          "Golden Share sovereign override against hostile foreign acquisition",
          "Permanent commitment to zero-carbon energy interconnection"
        ]
      },
      {
        id: "doc-1-2",
        binderNumber: 1,
        binderName: "CORPORATE GOVERNANCE, LEGAL & INVESTMENT AGREEMENTS",
        docNumber: "Doc 1.2",
        title: "Internal Accessibility Organization (IAO) Charter",
        category: "LEGAL",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-16",
        effectiveDate: "2026-09-17",
        signatories: ["Joshua William Arnott (Lead Architect)", "Chief Accessibility Officer"],
        summary: "Charter establishing the Internal Accessibility Organization (IAO) granting absolute binding veto power over physical datacenter ergonomics, digital console accessibility, and neurodivergent operator accommodations under the Accessible Canada Act.",
        content: `This Charter establishes the Internal Accessibility Organization (IAO) as an autonomous constitutional body within AETHER Sovereign Compute Systems Inc.

1. MANDATE UNDER THE ACCESSIBLE CANADA ACT (ACA) & AODA
- The IAO oversees universal design compliance across all 4 core pillars: Physical Pod Facilities, Developer Web Consoles, Neurodivergent Control Rooms, and Public Feedback Systems.
- Chief Accessibility Officer (CAO) holds direct reporting authority to the Board of Directors with statutory veto power over any datacenter deployment that fails universal barrier-free standards.

2. PHYSICAL ERGONOMICS & CONTROL ROOM STANDARDS
- All liquid immersion maintenance bays feature motorized height-adjustable crane hoists (1.2m to 2.4m range) operable by technicians of all physical mobilities.
- Tactile high-contrast emergency fluid isolation valves with secondary sensory LED beacons and haptic physical interlocks.`,
        keyCovenants: [
          "Statutory CAO Veto Power over physical and digital releases",
          "Full compliance with ACA (Federal) and AODA Integrated Accessibility Standards (Ontario)",
          "Mandatory barrier-free physical datacenter maintenance access"
        ]
      },
      {
        id: "doc-1-3",
        binderNumber: 1,
        binderName: "CORPORATE GOVERNANCE, LEGAL & INVESTMENT AGREEMENTS",
        docNumber: "Doc 1.3",
        title: "$250M CAD Tranche 1 Accordion Syndicate Accord",
        category: "LEGAL",
        status: "EXECUTED",
        dateFiled: "2026-09-17",
        effectiveDate: "2026-09-17",
        signatories: [
          "Joshua William Arnott (Founder)",
          "CPP Investments",
          "CDPQ (Caisse)",
          "Brookfield Infrastructure",
          "Ontario Teachers' (OTPP)",
          "Northland Power",
          "ARC Financial Corp"
        ],
        summary: "Master syndicate accord binding 6 Tier-1 institutional investors across the $150M Base Pro-Rata Cap and $250M Upsized Accordion Facility against $340M in gross demand.",
        content: `Master Syndicate Accord governing Tranche 1 equity and sovereign infrastructure debentures for Phase 1 (50 MW Genesis Cluster).

1. TOTAL DEMAND & PRORATION METHODOLOGY
- Aggregate Binding Demand: $340,000,000.00 CAD
- Base Pro-Rata Cap: $150,000,000.00 CAD (44.12% proration, 2.27x oversubscribed)
- Upsized Accordion Facility: $250,000,000.00 CAD (73.53% proration, 1.36x oversubscribed)

2. CAPITAL CALL & ESCROW MILESTONES
- Initial 20% Deposit Escrow: $112,000,000 CAD wired directly to NVIDIA OEM Integrator for 25,000 compute units (PO-001).
- Coolant Logistics Escrow: $8,325,000 CAD wired to Engineered Dielectric Fluids Inc. for 450,000 Liters (PO-002).`,
        tables: {
          headers: ["Investor", "Demand ($M)", "Base Pro-Rata ($150M)", "Accordion ($250M)", "Prorata %"],
          rows: [
            ["CPPIB", "$100.0M", "$44.12M", "$73.53M", "29.41%"],
            ["CDPQ (Caisse)", "$60.0M", "$26.47M", "$44.12M", "17.65%"],
            ["Brookfield Infrastructure", "$75.0M", "$33.09M", "$55.15M", "22.06%"],
            ["Ontario Teachers' (OTPP)", "$50.0M", "$22.06M", "$36.76M", "14.71%"],
            ["Northland Power", "$30.0M", "$13.24M", "$22.06M", "8.82%"],
            ["ARC Financial Corp", "$25.0M", "$11.03M", "$18.38M", "7.35%"],
            ["TOTAL", "$340.0M", "$150.00M", "$250.00M", "100.00%"]
          ]
        }
      },
      {
        id: "doc-1-4",
        binderNumber: 1,
        binderName: "CORPORATE GOVERNANCE, LEGAL & INVESTMENT AGREEMENTS",
        docNumber: "Doc 1.4",
        title: "CPPIB Lead Investment Commitment Notice & Rights Agreement",
        category: "LEGAL",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-17",
        effectiveDate: "2026-09-17",
        signatories: ["Joshua William Arnott (Lead Architect)", "CPPIB Investment Committee"],
        summary: "Formal bilateral commitment notice executing CPPIB's lead allocation of $73,530,000 CAD under the $250M Accordion Facility with 1 Board Seat and real-time PUE telemetry rights.",
        content: `CONFIDENTIAL COMMITMENT NOTICE & ALLOCATION CONFIRMATION

TO: CPP Investments (CPPIB) — Infrastructure & Energy Transition Group
FROM: AETHER Sovereign Compute Systems Treasury & Governance Committee
DATE: September 17, 2026
SUBJECT: Formal Confirmation of $73,530,000 CAD Tranche 1 Allocation

AETHER Sovereign Compute Systems hereby formally confirms the final allocation of SEVENTY-THREE MILLION FIVE HUNDRED THIRTY THOUSAND DOLLARS CAD ($73,530,000.00 CAD) under the Series A Tranche 1 Accordion Facility.

1. TRANSACTION TERMS
- Security Type: Preferred Class A Convertible Sovereign Infrastructure Shares
- Pre-Money Valuation Cap: $1,200,000,000.00 CAD
- Pro-Rata Allocation: $73,530,000.00 CAD
- Conversion Discount: 15% upon Series B Qualified Infrastructure Financing
- Liquidation Preference: 1.0x Non-Participating Preferred

2. GOVERNANCE & RIGHTS
- Board Representation: CPPIB is granted one (1) voting seat on the Board of Directors of AETHER Sovereign Compute Systems.
- Information Rights: Real-time telemetry feed access to facility Power Usage Effectiveness (PUE) and monthly financial reporting.
- Anti-Dilution: Standard weighted-average anti-dilution protection.

3. CLOSING MECHANICS
- Escrow Wire Date: September 22, 2026, by 15:00 EDT
- Release Date: September 23, 2026 (Concurrent with Phase 1 Hardware Equipment Delivery locks)

ACCEPTED AND AGREED:
Joshua William Arnott (Founder & Lead Architect) | Investment Committee Representative (CPPIB)`,
        keyCovenants: [
          "Pre-Money Valuation Cap: $1,200,000,000.00 CAD",
          "1 Voting Board Seat for CPPIB",
          "Real-time facility PUE telemetry stream directly to CPPIB ESG team",
          "Closing escrow lock: September 22, 2026"
        ]
      }
    ]
  },
  {
    binderNumber: 2,
    romanNumeral: "BINDER II",
    title: "FINANCIAL MODELS, PRICING & TAX FILINGS",
    description: "10-year pro forma cash flow models, domestic compute wholesale tariff matrices, capital call drawdown schedules, and Clean Tech ITC CRA tax filings.",
    leadOfficer: "Chief Financial Officer & Head of Treasury",
    documents: [
      {
        id: "doc-2-1",
        binderNumber: 2,
        binderName: "FINANCIAL MODELS, PRICING & TAX FILINGS",
        docNumber: "Doc 2.1",
        title: "AETHER 10-Year Master Pro Forma Financial Model",
        category: "FINANCIAL",
        status: "RATIFIED",
        dateFiled: "2026-09-16",
        effectiveDate: "2026-09-17",
        signatories: ["Chief Financial Officer", "External Auditor (PwC Canada)"],
        summary: "Detailed 10-year financial model tracking EBITDA margins, debt service coverage ratio (DSCR > 2.8x), and capital compounding across 50 MW to 2.5 GW expansion.",
        content: `Master Pro Forma Financial Model spanning 2026 through 2036.

1. UNIT ECONOMICS SUMMARY
- All-in Power Cost: $0.045 CAD/kWh (Hydro-Québec L-Tariff & Bruce Nuclear direct bilateral PPA).
- Heat Recovery Revenue: $28.00 CAD/MWh thermal exported to municipal district heating networks.
- GPU Utilization Target: 88% weighted continuous load.
- EBITDA Margin at Steady State (Phase 1): 64.2%.

2. FINANCIAL COVENANTS & DELEVERAGING
- Minimum Debt Service Coverage Ratio (DSCR): 2.40x.
- Project IRR (Unlevered): 21.4%.
- Equity IRR (Levered with 60% green debentures): 29.8%.`,
        tables: {
          headers: ["Metric", "Phase 1 (50 MW)", "Phase 2 (250 MW)", "Phase 3 (1.0 GW)", "Phase 4 (2.5 GW)"],
          rows: [
            ["Accelerators", "25,000", "125,000", "500,000", "1,250,000"],
            ["Total CapEx ($M CAD)", "$325.0M", "$1,500.0M", "$5,800.0M", "$14,000.0M"],
            ["Annual Gross Revenue ($M)", "$188.4M", "$942.0M", "$3,768.0M", "$9,420.0M"],
            ["District Heat Rev ($M)", "$8.2M", "$41.0M", "$164.0M", "$410.0M"],
            ["Annual EBITDA ($M)", "$121.0M", "$612.0M", "$2,480.0M", "$6,220.0M"]
          ]
        }
      },
      {
        id: "doc-2-2",
        binderNumber: 2,
        binderName: "FINANCIAL MODELS, PRICING & TAX FILINGS",
        docNumber: "Doc 2.2",
        title: "Domestic Enterprise Pricing Schedule (Tiers 1–3)",
        category: "FINANCIAL",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-16",
        effectiveDate: "2026-10-01",
        signatories: ["Chief Commercial Officer"],
        summary: "Published sovereign wholesale compute pricing schedules offering Canadian enterprises a 35% discount against US hyperscaler landed costs with 0% currency exchange risk.",
        content: `Domestic Canadian Enterprise Wholesale Pricing Schedule (Effective Q4 2026).

1. PRICING TIERS
- Tier 1 (National Security, Federal AI, Crown Corps): $1.95 USD / $2.65 CAD per GPU-hr equivalent (100% dedicated hardware enclave).
- Tier 2 (Canadian Enterprise & Financial Institutions): $2.25 USD / $3.05 CAD per GPU-hr equivalent (multi-tenant zero-egress slice).
- Tier 3 (Academic & Research Consortia - CIFAR/Mila/Vector): $1.45 USD / $1.98 CAD per GPU-hr subsidized non-preemptible rate.

2. VALUE PROPOSITION VS US HYPERSCALERS
- US Landed GPU-hr Cost: $3.80 - $4.50 USD ($5.15 - $6.10 CAD).
- AETHER Advantage: 35-48% net operational cost savings with zero exposure to USD/CAD currency volatility.`,
        keyCovenants: [
          "Fixed Canadian Dollar billing with zero currency conversion friction",
          "Includes free liquid heat credit offset for qualified municipal anchors",
          "Zero egress fees for all domestic intra-provincial data transit"
        ]
      },
      {
        id: "doc-2-3",
        binderNumber: 2,
        binderName: "FINANCIAL MODELS, PRICING & TAX FILINGS",
        docNumber: "Doc 2.3",
        title: "Phase 1 ($150M / $250M) Capital Drawdown Notice",
        category: "FINANCIAL",
        status: "EXECUTED",
        dateFiled: "2026-09-17",
        effectiveDate: "2026-09-22",
        signatories: ["Treasurer", "Joshua William Arnott (Lead Architect)"],
        summary: "Capital call drawdown notice instructing the syndicate escrow agent to disburse funds to lock NVIDIA OEM compute boards ($112M deposit) and Dielectric fluid ($8.325M).",
        content: `Formal Capital Drawdown Notice for Series A Tranche 1.

1. DISBURSEMENT ALLOCATION ($150M Base / $250M Accordion)
- PO-2026-AETHER-001 (NVIDIA 25k Boards Deposit): $112,000,000.00 CAD.
- PO-2026-AETHER-002 (Engineered Dielectric Fluids): $8,325,000.00 CAD.
- Site Civil Works & Substation Interconnection: $24,500,000.00 CAD.
- Working Capital & Contingency Reserve: $5,175,000.00 CAD (Base) / $105,175,000.00 CAD (Accordion).

2. ESCROW WIRE INSTRUCTIONS
- Escrow Depository: Royal Bank of Canada (RBC) Institutional Trust Services, Toronto.
- Cut-off Wire Deadline: September 22, 2026 at 15:00 EDT.`
      },
      {
        id: "doc-2-4",
        binderNumber: 2,
        binderName: "FINANCIAL MODELS, PRICING & TAX FILINGS",
        docNumber: "Doc 2.4",
        title: "Clean Tech Investment Tax Credit (ITC) CRA Pre-Filing",
        category: "FINANCIAL",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-14",
        effectiveDate: "2026-09-17",
        signatories: ["Tax Counsel (Deloitte Canada)", "Chief Financial Officer"],
        summary: "Canada Revenue Agency (CRA) Clean Technology 30% refundable tax credit application on $140M in qualifying liquid immersion heat pumps and thermal recapture infrastructure.",
        content: `Application for the Federal Clean Technology Investment Tax Credit (Section 127.45 of the Income Tax Act).

1. QUALIFYING PROPERTY
- Liquid immersion cooling infrastructure: closed-loop dielectric heat exchangers, titanium plate evaporators, and district heating piping network.
- Total Qualifying CapEx: $142,500,000.00 CAD.
- Net Refundable 30% Tax Credit Expected: $42,750,000.00 CAD receivable in fiscal 2027.

2. PREVAILING WAGE & APPRENTICESHIP COMPLIANCE
- All electrical and thermal construction executed by unionized trades adhering to federal prevailing wage standards with >10% Red Seal apprentice hours.`
      }
    ]
  },
  {
    binderNumber: 3,
    romanNumeral: "BINDER III",
    title: "REGULATORY COMPLIANCE, ACCESSIBILITY & POLICY WHITEPAPERS",
    description: "Statutory isolation blueprints, US CLOUD Act sovereign immunities, AODA accessibility audits, and PIPEDA Protected B compliance records.",
    leadOfficer: "Chief Accessibility Officer & Chief Privacy Officer",
    documents: [
      {
        id: "doc-3-1",
        binderNumber: 3,
        binderName: "REGULATORY COMPLIANCE, ACCESSIBILITY & POLICY WHITEPAPERS",
        docNumber: "Doc 3.1",
        title: "Executive Whitepaper — AI Data Sovereignty & US CLOUD Act",
        category: "REGULATORY",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-10",
        effectiveDate: "2026-09-17",
        signatories: ["General Counsel", "Joshua William Arnott (Lead Architect)"],
        summary: "Comprehensive legal and architectural thesis demonstrating how US CLOUD Act subpoenas cannot compel extraterritorial disclosure of Canadian sovereign models housed in AETHER.",
        content: `Executive Whitepaper: Legal Immunity from the US CLOUD Act via Pure Domestic Architecture.

1. THE CLOUD ACT VULNERABILITY OF US HYPERSCALERS
- Under 18 U.S.C. § 2713 (The CLOUD Act), any service provider subject to US jurisdiction must disclose data within their possession, custody, or control regardless of whether the data is located inside or outside the United States.
- Hyperscalers operating datacenters in Montréal or Toronto remain 100% vulnerable to US extraterritorial warrants because their corporate parent is a US entity.

2. THE AETHER SOVEREIGN IMMUNITY DEFENSE
- AETHER is 100% incorporated, owned, operated, and governed by Canadian entities and Canadian citizens.
- No corporate nexus or operational parent resides in the United States.
- All hardware encryption keys are generated and held on air-gapped Canadian Hardware Security Modules (HSMs) with zero legal standing for US judicial discovery.`,
        keyCovenants: [
          "Zero extraterritorial legal nexus to US jurisdiction",
          "Exclusive Canadian Federal Court jurisdiction for all lawful access requests",
          "Cryptographic air-gap preventing silent warrant execution"
        ]
      },
      {
        id: "doc-3-2",
        binderNumber: 3,
        binderName: "REGULATORY COMPLIANCE, ACCESSIBILITY & POLICY WHITEPAPERS",
        docNumber: "Doc 3.2",
        title: "Regulatory & Accessibility Compliance Matrix (ACA / AODA)",
        category: "REGULATORY",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-17",
        effectiveDate: "2026-09-17",
        signatories: ["Chief Accessibility Officer", "Lead Ergonomics Engineer"],
        summary: "Binding operational cross-walk mapping statutory accessibility mandates under the Accessible Canada Act (ACA) and Ontario AODA to datacenter operations and web consoles.",
        content: `Statutory Compliance Matrix: Accessible Canada Act (ACA) & Accessibility for Ontarians with Disabilities Act (AODA).

1. FEDERAL COMPLIANCE (ACA S.C. 2019, c. 10)
- Pillar 1: Automated Public Accessibility Feedback Loop active 24/7.
- Pillar 2: Independent Chief Accessibility Officer veto authority over non-compliant procurement.
- Pillar 3: Regular publication of Progress Reports in plain language, ASL, and LSQ formats.

2. PROVINCIAL COMPLIANCE (AODA O. Reg. 191/11 - IASR)
- WCAG 2.1 AA and AAA compliance across all tenant portal UIs with high-contrast modes and screen-reader semantics.
- Physical facility universal design: 100% step-free access throughout server halls, motorized equipment lifting cranes, and adjustable ergonomic workstations.`,
        tables: {
          headers: ["Act / Standard", "Scope", "AETHER Operational Guardrail", "Status"],
          rows: [
            ["Accessible Canada Act (ACA)", "Federal Accessibility Sovereignty", "IAO Committee, CAO Veto Power, Automated Feedback", "MANDATED"],
            ["AODA (Ontario)", "Provincial Physical & Digital Standards", "IASR Universal Workstations & Facility Access", "COMPLIANT"],
            ["PIPEDA", "Domestic Privacy & Data Protection", "Zero-Egress Hardware Enclaves, Local HSM Key Escrow", "CERTIFIED"],
            ["PHIPA (Ontario)", "Personal Health Information Protection", "Air-gapped Diagnostic Training Enclaves", "CERTIFIED"],
            ["Protected B / Secret", "Federal Defense Workloads", "Biometric Perimeter Security, Cleared Canadian Personnel", "AUDITED"]
          ]
        }
      },
      {
        id: "doc-3-3",
        binderNumber: 3,
        binderName: "REGULATORY COMPLIANCE, ACCESSIBILITY & POLICY WHITEPAPERS",
        docNumber: "Doc 3.3",
        title: "PIPEDA & Protected B Data Isolation Audit Record",
        category: "REGULATORY",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-16",
        effectiveDate: "2026-09-17",
        signatories: ["Chief Information Security Officer", "Third-Party Pen-Test Auditor"],
        summary: "Independent security audit certifying zero-egress memory encryption, Canadian-only cleared operations personnel, and Protected B defense workload readiness.",
        content: `Third-Party Security & Isolation Audit Report (ISO 27001 / SOC 2 Type II / Protected B Equivalent).

1. CRYPTOGRAPHIC ISOLATION
- AMD SEV-SNP & NVIDIA Confidential Computing hardware enclaves enforced at memory controller level.
- Multi-tenant tenant keys derived via Shamir's Secret Sharing with M-of-N Canadian custodian threshold.

2. HUMAN CLEARANCE & PHYSICAL ACCESS
- All datacenter facility engineers and Site Reliability Engineers (SREs) hold active Government of Canada Level II (Secret) clearances.
- Multi-factor biometric iris and palm vein scanning at all air-locked server pod entry points.`
      }
    ]
  },
  {
    binderNumber: 4,
    romanNumeral: "BINDER IV",
    title: "TECHNICAL ENGINEERING, SOFTWARE & TELEMETRY",
    description: "250 MW clean power purchase agreements, two-phase immersion thermal engineering, multi-agent orchestrator code, and tenant isolation engine.",
    leadOfficer: "Chief Technology Officer & VP Engineering",
    documents: [
      {
        id: "doc-4-1",
        binderNumber: 4,
        binderName: "TECHNICAL ENGINEERING, SOFTWARE & TELEMETRY",
        docNumber: "Doc 4.1",
        title: "Clean Power Purchase Agreement (PPA) Term Sheet (250 MW)",
        category: "TECHNICAL",
        status: "EXECUTED",
        dateFiled: "2026-09-12",
        effectiveDate: "2026-10-01",
        signatories: ["VP Power Infrastructure", "Hydro-Québec Large Power Representative"],
        summary: "Binding 20-year Power Purchase Agreement securing 250 MW of firm zero-carbon hydroelectricity at fixed wholesale tariffs ($0.045 CAD/kWh) with 99.999% grid reliability.",
        content: `Clean Power Purchase Agreement (PPA) Summary: Beauharnois & Bécancour Interconnects.

1. POWER SPECIFICATIONS
- Capacity: 250 MW firm baseload with option to expand to 500 MW under Phase 2.
- Source: 100% Run-of-River Hydroelectric & SMR nuclear micro-grid.
- Carbon Intensity: < 1.8 grams CO2e per kWh (vs 450g in Virginia PJM grid).

2. COMMERCIAL TARIFF
- Rate: Fixed $0.045 CAD / kWh indexed to core CPI with a 2.0% annual cap.
- Curtailment Agreement: Zero mandatory curtailment during peak winter loads due to local district heat export offset.`
      },
      {
        id: "doc-4-2",
        binderNumber: 4,
        binderName: "TECHNICAL ENGINEERING, SOFTWARE & TELEMETRY",
        docNumber: "Doc 4.2",
        title: "Liquid Immersion Pod Thermal & Recapture Engineering Spec",
        category: "TECHNICAL",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-15",
        effectiveDate: "2026-09-17",
        signatories: ["Chief Mechanical Engineer", "Thermodynamics Lead"],
        summary: "Mechanical and thermodynamic engineering specifications for 140 kW/rack two-phase immersion pods achieving a design PUE of 1.038 and 85% thermal energy recapture at 65°C.",
        content: `Thermodynamic Engineering Specification: AETHER Thermal Core Pod v3.

1. THERMODYNAMIC COEFFICIENTS
- Immersion Fluid: Synthetic Two-Phase Hydrocarbon Dielectric Coolant (Low Global Warming Potential GWP < 1).
- Boiling Point: 49.5°C at sea-level pressure.
- Maximum Heat Flux Dissipation: 180 Watts / cm² at chip heat-spreader.
- Design Power Usage Effectiveness (PUE): 1.038 at full 140 kW rack load.

2. DISTRICT HEATING RECAPTURE LOOP
- Recaptured Waste Heat Temperature: 65°C to 72°C hot water loop.
- Thermal Recapture Efficiency: 85.4% of total facility electric input converted into high-grade municipal district heating.
- Annual Thermal Output: ~310,000 MWh thermal per 50 MW compute block.`
      },
      {
        id: "doc-4-3",
        binderNumber: 4,
        binderName: "TECHNICAL ENGINEERING, SOFTWARE & TELEMETRY",
        docNumber: "Doc 4.3",
        title: "AETHER Multi-Agent Orchestrator Source Code & Edge Deployment",
        category: "TECHNICAL",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-17",
        effectiveDate: "2026-09-17",
        signatories: ["Joshua William Arnott (Lead Architect)", "SRE Team Lead"],
        summary: "Production architecture for the 300X High-Throughput Matrix orchestrator powering Swarms A through D with dual-key human approval queues for transactions over $10,000 CAD.",
        content: `Production Architecture: AETHER Multi-Agent Orchestrator (v300.0.1).

1. DISTRIBUTED SWARM NODES
- Swarm A: Sovereign Infrastructure & Thermodynamic Closed-Loop PUE Control.
- Swarm B: Financial Engineering, CapEx Escrow, & Syndicate Proration Sizing.
- Swarm C: Spatial Pod Architecture & Universal Ergonomic Accessibility Layouts.
- Swarm D: Global Brand, Sovereign Narrative, & Press Telemetry.

2. DUAL-KEY ESCROW THRESHOLD
- Any autonomous compute dispatch or procurement execution exceeding $10,000 CAD automatically halts into the PENDING_VERIFICATION queue.
- Mandatory cryptographic co-signature from Chief Investment Officer or Lead Architect required before funds or hardware orders execute.`
      },
      {
        id: "doc-4-4",
        binderNumber: 4,
        binderName: "TECHNICAL ENGINEERING, SOFTWARE & TELEMETRY",
        docNumber: "Doc 4.4",
        title: "Cryptographic Tenant Isolation Engine & Python SDK",
        category: "TECHNICAL",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-17",
        effectiveDate: "2026-09-17",
        signatories: ["Lead Security Architect", "Developer Platform Lead"],
        summary: "Documentation and reference implementation for the AETHER Sovereign Cloud Core Python SDK (v1.0.0-alpha) and zero-egress hardware enclave validation engine.",
        content: `Software Reference Specification: AETHER Core Python SDK (v1.0.0-alpha).

1. CORE CLIENT INTEGRATION
- File: sdk/aether.py
- Methods: submit_compute_job(), get_approval_queue(), approve_task(), get_purchase_orders(), get_syndicate_allocation().
- Automatic fallback: Supports requests or standard library urllib with zero third-party dependencies.

2. TENANT ISOLATION VALIDATION
- Continuous hardware attestation via Intel TDX / AMD SEV-SNP cryptographic quotes.
- Local audit verification hashes generated per job execution.`
      }
    ]
  },
  {
    binderNumber: 5,
    romanNumeral: "BINDER V",
    title: "BRAND LAUNCH, PRESS RELEASES & PUBLIC RELATIONS",
    description: "Global launch press releases, 14-day embargoed media rollout calendar, executive Q&A briefings, and sovereign brand iconography assets.",
    leadOfficer: "Chief Communications Officer & VP Brand",
    documents: [
      {
        id: "doc-5-1",
        binderNumber: 5,
        binderName: "BRAND LAUNCH, PRESS RELEASES & PUBLIC RELATIONS",
        docNumber: "Doc 5.1",
        title: "Official Global Launch Press Release",
        category: "BRAND",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-17",
        effectiveDate: "2026-09-24",
        signatories: ["Joshua William Arnott (Founder)", "CPPIB Global Communications"],
        summary: "Official embargoed global press release announcing the $250M Tranche 1 closing, 50 MW Genesis deployment in London/Montréal, and anchor sovereign compute contracts.",
        content: `FOR IMMEDIATE RELEASE — EMBARGOED UNTIL SEPTEMBER 24, 2026, 06:00 EDT

AETHER SOVEREIGN COMPUTE SYSTEMS UNVEILS $250M TRANCHE 1 EXPANSION TO BUILD CANADA'S LARGEST CLEAN AI SUPERCOMPUTING CLUSTER

Anchor Syndicate Led by CPP Investments, CDPQ, and Brookfield Infrastructure Backs 100% Zero-Carbon, Immersion-Cooled Sovereign Infrastructure Free from Foreign Subpoenas.

LONDON, ONTARIO & MONTRÉAL, QUÉBEC — September 24, 2026 — AETHER Sovereign Compute Systems Inc. today announced the formal closing of its upsized $250 Million CAD Series A Tranche 1 facility to construct Canada's first sovereign, zero-carbon AI compute super-cluster.

Powered directly by Hydro-Québec and Ontario nuclear micro-grids, AETHER achieves an industry-record Power Usage Effectiveness (PUE) below 1.04 through proprietary liquid immersion pods while recycling 85% of waste heat into municipal district heating networks.

"Canada cannot afford to lease its digital future from foreign hyperscalers subject to extraterritorial warrants," said Joshua William Arnott, Founder & Lead Architect of AETHER. "With AETHER, Canadian banks, healthcare networks, and defense leaders possess a domestic sanctuary for intelligence that is cleaner, faster, and legally sovereign."`
      },
      {
        id: "doc-5-2",
        binderNumber: 5,
        binderName: "BRAND LAUNCH, PRESS RELEASES & PUBLIC RELATIONS",
        docNumber: "Doc 5.2",
        title: "14-Day Global PR & Brand Launch Campaign Schedule",
        category: "BRAND",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-16",
        effectiveDate: "2026-09-20",
        signatories: ["Global PR Director"],
        summary: "Coordinated media rollout timeline spanning Globe and Mail, Bloomberg, Financial Times, and Canadian broadcast media.",
        content: `14-Day Media & Strategic Communications Rollout Plan.

- D-4 (Sept 20): Background briefings with Globe & Mail Report on Business and BNN Bloomberg.
- D-2 (Sept 22): Escrow wire closure of $73.53M CPPIB allocation and syndicate ratification.
- Day 0 (Sept 24, 06:00 EDT): Global Wire Distribution across BusinessWire, CNW, and Financial Times.
- Day +2 (Sept 26): Technical deep-dive podcast with SemiAnalysis and NextPlatform covering two-phase immersion mechanics.
- Day +7 (Oct 01): Public opening of the AETHER Developer Console and Python SDK.`
      },
      {
        id: "doc-5-3",
        binderNumber: 5,
        binderName: "BRAND LAUNCH, PRESS RELEASES & PUBLIC RELATIONS",
        docNumber: "Doc 5.3",
        title: "Executive Media Q&A Briefing Sheet",
        category: "BRAND",
        status: "FILED_AND_LOCKED",
        dateFiled: "2026-09-17",
        effectiveDate: "2026-09-17",
        signatories: ["Joshua William Arnott (Founder)", "Media Spokesperson"],
        summary: "Definitive answers for press and analysts addressing sovereign data laws, competitive hyperscaler responses, and nuclear power microgrid safety.",
        content: `Executive Media Q&A Briefing Guide.

Q1: Why is domestic data sovereignty critical when US hyperscalers have datacenters in Canada?
A: Physical location does not equal legal immunity. Under the US CLOUD Act, US-headquartered cloud providers are compelled to surrender data in their custody regardless of where the servers sit. AETHER is 100% Canadian-incorporated, Canadian-owned, and Canadian-operated with zero US corporate nexus.

Q2: How does AETHER achieve 35% lower pricing while using expensive liquid immersion cooling?
A: Our capital advantage stems from clean hydroelectricity tariffs ($0.045 CAD/kWh vs $0.14+ in Virginia), sub-1.04 PUE eliminating massive AC chiller costs, and $28/MWh revenue recapture by exporting heated fluid to city district heating.`
      }
    ]
  }
];

export const RAW_ASCII_BINDERS_MANIFEST = `========================================================================================
                       AETHER CORPORATE & REGULATORY BINDERS
========================================================================================
[BINDER I]   CORPORATE GOVERNANCE, LEGAL & INVESTMENT AGREEMENTS
             ├── Doc 1.1: Certificate of Incorporation & Corporate Structure
             ├── Doc 1.2: Internal Accessibility Organization (IAO) Charter
             ├── Doc 1.3: $250M CAD Tranche 1 Accordion Syndicate Accord
             └── Doc 1.4: CPPIB Lead Investment Commitment Notice & Rights Agreement

[BINDER II]  FINANCIAL MODELS, PRICING & TAX FILINGS
             ├── Doc 2.1: AETHER 10-Year Master Pro Forma Financial Model
             ├── Doc 2.2: Domestic Enterprise Pricing Schedule (Tiers 1–3)
             ├── Doc 2.3: Phase 1 ($150M / $250M) Capital Drawdown Notice
             └── Doc 2.4: Clean Tech Investment Tax Credit (ITC) CRA Pre-Filing

[BINDER III] REGULATORY COMPLIANCE, ACCESSIBILITY & POLICY WHITEPAPERS
             ├── Doc 3.1: Executive Whitepaper — AI Data Sovereignty & US CLOUD Act
             ├── Doc 3.2: Regulatory & Accessibility Compliance Matrix (ACA / AODA)
             └── Doc 3.3: PIPEDA & Protected B Data Isolation Audit Record

[BINDER IV]  TECHNICAL ENGINEERING, SOFTWARE & TELEMETRY
             ├── Doc 4.1: Clean Power Purchase Agreement (PPA) Term Sheet (250 MW)
             ├── Doc 4.2: Liquid Immersion Pod Thermal & Recapture Engineering Spec
             ├── Doc 4.3: AETHER Multi-Agent Orchestrator Source Code & Edge Deployment
             └── Doc 4.4: Cryptographic Tenant Isolation Engine & Python SDK

[BINDER V]   BRAND LAUNCH, PRESS RELEASES & PUBLIC RELATIONS
             ├── Doc 5.1: Official Global Launch Press Release
             ├── Doc 5.2: 14-Day Global PR & Brand Launch Campaign Schedule
             └── Doc 5.3: Executive Media Q&A Briefing Sheet
========================================================================================
AETHER STATUTORY COMPLIANCE BINDING
========================================================================================
Act / Standard          Enforcement Scope               AETHER Operational Guardrail
----------------------------------------------------------------------------------------
Accessible Canada Act   Federal Accessibility           IAO Committee, CAO Veto Power,
(ACA)                   Sovereignty                     Automated Public Feedback Loop

AODA (Ontario)          Provincial Standards            IASR Universal Workstation &
                        (Physical & Digital)            Facility Access Mandates

PIPEDA                  Domestic Privacy & Data         Zero-Egress Hardware Enclaves,
                        Protection                      Local Cryptographic Key Escrow

PHIPA (Healthcare)      Personal Health Info            Air-gapped Diagnostic Training
                        (Provincial)                    Enclaves with Zero Off-Site Transit

Protected B / Secret    Federal Defense & Security      Biometric Perimeter Security,
                        Workloads                       Canadian-Cleared SRE Personnel
========================================================================================
DOCUMENT ARCHIVE STATUS   : ALL SYSTEMS FILED & LOCKED
TIMESTAMP                 : September 17, 2026 - 04:06 AM EDT
LOCATION                  : LONDON, ONTARIO, CANADA
SIGNATURE                 : [EXECUTED BY AETHER MULTI-AGENT MATRIX]`;
