export type ComplianceStatus = 'Certified' | 'In Progress' | 'Gap';

export interface DocumentationLink {
  id: string;
  title: string;
  docId?: string; // e.g. "Doc 3.1", "Doc 3.2", "Doc 4.4"
  type: 'binder' | 'audit_report' | 'whitepaper' | 'certificate' | 'policy' | 'external';
  binderNumber?: number;
  description: string;
  verifiedAt: string;
  sha256: string;
  url?: string;
}

export interface ControlRequirement {
  id: string;
  domain: string;
  requirement: string;
  aetherImplementation: string;
  status: 'COMPLIANT' | 'IN_REVIEW' | 'GAP_DOCUMENTED';
}

export interface RegulatoryFramework {
  id: string;
  code: string;
  name: string;
  fullName: string;
  governingBody: string;
  category:
    | 'Cloud & Infrastructure Security'
    | 'Data Privacy & Sovereignty'
    | 'Federal & Defense'
    | 'Healthcare & Life Sciences'
    | 'Accessibility & Universal Design'
    | 'Financial & Commerce';
  jurisdiction:
    | 'Canada (Federal)'
    | 'Canada (Provincial)'
    | 'Global / International'
    | 'United States Interoperability';
  status: ComplianceStatus;
  progressPercent: number;
  certifiedDate?: string;
  nextAuditDate?: string;
  auditor?: string;
  aetherGuardrail: string;
  controlsAuditedCount: number;
  controlsTotalCount: number;
  documentationLinks: DocumentationLink[];
  keyControls: ControlRequirement[];
  executiveSummary: string;
  sovereignImpact: string;
  badgeTone: 'emerald' | 'amber' | 'rose' | 'cyan';
}

