import React, { useState } from 'react';
import {
  CORPORATE_BINDERS,
  CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE,
  STATUTORY_COMPLIANCE_BINDINGS,
  RAW_ASCII_BINDERS_MANIFEST,
  BinderDocument,
  BinderSection
} from '../data/bindersData';
import { TabType } from '../types';
import {
  FolderLock,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  ArrowUpRight,
  Search,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Layers,
  Lock,
  Building2,
  Scale,
  DollarSign,
  Cpu,
  Megaphone,
  Printer,
  Calendar,
  MapPin,
  Clock
} from 'lucide-react';

interface CorporateBindersViewProps {
  onNavigateTab: (tab: TabType) => void;
  onSelectAiPrompt?: (prompt: string) => void;
}

export const CorporateBindersView: React.FC<CorporateBindersViewProps> = ({
  onNavigateTab,
  onSelectAiPrompt,
}) => {
  const [selectedBinderNum, setSelectedBinderNum] = useState<number>(1);
  const [selectedDocId, setSelectedDocId] = useState<string>('doc-1-4'); // Default to CPPIB Commitment Letter
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedAscii, setCopiedAscii] = useState<boolean>(false);
  const [copiedDoc, setCopiedDoc] = useState<boolean>(false);
  const [activeViewMode, setActiveViewMode] = useState<'document' | 'cppib_letter' | 'statutory_matrix' | 'manifest_ascii'>('document');

  const copyAsciiManifest = () => {
    navigator.clipboard.writeText(RAW_ASCII_BINDERS_MANIFEST);
    setCopiedAscii(true);
    setTimeout(() => setCopiedAscii(false), 2000);
  };

  const currentBinder = CORPORATE_BINDERS.find((b) => b.binderNumber === selectedBinderNum) || CORPORATE_BINDERS[0];
  
  // Find currently selected document
  const allDocs = CORPORATE_BINDERS.flatMap((b) => b.documents);
  const selectedDoc = allDocs.find((d) => d.id === selectedDocId) || currentBinder.documents[0];

  const copyDocumentContent = (doc: BinderDocument) => {
    const text = `AETHER CORPORATE BINDERS — ${doc.binderName}
${doc.docNumber}: ${doc.title}
Status: ${doc.status} | Filed: ${doc.dateFiled}
Signatories: ${doc.signatories.join(', ')}

SUMMARY:
${doc.summary}

DOCUMENT TEXT:
${doc.content}`;
    navigator.clipboard.writeText(text);
    setCopiedDoc(true);
    setTimeout(() => setCopiedDoc(false), 2000);
  };

  const filteredDocs = currentBinder.documents.filter((doc) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      doc.title.toLowerCase().includes(q) ||
      doc.docNumber.toLowerCase().includes(q) ||
      doc.summary.toLowerCase().includes(q) ||
      doc.content.toLowerCase().includes(q)
    );
  });

  const getBinderIcon = (num: number) => {
    switch (num) {
      case 1:
        return Scale;
      case 2:
        return DollarSign;
      case 3:
        return ShieldCheck;
      case 4:
        return Cpu;
      case 5:
        return Megaphone;
      default:
        return FolderLock;
    }
  };

  return (
    <div className="space-y-8 py-4">
      {/* Sovereign Header & Status Lock */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <FolderLock className="h-4 w-4 text-cyan-400" />
            <span>SOVEREIGN ARCHIVE & DATA ROOM</span>
            <span className="text-slate-600">•</span>
            <span className="bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
              <Lock className="h-3 w-3" />
              ALL SYSTEMS FILED & LOCKED
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Corporate & Regulatory Binders
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl mt-1">
            Complete institutional repository comprising 5 Master Binders, statutory isolation covenants, CPPIB lead syndicate confirmation ($73.53M CAD), and Accessible Canada Act (ACA) governance charters.
          </p>
        </div>

        {/* Global Action Controls */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs self-start lg:self-center">
          <button
            onClick={() => setActiveViewMode('cppib_letter')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 transition-all ${
              activeViewMode === 'cppib_letter'
                ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-500/20'
                : 'border border-purple-500/40 bg-purple-950/40 text-purple-300 hover:bg-purple-900/50'
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            <span>CPPIB Commitment Notice</span>
          </button>

          <button
            onClick={() => setActiveViewMode('statutory_matrix')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 transition-all ${
              activeViewMode === 'statutory_matrix'
                ? 'bg-cyan-600 text-white font-bold shadow-md shadow-cyan-500/20'
                : 'border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 hover:bg-cyan-900/50'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Statutory Matrix</span>
          </button>

          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('compliance')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-900/60 px-3.5 py-2 transition-all font-semibold"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Full Compliance Matrix (15 Frameworks)</span>
            </button>
          )}

          <button
            onClick={copyAsciiManifest}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-slate-200 hover:bg-slate-800 hover:text-white transition-colors"
          >
            {copiedAscii ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedAscii ? 'Copied Manifest' : 'Copy Manifest ASCII'}</span>
          </button>
        </div>
      </div>

      {/* Lock Audit Telemetry Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span>Archive Lock Status</span>
            <Lock className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="text-sm font-bold text-emerald-400">ALL SYSTEMS FILED & LOCKED</div>
          <div className="text-[10px] text-slate-400">Immutable Cryptographic Seal</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span>Archive Timestamp</span>
            <Clock className="h-3.5 w-3.5 text-cyan-400" />
          </div>
          <div className="text-sm font-bold text-slate-200">Sep 17, 2026 • 04:06 AM EDT</div>
          <div className="text-[10px] text-slate-400">Certified Atomic Clock Lock</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span>Sovereign Jurisdiction</span>
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
          </div>
          <div className="text-sm font-bold text-amber-300">London, Ontario, Canada</div>
          <div className="text-[10px] text-slate-400">CBCA Federal Incorporation</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span>Matrix Signature</span>
            <ShieldCheck className="h-3.5 w-3.5 text-purple-400" />
          </div>
          <div className="text-sm font-bold text-purple-300">AETHER Multi-Agent Matrix</div>
          <div className="text-[10px] text-slate-400">Dual-Key Governance Guardrail</div>
        </div>
      </div>

      {/* Main View Router */}
      {activeViewMode === 'cppib_letter' && (
        <div className="rounded-2xl border border-purple-500/40 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-purple-900/50 pb-5">
            <div>
              <span className="font-mono text-xs font-bold text-purple-400 uppercase tracking-wider">
                CONFIDENTIAL INSTITUTIONAL COMMITMENT NOTICE
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                CPP Investments (CPPIB) Allocation Confirmation
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Series A Tranche 1 Accordion Facility ($250M Cap) • $73,530,000.00 CAD Lead Allocation
              </p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <button
                onClick={() => setActiveViewMode('document')}
                className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-slate-300 hover:text-white"
              >
                Back to Binders
              </button>
              {onSelectAiPrompt && (
                <button
                  onClick={() =>
                    onSelectAiPrompt(
                      `Analyze the legal and strategic governance covenants of the CPPIB $73,530,000 CAD Allocation Notice:
- Pre-Money Valuation Cap: $1,200,000,000.00 CAD
- 1 Voting Board Seat for CPPIB
- Real-time PUE telemetry information rights
- 15% Series B Conversion Discount
- Closing: Sept 22, 2026 Escrow Wire
Evaluate the implications of CPPIB's real-time telemetry access on institutional ESG compliance and cost of capital.`
                    )
                  }
                  className="rounded-lg border border-purple-500/50 bg-purple-950 px-3 py-1.5 text-purple-300 hover:bg-purple-900 flex items-center gap-1.5"
                >
                  <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                  <span>Analyze Governance Covenants</span>
                </button>
              )}
            </div>
          </div>

          {/* Letter Body */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 font-mono text-xs text-slate-300 space-y-4 leading-relaxed overflow-x-auto">
            <div className="text-slate-400 border-b border-slate-800 pb-3 space-y-1">
              <div><strong className="text-white">TO:</strong> {CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.to}</div>
              <div><strong className="text-white">FROM:</strong> {CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.from}</div>
              <div><strong className="text-white">DATE:</strong> {CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.date}</div>
              <div><strong className="text-white">SUBJECT:</strong> <span className="text-purple-300">{CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.subject}</span></div>
            </div>

            <div className="text-sm font-bold text-white pt-2">
              Dear Investment Committee,
            </div>

            <p>
              AETHER Sovereign Compute Systems hereby formally confirms the final allocation of <strong className="text-emerald-400">SEVENTY-THREE MILLION FIVE HUNDRED THIRTY THOUSAND DOLLARS CAD ($73,530,000.00 CAD)</strong> under the Series A Tranche 1 Accordion Facility.
            </p>

            <div className="space-y-2 pt-2">
              <div className="font-bold text-cyan-400 text-sm">1. TRANSACTION TERMS</div>
              <ul className="list-disc list-inside space-y-1 pl-2 text-slate-300">
                <li><strong>Security Type:</strong> {CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.securityType}</li>
                <li><strong>Pre-Money Valuation Cap:</strong> $1,200,000,000.00 CAD</li>
                <li><strong>Pro-Rata Allocation:</strong> $73,530,000.00 CAD (29.41% of $250M Accordion)</li>
                <li><strong>Conversion Discount:</strong> {CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.conversionDiscount}</li>
                <li><strong>Liquidation Preference:</strong> {CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.liquidationPreference}</li>
              </ul>
            </div>

            <div className="space-y-2 pt-2">
              <div className="font-bold text-cyan-400 text-sm">2. GOVERNANCE &amp; RIGHTS</div>
              <ul className="list-disc list-inside space-y-1 pl-2 text-slate-300">
                <li><strong>Board Representation:</strong> {CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.boardRepresentation}</li>
                <li><strong>Information Rights:</strong> {CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.informationRights}</li>
                <li><strong>Anti-Dilution:</strong> {CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.antiDilution}</li>
              </ul>
            </div>

            <div className="space-y-2 pt-2">
              <div className="font-bold text-cyan-400 text-sm">3. CLOSING MECHANICS</div>
              <ul className="list-disc list-inside space-y-1 pl-2 text-slate-300">
                <li><strong>Escrow Wire Date:</strong> <span className="text-amber-300">{CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.escrowWireDate}</span></li>
                <li><strong>Release Date:</strong> {CPPIB_CONFIDENTIAL_COMMITMENT_NOTICE.releaseDate}</li>
              </ul>
            </div>

            {/* Signature Blocks */}
            <div className="pt-6 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-slate-500 uppercase text-[10px]">ACCEPTED AND AGREED:</div>
                <div className="h-9 border-b border-slate-600 flex items-end pb-1 font-serif italic text-cyan-300 text-sm">
                  Joshua William Arnott
                </div>
                <div className="text-slate-400 text-[11px]">
                  <strong>Joshua William Arnott</strong><br />
                  Founder &amp; Lead Architect<br />
                  AETHER Sovereign Compute Systems
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-slate-500 uppercase text-[10px]">ACCEPTED AND AGREED:</div>
                <div className="h-9 border-b border-slate-600 flex items-end pb-1 font-serif italic text-purple-300 text-sm">
                  [Institutional Signatory Verified]
                </div>
                <div className="text-slate-400 text-[11px]">
                  <strong>Investment Committee Representative</strong><br />
                  Infrastructure &amp; Energy Transition Group<br />
                  CPP Investments (CPPIB)
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeViewMode === 'statutory_matrix' && (
        <div className="rounded-2xl border border-cyan-500/40 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-wider">
                REGULATORY &amp; ACCESSIBILITY ENFORCEMENT
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                AETHER Statutory Compliance Binding Matrix
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Mandatory operational guardrails mapped to Federal and Provincial statutory frameworks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onNavigateTab && (
                <button
                  onClick={() => onNavigateTab('compliance')}
                  className="font-mono text-xs rounded-lg border border-emerald-500/50 bg-emerald-950/70 px-3 py-1.5 text-emerald-200 hover:bg-emerald-900/80 flex items-center gap-1.5"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Open Dynamic Matrix (SOC 2, ISO, FedRAMP, PIPEDA)
                </button>
              )}
              <button
                onClick={() => setActiveViewMode('document')}
                className="font-mono text-xs rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-slate-300 hover:text-white"
              >
                Back to Binders
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
            <table className="w-full text-left font-mono text-xs">
              <thead className="border-b border-slate-800 bg-slate-900/80 text-[11px] text-cyan-400 uppercase">
                <tr>
                  <th className="py-3 px-4">Act / Standard</th>
                  <th className="py-3 px-4">Enforcement Scope</th>
                  <th className="py-3 px-4">AETHER Operational Guardrail</th>
                  <th className="py-3 px-4">Jurisdiction</th>
                  <th className="py-3 px-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {STATUTORY_COMPLIANCE_BINDINGS.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">
                      {item.act}
                    </td>
                    <td className="py-3.5 px-4 text-cyan-300">
                      {item.scope}
                    </td>
                    <td className="py-3.5 px-4 text-slate-200">
                      {item.guardrail}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap">
                      {item.jurisdiction}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold">
                        <CheckCircle2 className="h-3 w-3" />
                        {item.complianceStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Primary Binder Navigation & Document Explorer */}
      <div className="space-y-6">
        {/* Binder Selector Tabs (I through V) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CORPORATE_BINDERS.map((binder) => {
            const isSelected = selectedBinderNum === binder.binderNumber;
            const IconComponent = getBinderIcon(binder.binderNumber);

            return (
              <button
                key={binder.binderNumber}
                onClick={() => {
                  setSelectedBinderNum(binder.binderNumber);
                  setSelectedDocId(binder.documents[0].id);
                  setActiveViewMode('document');
                }}
                className={`p-4 rounded-xl text-left border transition-all duration-200 space-y-2 relative overflow-hidden ${
                  isSelected
                    ? 'border-cyan-500 bg-cyan-950/40 shadow-xl shadow-cyan-500/10 ring-1 ring-cyan-500/30'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-bold ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`}>
                    {binder.romanNumeral}
                  </span>
                  <IconComponent className={`h-4 w-4 ${isSelected ? 'text-cyan-400' : 'text-slate-500'}`} />
                </div>
                <div className={`text-xs font-extrabold line-clamp-2 ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                  {binder.title}
                </div>
                <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
                  <span>{binder.documents.length} Locked Docs</span>
                  <span className="text-emerald-400">FILED</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Binder Overview & Search */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="font-mono text-xs text-cyan-400 font-bold flex items-center gap-1.5">
              <span>{currentBinder.romanNumeral}: {currentBinder.title}</span>
            </div>
            <p className="text-xs text-slate-400">
              {currentBinder.description} • <em>Lead: {currentBinder.leadOfficer}</em>
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search binder documents..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Document Master-Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Document List Sidebar (4 Cols) */}
          <div className="lg:col-span-4 space-y-2.5">
            <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider block px-1">
              Documents in {currentBinder.romanNumeral} ({filteredDocs.length})
            </span>

            <div className="space-y-2">
              {filteredDocs.map((d) => {
                const isSelected = selectedDoc.id === d.id && activeViewMode === 'document';

                return (
                  <button
                    key={d.id}
                    onClick={() => {
                      setSelectedDocId(d.id);
                      setActiveViewMode('document');
                    }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all space-y-1.5 ${
                      isSelected
                        ? 'border-cyan-500 bg-cyan-950/50 text-white shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/20'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-cyan-400 font-bold">{d.docNumber}</span>
                      <span className="text-[10px] bg-slate-950 px-1.5 py-0.5 rounded text-emerald-400 border border-slate-800">
                        {d.status}
                      </span>
                    </div>

                    <div className="text-xs font-bold text-slate-100 line-clamp-1">
                      {d.title}
                    </div>

                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {d.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Document Content Main View (8 Cols) */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-7 space-y-5 shadow-xl">
              {/* Document Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
                    <span className="font-bold">{selectedDoc.docNumber}</span>
                    <span>•</span>
                    <span>{selectedDoc.category}</span>
                    <span>•</span>
                    <span className="text-emerald-400">FILED: {selectedDoc.dateFiled}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                    {selectedDoc.title}
                  </h3>
                  <div className="font-mono text-xs text-slate-400 mt-0.5">
                    Signatories: {selectedDoc.signatories.join(' | ')}
                  </div>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs">
                  <button
                    onClick={() => copyDocumentContent(selectedDoc)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-slate-300 hover:text-white"
                  >
                    {copiedDoc ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedDoc ? 'Copied' : 'Copy Doc'}</span>
                  </button>

                  {onSelectAiPrompt && (
                    <button
                      onClick={() =>
                        onSelectAiPrompt(
                          `Review AETHER Corporate Document [${selectedDoc.docNumber}: ${selectedDoc.title}]:
Summary: ${selectedDoc.summary}
Content Excerpt: ${selectedDoc.content}

Evaluate this document from an institutional infrastructure LP perspective (e.g. CPPIB / CDPQ). Assess legal protections, regulatory compliance with Canadian sovereignty acts, and potential execution risks.`
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/40 bg-cyan-950/60 px-3 py-1.5 text-cyan-300 hover:bg-cyan-900/60 shadow-sm shadow-cyan-500/10"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                      <span>Gemini Audit</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Executive Summary Callout */}
              <div className="rounded-xl border border-cyan-500/20 bg-cyan-950/20 p-4 space-y-1">
                <span className="font-mono text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                  Executive Abstract &amp; Scope
                </span>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {selectedDoc.summary}
                </p>
              </div>

              {/* Key Covenants if present */}
              {selectedDoc.keyCovenants && selectedDoc.keyCovenants.length > 0 && (
                <div className="space-y-2">
                  <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Key Legal &amp; Operational Covenants
                  </span>
                  <div className="space-y-1.5">
                    {selectedDoc.keyCovenants.map((cov, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-xs text-slate-300"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{cov}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tables if present */}
              {selectedDoc.tables && (
                <div className="space-y-2">
                  <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Sovereign Financial / Allocation Matrix
                  </span>
                  <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
                    <table className="w-full text-left font-mono text-xs">
                      <thead className="border-b border-slate-800 bg-slate-900 text-cyan-400">
                        <tr>
                          {selectedDoc.tables.headers.map((h, i) => (
                            <th key={i} className="py-2.5 px-3 uppercase text-[10px]">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/50 text-slate-300">
                        {selectedDoc.tables.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-slate-900/50">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className={`py-2 px-3 ${cIdx === 0 ? 'font-bold text-white' : ''}`}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Full Document Text */}
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Full Certified Document Text
                </span>
                <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-300 overflow-x-auto max-h-[360px] leading-relaxed">
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm">
                    {selectedDoc.content}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
