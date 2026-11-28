import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  ExternalLink,
  Lock,
  Search,
  ArrowUpDown,
  Download,
  RefreshCw,
  Award,
  BookOpen,
  Scale,
  Sparkles,
  X,
  Copy,
  Check,
  Eye,
  Info,
  SlidersHorizontal,
  FolderLock,
  ChevronRight,
  CheckCheck
} from 'lucide-react';
import {
  REGULATORY_FRAMEWORKS,
  RegulatoryFramework,
  ComplianceStatus,
  DocumentationLink,
  getComplianceSummary
} from '../data/complianceData';
import { TabType } from '../types';

interface ComplianceMatrixProps {
  onNavigateTab?: (tab: TabType) => void;
  onSelectAiPrompt?: (prompt: string) => void;
}

export const ComplianceMatrix: React.FC<ComplianceMatrixProps> = ({
  onNavigateTab,
  onSelectAiPrompt
}) => {
  const [statusFilter, setStatusFilter] = useState<'ALL' | ComplianceStatus>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [jurisdictionFilter, setJurisdictionFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'status' | 'name' | 'progress' | 'controls'>('status');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Interactive selected framework for detailed drawer / modal
  const [selectedFramework, setSelectedFramework] = useState<RegulatoryFramework | null>(null);

  // Active hover tooltip tracking for documentation links
  const [hoveredDoc, setHoveredDoc] = useState<{
    link: DocumentationLink;
    framework: RegulatoryFramework;
    rect?: DOMRect;
  } | null>(null);

  // Copied hash state for user feedback
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  // Verification scan simulation
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verificationSuccess, setVerificationSuccess] = useState<boolean>(false);
  const [lastVerifiedTimestamp, setLastVerifiedTimestamp] = useState<string>('September 29, 2026 - 14:20 EDT');

  const summary = useMemo(() => getComplianceSummary(), []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    REGULATORY_FRAMEWORKS.forEach((f) => set.add(f.category));
    return ['ALL', ...Array.from(set)];
  }, []);

  const jurisdictions = useMemo(() => {
    const set = new Set<string>();
    REGULATORY_FRAMEWORKS.forEach((f) => set.add(f.jurisdiction));
    return ['ALL', ...Array.from(set)];
  }, []);

  // Filtered and sorted frameworks
  const filteredFrameworks = useMemo(() => {
    return REGULATORY_FRAMEWORKS.filter((item) => {
      // Status filter
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      // Category filter
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      // Jurisdiction filter
      if (jurisdictionFilter !== 'ALL' && item.jurisdiction !== jurisdictionFilter) return false;
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = item.name.toLowerCase().includes(q);
        const matchCode = item.code.toLowerCase().includes(q);
        const matchBody = item.governingBody.toLowerCase().includes(q);
        const matchGuardrail = item.aetherGuardrail.toLowerCase().includes(q);
        const matchSummary = item.executiveSummary.toLowerCase().includes(q);
        const matchDocs = item.documentationLinks.some((d) =>
          d.title.toLowerCase().includes(q) || (d.docId && d.docId.toLowerCase().includes(q))
        );
        return matchName || matchCode || matchBody || matchGuardrail || matchSummary || matchDocs;
      }
      return true;
    }).sort((a, b) => {
      let result = 0;
      if (sortBy === 'status') {
        const orderWeight: Record<ComplianceStatus, number> = {
          'Certified': 3,
          'In Progress': 2,
          'Gap': 1
        };
        result = orderWeight[b.status] - orderWeight[a.status];
      } else if (sortBy === 'name') {
        result = a.name.localeCompare(b.name);
      } else if (sortBy === 'progress') {
        result = b.progressPercent - a.progressPercent;
      } else if (sortBy === 'controls') {
        result = b.controlsAuditedCount - a.controlsAuditedCount;
      }
      return sortOrder === 'asc' ? -result : result;
    });
  }, [statusFilter, categoryFilter, jurisdictionFilter, searchQuery, sortBy, sortOrder]);

  const handleCopyHash = (hash: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2500);
  };

  const handleRunVerificationScan = () => {
    setIsVerifying(true);
    setVerificationSuccess(false);
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationSuccess(true);
      const now = new Date();
      setLastVerifiedTimestamp(`${now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - ${now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' })}`);
      setTimeout(() => setVerificationSuccess(false), 5000);
    }, 1200);
  };

  const handleExportJson = () => {
    const payload = {
      exportTimestamp: new Date().toISOString(),
      facility: "AETHER Sovereign Compute Systems (Ontario/Quebec Hyper-Enclave)",
      auditPosture: "100% CANADIAN DATA RESIDENCY & IMMUNITY",
      summary,
      frameworks: filteredFrameworks
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AETHER-Compliance-Matrix-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleOpenDocInBinder = (link: DocumentationLink) => {
    if (link.type === 'binder' && onNavigateTab) {
      onNavigateTab('binders');
    }
  };

  const handleQueryAdvisorOnFramework = (fw: RegulatoryFramework) => {
    if (onSelectAiPrompt) {
      onSelectAiPrompt(
        `Provide an executive regulatory & compliance risk evaluation for AETHER's implementation of ${fw.name} (${fw.code}).
- Status: ${fw.status} (${fw.progressPercent}% implemented, ${fw.controlsAuditedCount}/${fw.controlsTotalCount} controls)
- Operational Guardrail: "${fw.aetherGuardrail}"
- Sovereign Impact: "${fw.sovereignImpact}"
Evaluate legal defensibility under Canadian sovereignty mandates, comparison against US hyperscalers (AWS/Azure), and any remaining control milestones.`
      );
    }
  };

  // Status badge styling helper
  const renderStatusBadge = (status: ComplianceStatus, pulse: boolean = true) => {
    switch (status) {
      case 'Certified':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/50 bg-emerald-950/80 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-300 shadow-sm shadow-emerald-500/10">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            <span>Certified</span>
            {pulse && (
              <span className="relative flex h-1.5 w-1.5 ml-0.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              </span>
            )}
          </span>
        );
      case 'In Progress':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/50 bg-amber-950/80 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-300 shadow-sm shadow-amber-500/10">
            <Clock className="h-3.5 w-3.5 text-amber-400 animate-spin-slow" />
            <span>In Progress</span>
          </span>
        );
      case 'Gap':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/50 bg-rose-950/80 px-2.5 py-0.5 font-mono text-xs font-semibold text-rose-300 shadow-sm shadow-rose-500/10">
            <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
            <span>Gap (Sovereign Policy)</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 py-2">
      {/* Top Banner & Sovereign Attestation Header */}
      <div className="relative overflow-hidden rounded-2xl border border-cyan-900/50 bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/40 p-6 shadow-2xl backdrop-blur-md">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="absolute right-40 bottom-0 h-40 w-40 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 rounded bg-cyan-950/90 border border-cyan-500/40 px-2 py-0.5 font-bold text-cyan-300">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                SOVEREIGN STATUTORY AUDIT MATRIX
              </span>
              <span className="text-slate-600">•</span>
              <span className="font-mono text-slate-400">
                AETHER Immersion Pod Hyper-Enclave
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400 font-semibold">
                100% CANADIAN DATA RESIDENCY
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
              Regulatory Frameworks & Compliance Matrix
            </h1>
            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">
              Real-time audit posture and statutory compliance guarantees across Canadian federal mandates,
              global enterprise security standards (SOC 2, ISO 27001), defense certifications, and deliberate
              sovereign gap architectures protecting workloads from extraterritorial US subpoenas.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleRunVerificationScan}
              disabled={isVerifying}
              className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                isVerifying
                  ? 'border-cyan-500/60 bg-cyan-950/80 text-cyan-300 cursor-wait'
                  : verificationSuccess
                  ? 'border-emerald-500 bg-emerald-950/80 text-emerald-300 shadow-md shadow-emerald-500/20'
                  : 'border-slate-700 bg-slate-900/80 text-slate-200 hover:border-cyan-500/50 hover:bg-slate-800'
              }`}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isVerifying ? 'animate-spin text-cyan-400' : verificationSuccess ? 'text-emerald-400' : 'text-slate-400'}`} />
              <span>
                {isVerifying ? 'Verifying Hashes...' : verificationSuccess ? 'Hashes Verified Valid' : 'Verify Enclave Hashes'}
              </span>
            </button>

            <button
              onClick={handleExportJson}
              className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-cyan-500/50 hover:bg-slate-800 transition-colors"
            >
              <Download className="h-3.5 w-3.5 text-cyan-400" />
              <span>Export Matrix JSON</span>
            </button>

            {onNavigateTab && (
              <button
                onClick={() => onNavigateTab('binders')}
                className="flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-950/60 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-900/60 transition-colors"
              >
                <FolderLock className="h-3.5 w-3.5 text-cyan-300" />
                <span>View Corporate Binders</span>
              </button>
            )}
          </div>
        </div>

        {/* Verification Status Sub-bar */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span>Cryptographic Attestation Root:</span>
            <span className="text-slate-200 font-bold">ED25519-CAN-SOV-ENCLAVE-2026</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Last Attestation Check: <span className="text-cyan-300">{lastVerifiedTimestamp}</span></span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="text-emerald-400">Continuous 100ms Telemetry Audit Active</span>
          </div>
        </div>
      </div>

      {/* KPI Stat Cards Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="font-mono text-xs uppercase tracking-wider">Total Frameworks</span>
            <Scale className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-bold text-white">{summary.totalFrameworks}</span>
            <span className="font-mono text-xs text-slate-400">Standards Tracked</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Multi-jurisdiction sovereign matrix</p>
        </div>

        <div className="rounded-xl border border-emerald-900/40 bg-emerald-950/20 p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-emerald-400 mb-2">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold">Certified Active</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-bold text-emerald-300">{summary.certifiedCount}</span>
            <span className="font-mono text-xs text-emerald-400 font-semibold">({summary.certifiedPercentage}%)</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Unqualified clean audits & certs</p>
        </div>

        <div className="rounded-xl border border-amber-900/40 bg-amber-950/20 p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-amber-400 mb-2">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold">In Progress</span>
            <Clock className="h-4 w-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-bold text-amber-300">{summary.inProgressCount}</span>
            <span className="font-mono text-xs text-amber-400 font-semibold">Target 2026/27</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">FedRAMP, PCI-DSS, NIST 800-53</p>
        </div>

        <div className="rounded-xl border border-rose-900/40 bg-rose-950/20 p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-rose-400 mb-2">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold">Sovereign Gaps</span>
            <AlertTriangle className="h-4 w-4 text-rose-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-bold text-rose-300">{summary.gapCount}</span>
            <span className="font-mono text-xs text-rose-400 font-semibold">Policy Gaps</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Deliberate US Subpoena Shields</p>
        </div>

        <div className="col-span-2 lg:col-span-1 rounded-xl border border-cyan-900/40 bg-cyan-950/20 p-4 relative overflow-hidden">
          <div className="flex items-center justify-between text-cyan-400 mb-2">
            <span className="font-mono text-xs uppercase tracking-wider font-semibold">Controls Audited</span>
            <Award className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-bold text-cyan-300">{summary.totalControlsAudited}</span>
            <span className="font-mono text-xs text-slate-400">/ {summary.totalControlsTracked}</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-cyan-400 to-emerald-400 h-1.5 rounded-full"
              style={{ width: `${(summary.totalControlsAudited / summary.totalControlsTracked) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter, Search, and View Controls Toolbar */}
      <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 space-y-4">
        {/* Row 1: Search, Status Filter Pills & View Mode */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search frameworks (e.g. SOC2, ISO, FedRAMP, PIPEDA, audit, encryption)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950/80 pl-9 pr-8 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-300"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Status Quick Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-slate-500 mr-1 hidden sm:inline">Status:</span>
            {(['ALL', 'Certified', 'In Progress', 'Gap'] as const).map((st) => {
              const isSelected = statusFilter === st;
              return (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                    isSelected
                      ? st === 'Certified'
                        ? 'bg-emerald-950/80 border border-emerald-500 text-emerald-200 shadow-sm shadow-emerald-500/20'
                        : st === 'In Progress'
                        ? 'bg-amber-950/80 border border-amber-500 text-amber-200 shadow-sm shadow-amber-500/20'
                        : st === 'Gap'
                        ? 'bg-rose-950/80 border border-rose-500 text-rose-200 shadow-sm shadow-rose-500/20'
                        : 'bg-cyan-950/80 border border-cyan-500 text-cyan-200 shadow-sm shadow-cyan-500/20'
                      : 'border border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {st === 'ALL' ? `All (${REGULATORY_FRAMEWORKS.length})` : st}
                </button>
              );
            })}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 border border-slate-800 bg-slate-950/80 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-2.5 py-1 text-xs rounded font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Grid View
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-2.5 py-1 text-xs rounded font-medium transition-colors ${
                viewMode === 'table'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Matrix Table
            </button>
          </div>
        </div>

        {/* Row 2: Category & Jurisdiction Dropdowns + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/60 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Dropdown */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 font-mono text-[11px]">Domain:</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c === 'ALL' ? 'All Domains' : c}
                  </option>
                ))}
              </select>
            </div>

            {/* Jurisdiction Dropdown */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 font-mono text-[11px]">Jurisdiction:</span>
              <select
                value={jurisdictionFilter}
                onChange={(e) => setJurisdictionFilter(e.target.value)}
                className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
              >
                {jurisdictions.map((j) => (
                  <option key={j} value={j}>
                    {j === 'ALL' ? 'All Jurisdictions' : j}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Sort Controls */}
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-mono text-[11px]">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-slate-200 focus:border-cyan-500 focus:outline-none"
            >
              <option value="status">Status (Certified First)</option>
              <option value="progress">Implementation Progress %</option>
              <option value="controls">Controls Audited Count</option>
              <option value="name">Framework Name</option>
            </select>
            <button
              onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
              title="Toggle Sort Order"
              className="p-1 rounded border border-slate-700 bg-slate-950 text-slate-400 hover:text-slate-200"
            >
              <ArrowUpDown className="h-3.5 w-3.5" />
            </button>
            <span className="text-slate-500 font-mono text-[11px]">
              Showing {filteredFrameworks.length} of {REGULATORY_FRAMEWORKS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFrameworks.map((fw) => {
            const isCertified = fw.status === 'Certified';
            const isInProgress = fw.status === 'In Progress';
            const isGap = fw.status === 'Gap';

            return (
              <div
                key={fw.id}
                onClick={() => setSelectedFramework(fw)}
                className={`group relative rounded-xl border p-5 flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                  isCertified
                    ? 'border-slate-800 bg-slate-900/60 hover:border-emerald-500/50 hover:bg-slate-900/90 hover:shadow-lg hover:shadow-emerald-950/20'
                    : isInProgress
                    ? 'border-slate-800 bg-slate-900/60 hover:border-amber-500/50 hover:bg-slate-900/90 hover:shadow-lg hover:shadow-amber-950/20'
                    : 'border-slate-800/90 bg-slate-950/80 hover:border-rose-500/50 hover:bg-slate-900/90 hover:shadow-lg hover:shadow-rose-950/20'
                }`}
              >
                {/* Header: Code, Category & Status Badge */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-cyan-400">
                          {fw.code}
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className="text-[11px] text-slate-400 font-medium truncate max-w-[140px]">
                          {fw.governingBody}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-bold text-white group-hover:text-cyan-200 transition-colors mt-0.5">
                        {fw.name}
                      </h3>
                    </div>
                    <div>{renderStatusBadge(fw.status)}</div>
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {fw.executiveSummary}
                  </p>

                  {/* Progress Bar & Control Count */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Controls Audited:</span>
                      <span className="text-slate-200 font-semibold">
                        {fw.controlsAuditedCount} / {fw.controlsTotalCount} ({fw.progressPercent}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-500 ${
                          isCertified
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                            : isInProgress
                            ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
                            : 'bg-rose-500'
                        }`}
                        style={{ width: `${fw.progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* AETHER Operational Guardrail Snippet */}
                  <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5 text-[11px] space-y-1">
                    <span className="font-mono text-[10px] font-semibold text-cyan-400 uppercase tracking-wider block">
                      AETHER Operational Guardrail:
                    </span>
                    <p className="text-slate-300 line-clamp-2">
                      {fw.aetherGuardrail}
                    </p>
                  </div>
                </div>

                {/* Footer: Documentation Links & Tooltip Trigger Area */}
                <div className="pt-4 mt-3 border-t border-slate-800/70 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
                      <FileText className="h-3 w-3 text-cyan-400" />
                      Documentation & Proof ({fw.documentationLinks.length})
                    </span>
                    <span className="text-[10px] text-cyan-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                      Details & Controls <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>

                  {/* Documentation Link Badges with Hover Tooltips */}
                  <div className="flex flex-wrap gap-1.5">
                    {fw.documentationLinks.map((link) => (
                      <div
                        key={link.id}
                        className="relative"
                        onMouseEnter={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setHoveredDoc({ link, framework: fw, rect });
                        }}
                        onMouseLeave={() => setHoveredDoc(null)}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (link.type === 'binder' && onNavigateTab) {
                            onNavigateTab('binders');
                          } else {
                            setSelectedFramework(fw);
                          }
                        }}
                      >
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 rounded bg-slate-800/90 hover:bg-cyan-950 hover:border-cyan-500/50 border border-slate-700/80 px-2 py-1 text-[11px] font-mono text-cyan-300 transition-colors"
                        >
                          <BookOpen className="h-3 w-3 text-cyan-400" />
                          <span className="truncate max-w-[130px]">{link.docId || link.title}</span>
                          <ExternalLink className="h-2.5 w-2.5 text-slate-500" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Auditor & Jurisdiction Info */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1">
                    <span className="truncate max-w-[180px]">
                      {fw.auditor ? `Auditor: ${fw.auditor.split(' ')[0]}` : fw.jurisdiction}
                    </span>
                    <span className="text-slate-400">
                      {fw.certifiedDate || fw.nextAuditDate}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Dynamic Matrix Table View */}
      {viewMode === 'table' && (
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 shadow-xl">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-slate-800 bg-slate-950 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="py-3 px-4">Framework / Code</th>
                <th className="py-3 px-4">Domain & Jurisdiction</th>
                <th className="py-3 px-4">Implementation Status</th>
                <th className="py-3 px-4">Controls & Progress</th>
                <th className="py-3 px-4">Documentation Links (Hover for Proof)</th>
                <th className="py-3 px-4">AETHER Infrastructure Guardrail</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {filteredFrameworks.map((fw) => (
                <tr
                  key={fw.id}
                  onClick={() => setSelectedFramework(fw)}
                  className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                >
                  {/* Framework / Code */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {fw.name}
                    </div>
                    <div className="font-mono text-[10px] text-cyan-400">{fw.code}</div>
                    <div className="text-[10px] text-slate-400 truncate max-w-[180px]">{fw.governingBody}</div>
                  </td>

                  {/* Domain & Jurisdiction */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="text-slate-200 font-medium">{fw.category}</div>
                    <div className="font-mono text-[10px] text-slate-400">{fw.jurisdiction}</div>
                  </td>

                  {/* Implementation Status */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {renderStatusBadge(fw.status, false)}
                    <div className="font-mono text-[10px] text-slate-400 mt-1">
                      {fw.certifiedDate || fw.nextAuditDate}
                    </div>
                  </td>

                  {/* Controls & Progress */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white text-xs">{fw.progressPercent}%</span>
                      <span className="text-[10px] font-mono text-slate-400">
                        ({fw.controlsAuditedCount}/{fw.controlsTotalCount})
                      </span>
                    </div>
                    <div className="w-24 bg-slate-800 rounded-full h-1.5 mt-1 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full ${
                          fw.status === 'Certified'
                            ? 'bg-emerald-400'
                            : fw.status === 'In Progress'
                            ? 'bg-amber-400'
                            : 'bg-rose-500'
                        }`}
                        style={{ width: `${fw.progressPercent}%` }}
                      />
                    </div>
                  </td>

                  {/* Documentation Links with Tooltips */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {fw.documentationLinks.map((link) => (
                        <span
                          key={link.id}
                          onMouseEnter={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            setHoveredDoc({ link, framework: fw, rect });
                          }}
                          onMouseLeave={() => setHoveredDoc(null)}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (link.type === 'binder' && onNavigateTab) {
                              onNavigateTab('binders');
                            } else {
                              setSelectedFramework(fw);
                            }
                          }}
                          className="inline-flex items-center gap-1 rounded bg-slate-800/80 hover:bg-cyan-950 border border-slate-700 px-2 py-0.5 text-[11px] font-mono text-cyan-300 transition-colors"
                        >
                          <BookOpen className="h-2.5 w-2.5 text-cyan-400" />
                          <span>{link.docId || 'Doc'}</span>
                          <ExternalLink className="h-2 w-2 text-slate-500" />
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* AETHER Infrastructure Guardrail */}
                  <td className="py-3.5 px-4 max-w-xs">
                    <p className="text-[11px] text-slate-300 line-clamp-2">
                      {fw.aetherGuardrail}
                    </p>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFramework(fw);
                      }}
                      className="rounded border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-cyan-300 hover:border-cyan-500 hover:bg-cyan-950 transition-colors"
                    >
                      Audit Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Floating Hover Tooltip for Documentation Links */}
      {hoveredDoc && hoveredDoc.rect && (
        <div
          style={{
            position: 'fixed',
            left: `${Math.min(window.innerWidth - 380, Math.max(20, hoveredDoc.rect.left - 40))}px`,
            top: `${Math.min(window.innerHeight - 260, hoveredDoc.rect.bottom + 8)}px`,
            zIndex: 9999
          }}
          className="w-96 rounded-xl border border-cyan-500/50 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-xl pointer-events-auto transition-all animate-in fade-in zoom-in-95 duration-150 ring-1 ring-cyan-500/20"
          onMouseEnter={() => {}}
          onMouseLeave={() => setHoveredDoc(null)}
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2">
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-cyan-400 flex items-center gap-1">
                  <FileText className="h-3 w-3 text-cyan-400" />
                  {hoveredDoc.link.type.toUpperCase().replace('_', ' ')} VERIFICATION
                </span>
                <h4 className="font-bold text-xs text-white mt-0.5">
                  {hoveredDoc.link.title}
                </h4>
              </div>
              {hoveredDoc.link.docId && (
                <span className="rounded bg-cyan-950 border border-cyan-500/40 px-1.5 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                  {hoveredDoc.link.docId}
                </span>
              )}
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed">
              {hoveredDoc.link.description}
            </p>

            {/* Cryptographic SHA-256 seal */}
            <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2 space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <Lock className="h-3 w-3" />
                  SHA-256 Attestation Seal
                </span>
                <button
                  onClick={(e) => handleCopyHash(hoveredDoc.link.sha256, e)}
                  className="flex items-center gap-1 text-cyan-300 hover:text-white"
                >
                  {copiedHash === hoveredDoc.link.sha256 ? (
                    <>
                      <Check className="h-2.5 w-2.5 text-emerald-400" />
                      <span className="text-[9px] text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-2.5 w-2.5" />
                      <span className="text-[9px]">Copy Hash</span>
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-[9px] text-slate-400 break-all bg-slate-950 p-1 rounded border border-slate-800/60">
                {hoveredDoc.link.sha256}
              </p>
              <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between pt-0.5">
                <span>Timestamp:</span>
                <span className="text-slate-300">{hoveredDoc.link.verifiedAt}</span>
              </div>
            </div>

            {/* Quick Action in Tooltip */}
            <div className="pt-1 flex items-center justify-between text-[11px]">
              <span className="text-slate-400 font-mono text-[10px]">
                Parent: {hoveredDoc.framework.name}
              </span>
              {hoveredDoc.link.type === 'binder' && onNavigateTab ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigateTab('binders');
                  }}
                  className="text-cyan-400 hover:text-cyan-200 font-semibold flex items-center gap-1 text-xs"
                >
                  Open in Binders <ExternalLink className="h-3 w-3" />
                </button>
              ) : (
                <span className="text-emerald-400 font-mono text-[10px] flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> Enclave Verified
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Selected Framework Modal / Slide-over Drawer */}
      {selectedFramework && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-cyan-500/40 bg-slate-950 p-6 sm:p-8 shadow-2xl ring-1 ring-cyan-500/20 text-slate-200">
            {/* Close Button */}
            <button
              onClick={() => setSelectedFramework(null)}
              className="absolute right-5 top-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-3 border-b border-slate-800 pb-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded bg-cyan-950 border border-cyan-500/40 px-2 py-0.5 font-bold text-cyan-300">
                  {selectedFramework.code}
                </span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-400">{selectedFramework.category}</span>
                <span className="text-slate-600">•</span>
                <span className="text-amber-400 font-semibold">{selectedFramework.jurisdiction}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-2xl font-extrabold text-white">
                    {selectedFramework.name}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {selectedFramework.fullName}
                  </p>
                </div>
                <div>{renderStatusBadge(selectedFramework.status)}</div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="py-6 space-y-6">
              {/* Executive Summary & Sovereign Impact */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                    <Info className="h-4 w-4" />
                    Executive Audit Scope
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedFramework.executiveSummary}
                  </p>
                  <div className="pt-2 border-t border-slate-800/80 font-mono text-[11px] text-slate-400 flex justify-between">
                    <span>Auditor:</span>
                    <span className="text-slate-200 font-semibold">{selectedFramework.auditor || 'Internal SRE & Legal'}</span>
                  </div>
                </div>

                <div className="rounded-xl border border-cyan-900/40 bg-cyan-950/20 p-4 space-y-2">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4" />
                    Sovereign Strategic Impact
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedFramework.sovereignImpact}
                  </p>
                  <div className="pt-2 border-t border-slate-800/80 font-mono text-[11px] text-slate-400 flex justify-between">
                    <span>Next Review Cycle:</span>
                    <span className="text-cyan-300 font-semibold">{selectedFramework.nextAuditDate || 'Continuous'}</span>
                  </div>
                </div>
              </div>

              {/* AETHER Liquid Infrastructure Guardrail */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 space-y-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
                  AETHER Operational Implementation Guardrail
                </span>
                <p className="text-xs text-slate-200 leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-800 font-mono">
                  {selectedFramework.aetherGuardrail}
                </p>
              </div>

              {/* Key Controls Implementation Table */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                    <SlidersHorizontal className="h-4 w-4 text-cyan-400" />
                    Key Controls & Audit Status ({selectedFramework.keyControls.length} Highlighted Controls)
                  </h4>
                  <span className="font-mono text-xs text-slate-400">
                    {selectedFramework.controlsAuditedCount} / {selectedFramework.controlsTotalCount} controls total ({selectedFramework.progressPercent}%)
                  </span>
                </div>

                <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-800 bg-slate-900/80 font-mono text-[10px] uppercase text-slate-400">
                      <tr>
                        <th className="py-2.5 px-3">Control ID</th>
                        <th className="py-2.5 px-3">Domain</th>
                        <th className="py-2.5 px-3">Regulatory Requirement</th>
                        <th className="py-2.5 px-3">AETHER Implementation</th>
                        <th className="py-2.5 px-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      {selectedFramework.keyControls.map((ctrl) => (
                        <tr key={ctrl.id} className="hover:bg-slate-900/40">
                          <td className="py-2.5 px-3 font-mono font-bold text-cyan-300 whitespace-nowrap">
                            {ctrl.id}
                          </td>
                          <td className="py-2.5 px-3 font-medium text-slate-200 whitespace-nowrap">
                            {ctrl.domain}
                          </td>
                          <td className="py-2.5 px-3 text-slate-300 max-w-xs">
                            {ctrl.requirement}
                          </td>
                          <td className="py-2.5 px-3 text-slate-200 max-w-xs font-mono text-[11px]">
                            {ctrl.aetherImplementation}
                          </td>
                          <td className="py-2.5 px-3 text-right whitespace-nowrap">
                            {ctrl.status === 'COMPLIANT' ? (
                              <span className="inline-flex items-center gap-1 rounded bg-emerald-950/80 border border-emerald-500/50 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                                <Check className="h-3 w-3" /> COMPLIANT
                              </span>
                            ) : ctrl.status === 'IN_REVIEW' ? (
                              <span className="inline-flex items-center gap-1 rounded bg-amber-950/80 border border-amber-500/50 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                                <Clock className="h-3 w-3" /> IN REVIEW
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded bg-rose-950/80 border border-rose-500/50 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-300">
                                <AlertTriangle className="h-3 w-3" /> GAP LOGGED
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Documentation Links & Attestation Hashes */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-cyan-400" />
                  Documentation Links & Cryptographic Attestation Evidences
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedFramework.documentationLinks.map((link) => (
                    <div
                      key={link.id}
                      className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2.5 hover:border-cyan-500/40 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase text-cyan-400">
                            {link.type.toUpperCase().replace('_', ' ')}
                          </span>
                          <h5 className="font-bold text-xs text-white mt-0.5">
                            {link.title}
                          </h5>
                        </div>
                        {link.docId && (
                          <span className="rounded bg-cyan-950 border border-cyan-500/40 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                            {link.docId}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {link.description}
                      </p>

                      <div className="rounded bg-slate-950 p-2 border border-slate-800 text-[10px] space-y-1">
                        <div className="flex items-center justify-between text-slate-400 font-mono">
                          <span className="flex items-center gap-1 text-emerald-400">
                            <Lock className="h-3 w-3" /> SHA-256
                          </span>
                          <button
                            onClick={(e) => handleCopyHash(link.sha256, e)}
                            className="flex items-center gap-1 text-cyan-300 hover:text-white"
                          >
                            {copiedHash === link.sha256 ? (
                              <>
                                <Check className="h-2.5 w-2.5 text-emerald-400" />
                                <span className="text-emerald-400">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-2.5 w-2.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p className="font-mono text-[9px] text-slate-400 break-all">
                          {link.sha256}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] font-mono text-slate-400">
                          {link.verifiedAt}
                        </span>
                        {link.type === 'binder' && onNavigateTab && (
                          <button
                            onClick={() => {
                              setSelectedFramework(null);
                              onNavigateTab('binders');
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-100"
                          >
                            View in Binders <ExternalLink className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer with Actions */}
            <div className="border-t border-slate-800 pt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="font-mono text-xs text-slate-400 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                <span>Root Enclave Status: Sealed & Audited</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleQueryAdvisorOnFramework(selectedFramework)}
                  className="flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-950/60 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-900/60 transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Consult Gemini Advisor on {selectedFramework.name}</span>
                </button>

                <button
                  onClick={() => setSelectedFramework(null)}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