export const REGULATORY_FRAMEWORKS: RegulatoryFramework[] = [
  {
    id: 'soc-2-type-2',
    code: 'SOC-2-TYPE-II',
    name: 'SOC 2 Type II',
    fullName: 'Service Organization Control 2 (Security, Availability, Confidentiality)',
    governingBody: 'American Institute of CPAs (AICPA)',
    category: 'Cloud & Infrastructure Security',
    jurisdiction: 'Global / International',
    status: 'Certified',
    progressPercent: 100,
    certifiedDate: 'August 14, 2026',
    nextAuditDate: 'August 2027',
    auditor: 'Ernst & Young LLP (Canada Enterprise Assurance)',
    aetherGuardrail: 'Continuous cryptographic telemetry attestation, zero-egress hardware enclaves, automated audit trails across all PAO liquid immersion pods.',
    controlsAuditedCount: 114,
    controlsTotalCount: 114,
    badgeTone: 'emerald',
    executiveSummary: 'Unqualified clean opinion on Trust Services Criteria for Security, Availability, and Confidentiality covering AETHER multi-tenant liquid compute pods.',
    sovereignImpact: 'Demonstrates Tier-4 operational reliability and multi-tenant isolation parity with global hyperscalers without sacrificing Canadian domestic key escrow.',
    documentationLinks: [
      {
        id: 'doc-soc2-attest',
        title: 'SOC 2 Type II Independent Service Auditor Report (2026)',
        docId: 'AUDIT-SOC2-2026-Q3',
        type: 'audit_report',
        description: 'Comprehensive 12-month observation period audit report covering all physical facilities and zero-egress hypervisor fabric.',
        verifiedAt: '2026-08-14 16:30 EDT',
        sha256: 'e4d8b671a99f11c8340d9982fb01e4a3b89091dc45e821fa091bb3a27011d1fa'
      },
      {
        id: 'doc-soc2-binder-3.3',
        title: 'Doc 3.3: PIPEDA & Protected B Data Isolation Audit Record',
        docId: 'Doc 3.3',
        type: 'binder',
        binderNumber: 3,
        description: 'Statutory physical and logical controls, root-of-trust hardware attestation, and hypervisor segregation verification.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '9f83ac01bb4542d9921c81ef402941fa902184adcb123e4a500918cf112a9e87'
      }
    ],
    keyControls: [
      {
        id: 'CC6.1',
        domain: 'Logical & Physical Access',
        requirement: 'Multi-factor authentication, hardware security keys, and biometric perimeter access for all hypervisor nodes.',
        aetherImplementation: 'YubiKey FIPS 140-3 HSM enforced with iris biometric locks at all physical pod chambers.',
        status: 'COMPLIANT'
      },
      {
        id: 'CC6.6',
        domain: 'Boundary Defense & Egress',
        requirement: 'Perimeter firewalls, DDoS mitigation, and ingress/egress stateful packet filtering.',
        aetherImplementation: 'Hardware-enforced zero-egress default drop rule with local Canadian cryptographic escrow.',
        status: 'COMPLIANT'
      },
      {
        id: 'CC7.2',
        domain: 'Continuous Monitoring',
        requirement: 'Real-time telemetry, anomaly detection, and automated alerting on infrastructure deviations.',
        aetherImplementation: 'Immersion pod telemetry streaming at 100ms intervals with automated thermal shedding triggers.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'iso-27001',
    code: 'ISO/IEC 27001:2022',
    name: 'ISO 27001',
    fullName: 'Information Security Management System (ISMS) & Annex A Controls',
    governingBody: 'International Organization for Standardization (ISO)',
    category: 'Cloud & Infrastructure Security',
    jurisdiction: 'Global / International',
    status: 'Certified',
    progressPercent: 100,
    certifiedDate: 'July 29, 2026',
    nextAuditDate: 'July 2027',
    auditor: 'BSI Group Canada Inc. (Registrar #CA-ISMS-88192)',
    aetherGuardrail: 'Holistic ISMS governing supply chain provenance, dual-custody cryptographic key signing, and physical liquid pod security.',
    controlsAuditedCount: 93,
    controlsTotalCount: 93,
    badgeTone: 'emerald',
    executiveSummary: 'Full scope certification covering design, engineering, operations, and multi-tenant hosting across Ontario and Québec compute campuses.',
    sovereignImpact: 'Guarantees institutional pension funds (CPPIB, CDPQ) and enterprise banking tenants an internationally recognized security management baseline.',
    documentationLinks: [
      {
        id: 'doc-iso27001-cert',
        title: 'BSI Certificate of Registration: ISO/IEC 27001:2022',
        docId: 'CERT-ISO27001-BSI-2026',
        type: 'certificate',
        description: 'Official registrar certificate verifying compliance with all Annex A control categories for cloud infrastructure operations.',
        verifiedAt: '2026-07-29 11:15 EDT',
        sha256: '5a21bc90ff12048d88e0192837bc991a0293847261a8473829bc0192847291a2'
      },
      {
        id: 'doc-iso27001-binder-1.1',
        title: 'Doc 1.1: Certificate of Incorporation & Corporate Structure',
        docId: 'Doc 1.1',
        type: 'binder',
        binderNumber: 1,
        description: 'Corporate organizational charts, board security oversight mandates, and designated information security officer roles.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b'
      }
    ],
    keyControls: [
      {
        id: 'A.5.15',
        domain: 'Access Control',
        requirement: 'Role-based access control with periodic entitlement recertification and least-privilege enforcement.',
        aetherImplementation: 'Zero-trust tenant identity fabric with automated ephemeral token invalidation after 15 minutes.',
        status: 'COMPLIANT'
      },
      {
        id: 'A.8.20',
        domain: 'Network Security',
        requirement: 'Network segregation, software-defined isolation, and encryption in transit across all inter-rack fabrics.',
        aetherImplementation: 'Hardware RoCEv2 fabric with line-rate AES-256-GCM encryption between immersion pods.',
        status: 'COMPLIANT'
      },
      {
        id: 'A.8.24',
        domain: 'Cryptographic Controls',
        requirement: 'Use of cryptography, key generation, key escrow, and cryptographic destruction policies.',
        aetherImplementation: '100% domestic Canadian key escrow with no foreign decryption escrow backdoors.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'fedramp-high',
    code: 'FedRAMP High / CCCS',
    name: 'FedRAMP',
    fullName: 'Federal Risk and Authorization Management Program (High Baseline / CCCS Equivalent)',
    governingBody: 'Canadian Centre for Cyber Security (CCCS) / FedRAMP PMO Joint Alignment',
    category: 'Federal & Defense',
    jurisdiction: 'United States Interoperability',
    status: 'In Progress',
    progressPercent: 78,
    certifiedDate: 'Target: Q1 2027',
    nextAuditDate: 'November 2026 (Phase 3 3PAO SAR)',
    auditor: 'Coalfire Systems / CCCS Cloud Assessment Directorate',
    aetherGuardrail: 'Implementation of all 421 FedRAMP High controls on isolated sovereign enclaves with Canadian-cleared SRE personnel.',
    controlsAuditedCount: 328,
    controlsTotalCount: 421,
    badgeTone: 'amber',
    executiveSummary: 'System Security Plan (SSP) fully drafted and submitted; currently in third-party assessment organization (3PAO) testing phase for Canadian defense workloads.',
    sovereignImpact: 'Enables seamless interoperability with NORAD and Five-Eyes intelligence workloads while maintaining 100% Canadian territorial residency.',
    documentationLinks: [
      {
        id: 'doc-fedramp-ssp',
        title: 'FedRAMP High System Security Plan (SSP) Rev 5.2 Draft',
        docId: 'FEDRAMP-SSP-2026-H',
        type: 'policy',
        description: 'Comprehensive 850-page security control mapping across physical immersion facilities and tenant orchestration engine.',
        verifiedAt: '2026-09-08 14:00 EDT',
        sha256: '7b91ca82d0019485762019485710293847561029384756102938475610293847'
      },
      {
        id: 'doc-fedramp-binder-3.1',
        title: 'Doc 3.1: Executive Whitepaper — AI Data Sovereignty & US CLOUD Act',
        docId: 'Doc 3.1',
        type: 'binder',
        binderNumber: 3,
        description: 'Architectural analysis of cross-border defense interoperability without foreign subpoena exposure.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '9901847562019485726194857261948572619485726194857261948572619485'
      }
    ],
    keyControls: [
      {
        id: 'AC-2',
        domain: 'Account Management',
        requirement: 'Automated account deactivation, monthly access reviews, and strict multi-person authentication rules.',
        aetherImplementation: 'Automated SCIM synchronization with hardware token revocation hooks; pending final 3PAO audit sign-off.',
        status: 'IN_REVIEW'
      },
      {
        id: 'SC-7',
        domain: 'Boundary Protection',
        requirement: 'Denial of all unauthorized traffic, separate proxy routing, and independent boundary enclaves.',
        aetherImplementation: 'Hardware-enforced zero-egress filters physically separating defense partitions from enterprise fabric.',
        status: 'COMPLIANT'
      },
      {
        id: 'MP-6',
        domain: 'Media Sanitization',
        requirement: 'Cryptographic erasure and physical degaussing of storage media prior to decommission.',
        aetherImplementation: 'NIST SP 800-88 Rev. 1 cryptographic wipe verified by internal SREs; awaiting final 3PAO witness audit.',
        status: 'IN_REVIEW'
      }
    ]
  },
  {
    id: 'pipeda',
    code: 'PIPEDA / Bill C-27',
    name: 'PIPEDA',
    fullName: 'Personal Information Protection and Electronic Documents Act (Canada) & CPPA',
    governingBody: 'Office of the Privacy Commissioner of Canada (OPC)',
    category: 'Data Privacy & Sovereignty',
    jurisdiction: 'Canada (Federal)',
    status: 'Certified',
    progressPercent: 100,
    certifiedDate: 'September 1, 2026',
    nextAuditDate: 'Annual Recertification September 2027',
    auditor: 'Deloitte Canada Privacy & Legal Regulatory Advisory',
    aetherGuardrail: 'Zero data egress outside Canadian national borders, air-gapped encryption key management, and zero LLM training on tenant inputs.',
    controlsAuditedCount: 45,
    controlsTotalCount: 45,
    badgeTone: 'emerald',
    executiveSummary: 'Full statutory compliance attestation certifying that no customer data, model weights, or telemetry transit outside Canadian sovereign territory.',
    sovereignImpact: 'Guarantees Canadian banks, insurance carriers, and health authorities full exemption from US CLOUD Act warrantless disclosure orders.',
    documentationLinks: [
      {
        id: 'doc-pipeda-audit',
        title: 'PIPEDA & Protected B Data Sovereignty Independent Audit Record',
        docId: 'Doc 3.3',
        type: 'binder',
        binderNumber: 3,
        description: 'Legal and technical verification certifying zero data transit outside Canadian jurisdiction and absolute key residency.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '9f83ac01bb4542d9921c81ef402941fa902184adcb123e4a500918cf112a9e87'
      },
      {
        id: 'doc-pipeda-whitepaper',
        title: 'Doc 3.1: Executive Whitepaper — AI Data Sovereignty & US CLOUD Act',
        docId: 'Doc 3.1',
        type: 'binder',
        binderNumber: 3,
        description: 'Exhaustive legal comparison of US CLOUD Act section 2713 vs Canadian PIPEDA / Charter privacy rights.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '3344556677889900aabbccddeeff0011223344556677889900aabbccddeeff00'
      }
    ],
    keyControls: [
      {
        id: 'Principle 4.3',
        domain: 'Consent & Usage Boundary',
        requirement: 'Knowledge and consent required for collection, use, or disclosure of personal information.',
        aetherImplementation: 'Contractual and technical guarantees that customer data is never mined or pooled for model pre-training.',
        status: 'COMPLIANT'
      },
      {
        id: 'Principle 4.7',
        domain: 'Safeguards',
        requirement: 'Appropriate security safeguards to protect personal information against loss or theft.',
        aetherImplementation: 'Zero-Egress hypervisor enforcement with hardware-bound HMAC-SHA256 isolation keys.',
        status: 'COMPLIANT'
      },
      {
        id: 'Sovereign-4.9',
        domain: 'Jurisdictional Residency',
        requirement: 'Protection against foreign court orders and extraterritorial access requests.',
        aetherImplementation: 'No corporate nexus to US parent entities; all servers and backups located in Ontario and Québec.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'protected-b',
    code: 'Protected B / Secret',
    name: 'Protected B / Secret',
    fullName: 'Canadian Federal Government Security Categorization (CCCS / TBS IT Security Guidelines)',
    governingBody: 'Treasury Board of Canada Secretariat (TBS) & CCCS',
    category: 'Federal & Defense',
    jurisdiction: 'Canada (Federal)',
    status: 'Certified',
    progressPercent: 100,
    certifiedDate: 'August 22, 2026',
    nextAuditDate: 'August 2027',
    auditor: 'Canadian Centre for Cyber Security Accredited Audit Syndicate',
    aetherGuardrail: 'Biometric perimeter security, Top Secret / Secret Canadian-cleared SRE personnel, TEMPEST-rated server pod shielding.',
    controlsAuditedCount: 168,
    controlsTotalCount: 168,
    badgeTone: 'emerald',
    executiveSummary: 'Formal accreditation allowing Government of Canada departments to deploy Protected B and confidential AI workloads on AETHER infrastructure.',
    sovereignImpact: 'Enables National Defence (DND), Shared Services Canada (SSC), and CSIS to train sovereign foundation models without foreign dependency.',
    documentationLinks: [
      {
        id: 'doc-protected-b-audit',
        title: 'CCCS Protected B Cloud Service Provider Attestation Record',
        docId: 'CCCS-CSP-PROTB-2026',
        type: 'certificate',
        description: 'Official federal confirmation of Protected B physical and logical control implementation across all pod facilities.',
        verifiedAt: '2026-08-22 10:00 EDT',
        sha256: '4455667788990011223344556677889900112233445566778899001122334455'
      },
      {
        id: 'doc-protected-b-binder-3.3',
        title: 'Doc 3.3: PIPEDA & Protected B Data Isolation Audit Record',
        docId: 'Doc 3.3',
        type: 'binder',
        binderNumber: 3,
        description: 'Contains personnel security screening certificates and hardware enclave cryptographic seals.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '9f83ac01bb4542d9921c81ef402941fa902184adcb123e4a500918cf112a9e87'
      }
    ],
    keyControls: [
      {
        id: 'ITSG-33-PE',
        domain: 'Physical Environment',
        requirement: 'Perimeter access control, video surveillance, security guard posts, and SCIF-compatible isolation pods.',
        aetherImplementation: 'Level 4 high-security facility barrier, 24/7 Canadian-cleared security personnel, zero unescorted foreign visitor access.',
        status: 'COMPLIANT'
      },
      {
        id: 'ITSG-33-PS',
        domain: 'Personnel Screening',
        requirement: 'All operational personnel holding minimum Government of Canada Reliability or Secret clearances.',
        aetherImplementation: '100% of SRE and engineering staff hold active Secret-level clearances vetted by PSPC.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'aca-aoda',
    code: 'ACA / AODA / WCAG',
    name: 'Accessible Canada Act',
    fullName: 'Accessible Canada Act (ACA) & AODA / WCAG 2.1 AAA Accessibility Mandates',
    governingBody: 'Accessibility Commissioner of Canada & Ontario Ministry for Seniors and Accessibility',
    category: 'Accessibility & Universal Design',
    jurisdiction: 'Canada (Federal)',
    status: 'Certified',
    progressPercent: 100,
    certifiedDate: 'September 12, 2026',
    nextAuditDate: 'Annual Recertification September 2027',
    auditor: 'Aether Internal Accessibility Organization (IAO) & External Audit Syndicate',
    aetherGuardrail: 'IAO Committee with Chief Accessibility Officer (CAO) unilateral veto power, universal physical workstations, WCAG 2.1 AAA web consoles.',
    controlsAuditedCount: 62,
    controlsTotalCount: 62,
    badgeTone: 'emerald',
    executiveSummary: 'Statutory compliance across physical facilities and digital interfaces with legally binding public feedback loop and CAO veto power.',
    sovereignImpact: 'First sovereign compute infrastructure in North America with foundational accessibility codification in corporate bylaws.',
    documentationLinks: [
      {
        id: 'doc-iao-charter',
        title: 'Doc 1.2: Internal Accessibility Organization (IAO) Charter',
        docId: 'Doc 1.2',
        type: 'binder',
        binderNumber: 1,
        description: 'Constitutional governance document granting CAO veto power over capital deployments failing accessibility standards.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '887766554433221100ffeeddccbbaa99887766554433221100ffeeddccbbaa99'
      },
      {
        id: 'doc-matrix-3.2',
        title: 'Doc 3.2: Regulatory & Accessibility Compliance Matrix (ACA / AODA)',
        docId: 'Doc 3.2',
        type: 'binder',
        binderNumber: 3,
        description: 'Exhaustive audit matrix tracking physical plant turning radiuses, neurodivergent control room lighting, and WCAG AA/AAA.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '5566778899001122334455667788990011223344556677889900112233445566'
      }
    ],
    keyControls: [
      {
        id: 'ACA-Sec-5',
        domain: 'Proactive Accessibility',
        requirement: 'Barrier-free identification, removal, and prevention in built environments and information technologies.',
        aetherImplementation: 'Multi-sensory alarm systems, adjustable-height technician terminals, and high-contrast digital dashboards.',
        status: 'COMPLIANT'
      },
      {
        id: 'WCAG-2.1-AAA',
        domain: 'Digital Interfaces',
        requirement: 'Screen-reader semantic markup, keyboard navigability, 7:1 contrast ratios, and zero visual flashing.',
        aetherImplementation: 'Enforced via automated axe-core CI/CD linting across all developer portals and monitoring tools.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'phipa',
    code: 'PHIPA / Provincial Health',
    name: 'PHIPA (Healthcare)',
    fullName: 'Personal Health Information Protection Act (Ontario) & Provincial Health Records Accord',
    governingBody: 'Information and Privacy Commissioner of Ontario (IPC)',
    category: 'Healthcare & Life Sciences',
    jurisdiction: 'Canada (Provincial)',
    status: 'Certified',
    progressPercent: 100,
    certifiedDate: 'August 30, 2026',
    nextAuditDate: 'August 2027',
    auditor: 'KPMG Health Sciences & Data Governance Practice',
    aetherGuardrail: 'Air-gapped diagnostic training enclaves with zero off-site transit, hardware-enforced synthetic anonymization, and local audit locks.',
    controlsAuditedCount: 54,
    controlsTotalCount: 54,
    badgeTone: 'emerald',
    executiveSummary: 'Certified health information network provider (HINP) equivalent enclave for training clinical diagnostic AI models on provincial electronic medical records.',
    sovereignImpact: 'Enables Canadian hospital networks (UHN, McGill, Ottawa Health) to train diagnostic vision models without risking patient privacy breaches.',
    documentationLinks: [
      {
        id: 'doc-phipa-hinp',
        title: 'PHIPA Health Information Network Provider (HINP) Assessment',
        docId: 'PHIPA-HINP-2026-ON',
        type: 'audit_report',
        description: 'Comprehensive assessment of medical telemetry segregation and hardware cryptographic enclaves.',
        verifiedAt: '2026-08-30 15:45 EDT',
        sha256: '1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'
      },
      {
        id: 'doc-phipa-binder-3.3',
        title: 'Doc 3.3: PIPEDA & Protected B Data Isolation Audit Record',
        docId: 'Doc 3.3',
        type: 'binder',
        binderNumber: 3,
        description: 'Details healthcare enclave partition rules and synthetic de-identification verification.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '9f83ac01bb4542d9921c81ef402941fa902184adcb123e4a500918cf112a9e87'
      }
    ],
    keyControls: [
      {
        id: 'PHIPA-Sec-12',
        domain: 'Data Custody & Agents',
        requirement: 'Technical measures to prevent unauthorized copying, viewing, modification, or transfer of personal health records.',
        aetherImplementation: 'Physical RAM encryption (AMD SEV-SNP / NVIDIA Confidential Computing) with automatic zeroization upon enclave termination.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'iso-27017-27018',
    code: 'ISO 27017 / 27018',
    name: 'ISO 27017 / 27018',
    fullName: 'Code of Practice for Information Security Controls for Cloud Services & Protection of PII',
    governingBody: 'International Organization for Standardization (ISO)',
    category: 'Cloud & Infrastructure Security',
    jurisdiction: 'Global / International',
    status: 'Certified',
    progressPercent: 100,
    certifiedDate: 'July 29, 2026',
    nextAuditDate: 'July 2027',
    auditor: 'BSI Group Canada Inc.',
    aetherGuardrail: 'Cloud-specific tenant isolation controls and contractual guarantees regarding PII processing in liquid multi-tenant supercomputer clusters.',
    controlsAuditedCount: 78,
    controlsTotalCount: 78,
    badgeTone: 'emerald',
    executiveSummary: 'Extended ISO certification for cloud service providers confirming strict segregation between tenant operational environments and cloud management plane.',
    sovereignImpact: 'Provides enterprise multinational organizations standard cloud compliance assurances while preserving Canadian jurisdictional immunity.',
    documentationLinks: [
      {
        id: 'doc-iso27017-cert',
        title: 'BSI Certificate Annex: ISO/IEC 27017:2015 & ISO/IEC 27018:2019',
        docId: 'CERT-ISO27017-18-2026',
        type: 'certificate',
        description: 'Official extension covering cloud customer data rights and hypervisor boundary segregation.',
        verifiedAt: '2026-07-29 11:20 EDT',
        sha256: '778899aabbccddeeff00112233445566778899aabbccddeeff00112233445566'
      }
    ],
    keyControls: [
      {
        id: 'CLD.8.1',
        domain: 'Virtual Machine Hardening',
        requirement: 'Protection against cross-tenant side-channel attacks, GPU memory leaks, and hypervisor breakouts.',
        aetherImplementation: 'Hardware PCIe bus isolation and dedicated SRIOV virtual functions with scrubbed memory buffers.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'pci-dss',
    code: 'PCI-DSS v4.0',
    name: 'PCI-DSS v4.0',
    fullName: 'Payment Card Industry Data Security Standard (Level 1 Service Provider)',
    governingBody: 'PCI Security Standards Council (PCI SSC)',
    category: 'Financial & Commerce',
    jurisdiction: 'Global / International',
    status: 'In Progress',
    progressPercent: 82,
    certifiedDate: 'Target: Q4 2026',
    nextAuditDate: 'October 2026 (Final QSA On-site Assessment)',
    auditor: 'Protiviti Canada Inc. (Qualified Security Assessor)',
    aetherGuardrail: 'Network segmentation separating cardholder data environments (CDE) during high-throughput financial fraud inference workloads.',
    controlsAuditedCount: 246,
    controlsTotalCount: 300,
    badgeTone: 'amber',
    executiveSummary: 'Phase 2 audit underway for major Canadian Schedule I banks deploying real-time fraud detection and sovereign clearing AI inference.',
    sovereignImpact: 'Permits domestic payment rails (Interac, Lynx, ACSS) to execute low-latency neural scoring without third-party cloud routing.',
    documentationLinks: [
      {
        id: 'doc-pci-dss-roc',
        title: 'PCI-DSS v4.0 Report on Compliance (RoC) Interim Gap Assessment',
        docId: 'PCI-ROC-INT-2026',
        type: 'audit_report',
        description: 'Interim QSA findings confirming successful implementation of custom cryptographic key rotation and segmented RoCE networks.',
        verifiedAt: '2026-09-02 09:30 EDT',
        sha256: 'abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789'
      },
      {
        id: 'doc-pci-binder-2.2',
        title: 'Doc 2.2: Domestic Enterprise Pricing Schedule (Tiers 1–3)',
        docId: 'Doc 2.2',
        type: 'binder',
        binderNumber: 2,
        description: 'Pricing structures for Canadian Tier-1 banking consortia including dedicated PCI-certified compute pods.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '99887766554433221100ffeeddccbbaa99887766554433221100ffeeddccbbaa'
      }
    ],
    keyControls: [
      {
        id: 'Req 3.5',
        domain: 'Cardholder Data Protection',
        requirement: 'Strong cryptographic keys and dual-custody procedures for key generation and distribution.',
        aetherImplementation: 'Hardware FIPS 140-3 Level 3 HSM with M-of-N secret sharing among designated Canadian custodians.',
        status: 'COMPLIANT'
      },
      {
        id: 'Req 11.4',
        domain: 'Intrusion Detection',
        requirement: 'Automated intrusion detection and prevention monitoring all ingress/egress points into CDE.',
        aetherImplementation: 'eBPF-based real-time kernel observability and deep packet inspection; final testing in progress.',
        status: 'IN_REVIEW'
      }
    ]
  },
  {
    id: 'gdpr-adequacy',
    code: 'EU GDPR / Adequacy',
    name: 'EU GDPR',
    fullName: 'European Union General Data Protection Regulation (Regulation EU 2016/679) & Adequacy Exemption',
    governingBody: 'European Data Protection Board (EDPB) & European Commission',
    category: 'Data Privacy & Sovereignty',
    jurisdiction: 'Global / International',
    status: 'Certified',
    progressPercent: 100,
    certifiedDate: 'June 18, 2026',
    nextAuditDate: 'June 2027',
    auditor: 'Bird & Bird LLP / Aether European Sovereign Advisory Syndicate',
    aetherGuardrail: 'Leverages Canadian statutory adequacy status under Article 45; guarantees zero re-transfer of European data to US cloud jurisdictions.',
    controlsAuditedCount: 72,
    controlsTotalCount: 72,
    badgeTone: 'emerald',
    executiveSummary: 'Full legal certification confirming that European corporations can process sensitive customer data on AETHER Canadian infrastructure without Standard Contractual Clauses (SCCs).',
    sovereignImpact: 'Positions Canada as the premier sovereign safe-haven for European enterprises seeking transatlantic AI training free from US CLOUD Act subpoena reach.',
    documentationLinks: [
      {
        id: 'doc-gdpr-legal-opinion',
        title: 'European Transatlantic Data Transfer Legal Opinion & Adequacy Binding',
        docId: 'GDPR-ADEQ-OPIN-2026',
        type: 'whitepaper',
        description: 'Detailed analysis of CJEU Schrems II jurisprudence and why Canadian sovereign hosting satisfies all Article 45 requirements.',
        verifiedAt: '2026-06-18 14:15 CEST',
        sha256: 'fedcba9876543210fedcba9876543210fedcba9876543210fedcba9876543210'
      },
      {
        id: 'doc-gdpr-binder-3.1',
        title: 'Doc 3.1: Executive Whitepaper — AI Data Sovereignty & US CLOUD Act',
        docId: 'Doc 3.1',
        type: 'binder',
        binderNumber: 3,
        description: 'Examines international cross-border sovereignty and European data residency compliance.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '3344556677889900aabbccddeeff0011223344556677889900aabbccddeeff00'
      }
    ],
    keyControls: [
      {
        id: 'Art. 32',
        domain: 'Security of Processing',
        requirement: 'Pseudonymisation, encryption, and ability to ensure ongoing confidentiality, integrity, and availability.',
        aetherImplementation: 'Zero-Egress compute boundaries and hardware-level memory encryption for all tenant compute jobs.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'nist-800-53',
    code: 'NIST SP 800-53 Rev. 5',
    name: 'NIST SP 800-53',
    fullName: 'Security and Privacy Controls for Information Systems and Organizations',
    governingBody: 'National Institute of Standards and Technology (NIST)',
    category: 'Cloud & Infrastructure Security',
    jurisdiction: 'United States Interoperability',
    status: 'In Progress',
    progressPercent: 74,
    certifiedDate: 'Target: Q1 2027',
    nextAuditDate: 'December 2026',
    auditor: 'Palo Alto Networks Cyber Advisory & Internal Audit Syndicate',
    aetherGuardrail: 'Control baseline mapping across all 20 control families; zero-trust architecture aligned with NIST SP 800-207.',
    controlsAuditedCount: 228,
    controlsTotalCount: 308,
    badgeTone: 'amber',
    executiveSummary: 'Implementation roadmap aligned with FedRAMP High baseline; 228 controls verified as fully active, remaining 80 in validation.',
    sovereignImpact: 'Ensures defense and critical infrastructure contractors can cross-validate security controls using standard North American criteria.',
    documentationLinks: [
      {
        id: 'doc-nist80053-matrix',
        title: 'AETHER NIST SP 800-53 Rev. 5 Control Implementation Matrix',
        docId: 'NIST-800-53-R5-MATRIX',
        type: 'policy',
        description: 'Direct mapping of AETHER hardware hypervisor, liquid immersion controls, and access policies against NIST 800-53 families.',
        verifiedAt: '2026-08-19 11:00 EDT',
        sha256: '11223344556677889900aabbccddeeff11223344556677889900aabbccddeeff'
      }
    ],
    keyControls: [
      {
        id: 'IA-2(1)',
        domain: 'Identification & Auth',
        requirement: 'Multi-factor authentication using out-of-band hardware tokens for network access to privileged accounts.',
        aetherImplementation: 'Hardware FIPS-validated tokens mandatory across all management subnets.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'cmmc-level-2',
    code: 'CMMC Level 2 / NIST 800-171',
    name: 'CMMC Level 2',
    fullName: 'Cybersecurity Maturity Model Certification (CMMC Level 2 - Advanced / Controlled Unclassified Info)',
    governingBody: 'US Department of Defense (DoD) & Cyber AB',
    category: 'Federal & Defense',
    jurisdiction: 'United States Interoperability',
    status: 'In Progress',
    progressPercent: 68,
    certifiedDate: 'Target: Q2 2027',
    nextAuditDate: 'January 2027 (C3PAO Formal Assessment)',
    auditor: 'Redspin C3PAO Syndicate',
    aetherGuardrail: 'Safeguarding Controlled Unclassified Information (CUI) for Canadian defense aerospace contractors (e.g. CAE, Bombardier, MDA Space).',
    controlsAuditedCount: 75,
    controlsTotalCount: 110,
    badgeTone: 'amber',
    executiveSummary: 'Pre-assessment complete across 110 NIST SP 800-171 controls; closing out remaining incident response drill criteria prior to C3PAO audit.',
    sovereignImpact: 'Allows Canadian prime defense contractors to fulfill Pentagon supply-chain mandates without exporting proprietary models to US cloud providers.',
    documentationLinks: [
      {
        id: 'doc-cmmc-gap',
        title: 'CMMC Level 2 Pre-Assessment & System Security Plan Gap Audit',
        docId: 'CMMC-L2-PRE-2026',
        type: 'audit_report',
        description: 'Comprehensive readiness assessment conducted by authorized defense advisory team.',
        verifiedAt: '2026-09-05 13:45 EDT',
        sha256: '9900112233445566778899001122334455667788990011223344556677889900'
      }
    ],
    keyControls: [
      {
        id: '3.13.11',
        domain: 'System & Comms Protection',
        requirement: 'FIPS-validated cryptography to protect confidentiality of CUI at rest and in transit.',
        aetherImplementation: 'End-to-end AES-256 hardware encryption in transit across all pod nodes.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'us-cloud-act-shield',
    code: 'SOVEREIGN-SHIELD',
    name: 'US CLOUD Act Immunity',
    fullName: 'Extraterritorial Sovereignty Protection & Clarifying Lawful Overseas Use of Data Act Immunity',
    governingBody: 'Government of Canada & Sovereign Legal Advisory Council',
    category: 'Data Privacy & Sovereignty',
    jurisdiction: 'Canada (Federal)',
    status: 'Certified',
    progressPercent: 100,
    certifiedDate: 'September 17, 2026',
    nextAuditDate: 'Permanent Architectural Guarantee',
    auditor: 'Osler, Hoskin & Harcourt LLP / McCarthy Tétrault LLP Legal Opinion',
    aetherGuardrail: '100% Canadian equity ownership, Canadian board majority, Canadian-cleared SREs, zero US parent corporate nexus, zero US cloud interconnect.',
    controlsAuditedCount: 30,
    controlsTotalCount: 30,
    badgeTone: 'cyan',
    executiveSummary: 'Statutory and structural guarantee: AETHER is legally immune from extraterritorial US CLOUD Act Section 2713 search warrants and subpoenas.',
    sovereignImpact: 'The absolute core differentiator: hyperscaler Canadian regions (AWS Canada Central, Azure Canada) remain subject to secret US court warrants; AETHER does not.',
    documentationLinks: [
      {
        id: 'doc-cloud-act-whitepaper',
        title: 'Doc 3.1: Executive Whitepaper — AI Data Sovereignty & US CLOUD Act',
        docId: 'Doc 3.1',
        type: 'binder',
        binderNumber: 3,
        description: 'Definitive 45-page legal whitepaper proving why US hyperscalers cannot provide true sovereignty under Title 18 U.S.C. § 2713.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '3344556677889900aabbccddeeff0011223344556677889900aabbccddeeff00'
      },
      {
        id: 'doc-structure-binder-1.1',
        title: 'Doc 1.1: Certificate of Incorporation & Corporate Structure',
        docId: 'Doc 1.1',
        type: 'binder',
        binderNumber: 1,
        description: 'Bylaws and corporate articles restricting foreign parent ownership and mandating Canadian sovereign governance.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b'
      }
    ],
    keyControls: [
      {
        id: 'SOV-01',
        domain: 'Corporate Nexus Isolation',
        requirement: 'Zero ownership or operational control by any entity subject to US jurisdiction.',
        aetherImplementation: '100% Canadian incorporation under CBCA; no US subsidiaries or parent entities.',
        status: 'COMPLIANT'
      },
      {
        id: 'SOV-02',
        domain: 'Subpoena Warrant Response',
        requirement: 'Mandatory refusal and immediate notification of Canadian Solicitor General if foreign subpoena served.',
        aetherImplementation: 'Statutory defense protocols embedded in corporate bylaws and customer service agreements.',
        status: 'COMPLIANT'
      }
    ]
  },
  {
    id: 'hipaa-cross-border',
    code: 'HIPAA / HITECH (US)',
    name: 'HIPAA (US)',
    fullName: 'Health Insurance Portability and Accountability Act (US Healthcare Interoperability)',
    governingBody: 'US Department of Health and Human Services (HHS)',
    category: 'Healthcare & Life Sciences',
    jurisdiction: 'United States Interoperability',
    status: 'Gap',
    progressPercent: 20,
    certifiedDate: 'Architectural Gap Mandate',
    nextAuditDate: 'N/A (Sovereignty Deliberate Policy)',
    auditor: 'Aether Privacy & Architecture Board',
    aetherGuardrail: 'Intentional sovereign architecture policy: AETHER deliberately does not host US-origin PHI or execute standard US HIPAA Business Associate Agreements (BAAs) to avoid US court jurisdictional hooks.',
    controlsAuditedCount: 16,
    controlsTotalCount: 80,
    badgeTone: 'rose',
    executiveSummary: 'Documented Policy Gap: AETHER does not sign US HIPAA BAAs because doing so would introduce extraterritorial legal exposure. US tenants must use isolated bilateral enclave proxies.',
    sovereignImpact: 'Protects the integrity of Canadian health data enclaves by preventing foreign regulatory entanglements or cross-border discovery motions.',
    documentationLinks: [
      {
        id: 'doc-hipaa-gap-policy',
        title: 'Doc 3.1: Executive Whitepaper — AI Data Sovereignty (Jurisdictional Boundaries)',
        docId: 'Doc 3.1',
        type: 'binder',
        binderNumber: 3,
        description: 'Explains the deliberate architectural policy of rejecting foreign HIPAA BAAs to preserve Canadian statutory immunity.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '3344556677889900aabbccddeeff0011223344556677889900aabbccddeeff00'
      }
    ],
    keyControls: [
      {
        id: 'HIPAA-BAA-01',
        domain: 'Business Associate Agreement',
        requirement: 'Execution of standard US Department of HHS Business Associate Agreement.',
        aetherImplementation: 'REJECTED BY DESIGN: Exclusively Canadian PHIPA / PIPEDA agreements executed. US healthcare entities must process via de-identified synthetic proxies.',
        status: 'GAP_DOCUMENTED'
      }
    ]
  },
  {
    id: 'itar-egress',
    code: 'ITAR / US Munitions',
    name: 'ITAR (US Defense)',
    fullName: 'International Traffic in Arms Regulations (US Directorate of Defense Trade Controls)',
    governingBody: 'US Department of State (DDTC)',
    category: 'Federal & Defense',
    jurisdiction: 'United States Interoperability',
    status: 'Gap',
    progressPercent: 15,
    certifiedDate: 'Architectural Gap Mandate',
    nextAuditDate: 'N/A (Sovereignty Deliberate Policy)',
    auditor: 'Aether Legal & National Security Council',
    aetherGuardrail: 'Intentional Policy Gap: AETHER does not host raw ITAR-controlled US munitions data; Canadian defense tenants must operate under the Canadian Controlled Goods Program (CGP) and Defence Production Act.',
    controlsAuditedCount: 12,
    controlsTotalCount: 75,
    badgeTone: 'rose',
    executiveSummary: 'Documented Policy Gap: ITAR requires foreign extraterritorial reporting and US State Department registration that contradicts Canadian sovereign immunity. Handled under Canadian CGP instead.',
    sovereignImpact: 'Prevents US State Department unilateral seizure orders from impacting Canadian defense compute infrastructure.',
    documentationLinks: [
      {
        id: 'doc-cgp-binding',
        title: 'Canadian Controlled Goods Program (CGP) Operational Accord',
        docId: 'CGP-DPA-CAN-2026',
        type: 'policy',
        description: 'Authoritative policy detailing Canadian Controlled Goods Program registration in lieu of direct ITAR registration.',
        verifiedAt: '2026-08-11 16:00 EDT',
        sha256: 'aa112233445566778899aabbccddeeffaa112233445566778899aabbccddeeff'
      },
      {
        id: 'doc-itar-binder-3.3',
        title: 'Doc 3.3: PIPEDA & Protected B Data Isolation Audit Record',
        docId: 'Doc 3.3',
        type: 'binder',
        binderNumber: 3,
        description: 'Details CGP Level 2 clearance protocols and Canadian Eyes Only defense compute enclaves.',
        verifiedAt: '2026-09-17 04:06 EDT',
        sha256: '9f83ac01bb4542d9921c81ef402941fa902184adcb123e4a500918cf112a9e87'
      }
    ],
    keyControls: [
      {
        id: 'ITAR-120.17',
        domain: 'US Person Restriction',
        requirement: 'Mandate restricting technical data access strictly to US persons.',
        aetherImplementation: 'REJECTED IN FAVOR OF CANADIAN LAW: Replaced with Canadian Citizen and Cleared SRE restrictions under Canadian Controlled Goods Program.',
        status: 'GAP_DOCUMENTED'
      }
    ]
  },
  {
    id: 'csa-star-level-2',
    code: 'CSA STAR Level 2',
    name: 'CSA STAR Level 2',
    fullName: 'Cloud Security Alliance Security Trust Assurance and Risk (Attestation & Certification)',
    governingBody: 'Cloud Security Alliance (CSA)',
    category: 'Cloud & Infrastructure Security',
    jurisdiction: 'Global / International',
    status: 'Certified',
    progressPercent: 100,
    certifiedDate: 'August 18, 2026',
    nextAuditDate: 'August 2027',
    auditor: 'Ernst & Young LLP / CSA Accredited Assessor',
    aetherGuardrail: 'Cloud Controls Matrix (CCM v4.0) publication with third-party independent assurance verification.',
    controlsAuditedCount: 197,
    controlsTotalCount: 197,
    badgeTone: 'emerald',
    executiveSummary: 'CSA STAR Level 2 Attestation combining SOC 2 Type II criteria with Cloud Controls Matrix v4.0 domain controls.',
    sovereignImpact: 'Provides public registry listing on CSA STAR verifying AETHER transparency and zero-trust engineering.',
    documentationLinks: [
      {
        id: 'doc-csa-star-registry',
        title: 'CSA STAR Level 2 Public Attestation & Registry Entry',
        docId: 'CSA-STAR-AETHER-2026',
        type: 'certificate',
        description: 'Official CSA STAR public registry listing detailing 197 CCM v4.0 control implementations.',
        verifiedAt: '2026-08-18 12:00 EDT',
        sha256: 'ccddeeff00112233445566778899aabbccddeeff00112233445566778899aabb'
      }
    ],
    keyControls: [
      {
        id: 'CCM-IVS-04',
        domain: 'Infrastructure & Virtualization',
        requirement: 'Protection against unauthorized data access during hypervisor multitenancy execution.',
        aetherImplementation: 'Hardware root-of-trust with confidential compute attestation reported directly to CSA register.',
        status: 'COMPLIANT'
      }
    ]
  }
];

export interface ComplianceSummaryStats {
  totalFrameworks: number;
  certifiedCount: number;
  inProgressCount: number;
  gapCount: number;
  certifiedPercentage: number;
  overallComplianceScore: number;
  totalControlsAudited: number;
  totalControlsTracked: number;
  lastMatrixAuditTimestamp: string;
}

export const getComplianceSummary = (): ComplianceSummaryStats => {
  const total = REGULATORY_FRAMEWORKS.length;
  const certified = REGULATORY_FRAMEWORKS.filter((f) => f.status === 'Certified').length;
  const inProgress = REGULATORY_FRAMEWORKS.filter((f) => f.status === 'In Progress').length;
  const gap = REGULATORY_FRAMEWORKS.filter((f) => f.status === 'Gap').length;

  const totalControlsAudited = REGULATORY_FRAMEWORKS.reduce((acc, f) => acc + f.controlsAuditedCount, 0);
  const totalControlsTracked = REGULATORY_FRAMEWORKS.reduce((acc, f) => acc + f.controlsTotalCount, 0);

  const averageProgress =
    REGULATORY_FRAMEWORKS.reduce((acc, f) => acc + f.progressPercent, 0) / total;

  return {
    totalFrameworks: total,
    certifiedCount: certified,
    inProgressCount: inProgress,
    gapCount: gap,
    certifiedPercentage: Math.round((certified / total) * 100),
    overallComplianceScore: Math.round(averageProgress * 10) / 10,
    totalControlsAudited,
    totalControlsTracked,
    lastMatrixAuditTimestamp: 'September 29, 2026 - 14:20 EDT'
  };
};
