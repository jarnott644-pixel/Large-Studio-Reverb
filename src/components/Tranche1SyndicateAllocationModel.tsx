import React, { useState } from 'react';
import {
  Building2,
  DollarSign,
  TrendingUp,
  Layers,
  Copy,
  Check,
  FileText,
  Sliders,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Percent,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  RAW_ASCII_TRANCHE_1_ALLOCATION_MODEL,
  TRANCHE_1_ALLOCATION_DATA,
  TRANCHE_1_SYNDICATE_MODEL,
} from '../data/syndicateData';
import { Tranche1AllocationRecord } from '../types';

interface Tranche1SyndicateAllocationModelProps {
  onSelectCap?: (capCAD: number) => void;
  onNavigateToAdvisor?: (prompt?: string) => void;
  className?: string;
}

export const Tranche1SyndicateAllocationModel: React.FC<Tranche1SyndicateAllocationModelProps> = ({
  onSelectCap,
  onNavigateToAdvisor,
  className = '',
}) => {
  const [selectedView, setSelectedView] = useState<'comparative' | 'visual' | 'ascii'>('comparative');
  const [activeCapScenario, setActiveCapScenario] = useState<'both' | 'base_150' | 'upsized_250'>('both');
  const [copiedAscii, setCopiedAscii] = useState<boolean>(false);
  const [expandedInvestorKey, setExpandedInvestorKey] = useState<string | null>(null);

  const copyAscii = () => {
    navigator.clipboard.writeText(RAW_ASCII_TRANCHE_1_ALLOCATION_MODEL);
    setCopiedAscii(true);
    setTimeout(() => setCopiedAscii(false), 2000);
  };

  const model = TRANCHE_1_SYNDICATE_MODEL;

  return (
    <div
      id="tranche-1-syndicate-allocation-model"
      className={`rounded-2xl border border-cyan-500/40 bg-gradient-to-b from-slate-900/90 via-slate-950 to-slate-950 p-5 sm:p-7 shadow-2xl space-y-6 ${className}`}
    >
      {/* Header & Badges */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <Layers className="h-4 w-4 text-cyan-400" />
            <span>AETHER TRANCHE 1 CAPITAL SYNDICATION</span>
            <span className="text-slate-600">•</span>
            <span className="bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 rounded text-cyan-300">
              $340.0M DEMAND BOOKED
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            Tranche 1 Syndicate Allocation Model
          </h3>
          <p className="text-xs text-slate-400 max-w-3xl">
            Two-tier institutional allocation framework contrasting the <strong>$150M Base Pro-Rata Cap</strong> (44.12% proration, 2.27x oversubscribed) against the <strong>$250M Upsized Accordion Facility</strong> (73.53% proration, 1.36x oversubscribed) across Tier-1 sovereign and pension capital.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs self-start lg:self-center">
          <button
            id="btn-copy-tranche-1-ascii"
            onClick={copyAscii}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-slate-200 hover:bg-slate-800 hover:text-white transition-colors"
          >
            {copiedAscii ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedAscii ? 'Copied ASCII' : 'Copy Syndicate Table'}</span>
          </button>

          {onNavigateToAdvisor && (
            <button
              id="btn-advisor-tranche-1"
              onClick={() => {
                const prompt = `Review the AETHER Tranche 1 Syndicate Allocation Model:
- Total Institutional Demand: $340.0M CAD
- Base Pro-Rata Cap: $150.00M CAD (44.12% proration factor, 2.27x oversubscribed)
- Upsized Accordion Cap: $250.00M CAD (73.53% proration factor, 1.36x oversubscribed)
- Allocations:
  * CPPIB: Requested $100.0M -> Base $44.12M | Accordion $73.53M (+$29.41M)
  * CDPQ (Caisse): Requested $60.0M -> Base $26.47M | Accordion $44.12M (+$17.65M)
  * Brookfield: Requested $75.0M -> Base $33.09M | Accordion $55.15M (+$22.06M)
  * OTPP: Requested $50.0M -> Base $22.06M | Accordion $36.76M (+$14.70M)
  * Northland Power: Requested $30.0M -> Base $13.24M | Accordion $22.06M (+$8.82M)
  * ARC Financial: Requested $25.0M -> Base $11.03M | Accordion $18.38M (+$7.35M)
Recommend whether AETHER should exercise the $100M accordion upsize to $250M now or hold the $150M disciplined cap to optimize cost of equity and reserve Tranche 2 expansion pricing leverage.`;
                onNavigateToAdvisor(prompt);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-gradient-to-r from-cyan-950/80 to-slate-900 px-3.5 py-2 text-cyan-300 hover:bg-cyan-900/50 transition-colors shadow-sm shadow-cyan-500/20"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Analyze Allocation Policy</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* High-Level Syndicate Financial KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* KPI 1: Total Demand */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Total Institutional Demand</span>
            <DollarSign className="h-3.5 w-3.5 text-cyan-400" />
          </div>
          <div className="text-2xl font-mono font-black text-white">
            ${model.totalDemandM.toFixed(1)} <span className="text-xs font-normal text-slate-400">M CAD</span>
          </div>
          <div className="text-[10px] font-mono text-cyan-300">6 Tier-1 Institutional LPs</div>
        </div>

        {/* KPI 2: Base Pro-Rata Cap */}
        <div
          onClick={() => onSelectCap && onSelectCap(150.0)}
          className={`rounded-xl border p-3.5 space-y-1 transition-all cursor-pointer ${
            activeCapScenario === 'base_150'
              ? 'border-emerald-500 bg-emerald-950/30'
              : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Base Pro-Rata Cap</span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold">2.27x BOOK</span>
          </div>
          <div className="text-2xl font-mono font-black text-emerald-300">
            ${model.baseCapM.toFixed(2)} <span className="text-xs font-normal text-slate-400">M CAD</span>
          </div>
          <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
            <span>Proration: 44.12%</span>
            {onSelectCap && <span className="text-cyan-400 underline">Select</span>}
          </div>
        </div>

        {/* KPI 3: Upsized Accordion Cap */}
        <div
          onClick={() => onSelectCap && onSelectCap(250.0)}
          className={`rounded-xl border p-3.5 space-y-1 transition-all cursor-pointer ${
            activeCapScenario === 'upsized_250'
              ? 'border-purple-500 bg-purple-950/30'
              : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Upsized Accordion Cap</span>
            <span className="text-[10px] font-mono text-purple-400 font-bold">1.36x BOOK</span>
          </div>
          <div className="text-2xl font-mono font-black text-purple-300">
            ${model.upsizedCapM.toFixed(2)} <span className="text-xs font-normal text-slate-400">M CAD</span>
          </div>
          <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
            <span>Proration: 73.53%</span>
            {onSelectCap && <span className="text-cyan-400 underline">Select</span>}
          </div>
        </div>

        {/* KPI 4: Accordion Expansion Capacity */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="font-mono text-[10px] uppercase tracking-wider">Accordion Expansion</span>
            <TrendingUp className="h-3.5 w-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-mono font-black text-amber-300">
            +${(model.upsizedCapM - model.baseCapM).toFixed(2)}{' '}
            <span className="text-xs font-normal text-slate-400">M CAD</span>
          </div>
          <div className="text-[10px] font-mono text-amber-300/80">+66.7% Capital Absorption</div>
        </div>
      </div>

      {/* View Switcher Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3 font-mono text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedView('comparative')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
              selectedView === 'comparative'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            Comparative Allocation Table
          </button>
          <button
            onClick={() => setSelectedView('visual')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
              selectedView === 'visual'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            Visual Proration Bars
          </button>
          <button
            onClick={() => setSelectedView('ascii')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
              selectedView === 'ascii'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            Raw ASCII Pre-formatted
          </button>
        </div>

        {/* Filter / Highlight Controls */}
        <div className="flex items-center gap-1.5 text-slate-400">
          <span>Highlight:</span>
          <button
            onClick={() => setActiveCapScenario('both')}
            className={`px-2 py-0.5 rounded text-[11px] ${
              activeCapScenario === 'both' ? 'bg-slate-800 text-white font-bold' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Both Caps
          </button>
          <button
            onClick={() => setActiveCapScenario('base_150')}
            className={`px-2 py-0.5 rounded text-[11px] ${
              activeCapScenario === 'base_150'
                ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 font-bold'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            $150M Base
          </button>
          <button
            onClick={() => setActiveCapScenario('upsized_250')}
            className={`px-2 py-0.5 rounded text-[11px] ${
              activeCapScenario === 'upsized_250'
                ? 'bg-purple-950 text-purple-300 border border-purple-500/40 font-bold'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            $250M Upsized
          </button>
        </div>
      </div>

      {/* VIEW 1: Comparative Allocation Table */}
      {selectedView === 'comparative' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 text-slate-400">
                <th className="py-3 px-3">Institutional Investor</th>
                <th className="py-3 px-3 text-right">Requested ($M)</th>
                <th
                  className={`py-3 px-3 text-right ${
                    activeCapScenario === 'base_150' || activeCapScenario === 'both'
                      ? 'text-emerald-300 bg-emerald-950/20'
                      : ''
                  }`}
                >
                  Base Pro-Rata ($150M Cap)
                </th>
                <th
                  className={`py-3 px-3 text-right ${
                    activeCapScenario === 'upsized_250' || activeCapScenario === 'both'
                      ? 'text-purple-300 bg-purple-950/20'
                      : ''
                  }`}
                >
                  Upsized Accordion ($250M Cap)
                </th>
                <th className="py-3 px-3 text-right text-amber-300">Accordion Delta</th>
                <th className="py-3 px-3 text-right text-slate-400">Syndicate Share %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850">
              {model.investors.map((row) => {
                const deltaM = Number((row.upsizedAccordionM - row.baseProRataM).toFixed(2));
                return (
                  <tr
                    key={row.investorKey}
                    className="hover:bg-slate-900/50 transition-colors group cursor-pointer"
                    onClick={() =>
                      setExpandedInvestorKey(expandedInvestorKey === row.investorKey ? null : row.investorKey)
                    }
                  >
                    <td className="py-3 px-3 font-bold text-white flex items-center gap-2">
                      <Building2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                      <span>{row.institutionalInvestor}</span>
                      {row.investorKey === 'cppib' && (
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded font-normal">
                          ANCHOR LP
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-right text-slate-200 font-semibold">${row.requestedM.toFixed(1)}M</td>
                    <td
                      className={`py-3 px-3 text-right font-bold ${
                        activeCapScenario === 'base_150' || activeCapScenario === 'both'
                          ? 'text-emerald-300 bg-emerald-950/20'
                          : 'text-slate-300'
                      }`}
                    >
                      ${row.baseProRataM.toFixed(2)}M
                    </td>
                    <td
                      className={`py-3 px-3 text-right font-bold ${
                        activeCapScenario === 'upsized_250' || activeCapScenario === 'both'
                          ? 'text-purple-300 bg-purple-950/20'
                          : 'text-slate-300'
                      }`}
                    >
                      ${row.upsizedAccordionM.toFixed(2)}M
                    </td>
                    <td className="py-3 px-3 text-right text-amber-300 font-bold">+${deltaM.toFixed(2)}M</td>
                    <td className="py-3 px-3 text-right text-slate-400">{row.baseSharePercent.toFixed(2)}%</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-slate-700 bg-slate-900/90 font-bold text-white">
                <td className="py-3.5 px-3 uppercase tracking-wider text-cyan-300">TOTAL DEMAND</td>
                <td className="py-3.5 px-3 text-right text-white">${model.totalDemandM.toFixed(1)}M</td>
                <td
                  className={`py-3.5 px-3 text-right ${
                    activeCapScenario === 'base_150' || activeCapScenario === 'both'
                      ? 'text-emerald-300 bg-emerald-950/30'
                      : 'text-white'
                  }`}
                >
                  ${model.baseCapM.toFixed(2)}M
                </td>
                <td
                  className={`py-3.5 px-3 text-right ${
                    activeCapScenario === 'upsized_250' || activeCapScenario === 'both'
                      ? 'text-purple-300 bg-purple-950/30'
                      : 'text-white'
                  }`}
                >
                  ${model.upsizedCapM.toFixed(2)}M
                </td>
                <td className="py-3.5 px-3 text-right text-amber-300 font-extrabold">
                  +${(model.upsizedCapM - model.baseCapM).toFixed(2)}M
                </td>
                <td className="py-3.5 px-3 text-right text-slate-400">100.00%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      {/* VIEW 2: Visual Proration Bars */}
      {selectedView === 'visual' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="text-slate-400 text-[11px]">
            Comparative Proration Scaling per Institutional Investor:
          </div>
          {model.investors.map((inv) => {
            const basePct = (inv.baseProRataM / inv.requestedM) * 100;
            const upsizedPct = (inv.upsizedAccordionM / inv.requestedM) * 100;

            return (
              <div key={inv.investorKey} className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{inv.institutionalInvestor}</span>
                    <span className="text-[10px] text-slate-400">
                      Demand: <strong className="text-cyan-300">${inv.requestedM.toFixed(1)}M CAD</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px]">
                    <span className="text-emerald-300">
                      $150M Cap: <strong>${inv.baseProRataM.toFixed(2)}M</strong> (44.1%)
                    </span>
                    <span className="text-purple-300">
                      $250M Cap: <strong>${inv.upsizedAccordionM.toFixed(2)}M</strong> (73.5%)
                    </span>
                  </div>
                </div>

                {/* Progress bars */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-20 text-[10px] text-slate-500">Base Cap:</span>
                    <div className="flex-1 h-2.5 bg-slate-850 rounded-full overflow-hidden flex">
                      <div
                        className="bg-emerald-500 h-full rounded-full transition-all"
                        style={{ width: `${basePct}%` }}
                        title={`Base allocation: $${inv.baseProRataM}M (${basePct.toFixed(1)}%)`}
                      />
                    </div>
                    <span className="w-12 text-right text-[10px] text-emerald-400 font-bold">
                      ${inv.baseProRataM.toFixed(1)}M
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-20 text-[10px] text-slate-500">Accordion:</span>
                    <div className="flex-1 h-2.5 bg-slate-850 rounded-full overflow-hidden flex">
                      <div
                        className="bg-purple-500 h-full rounded-full transition-all"
                        style={{ width: `${upsizedPct}%` }}
                        title={`Accordion allocation: $${inv.upsizedAccordionM}M (${upsizedPct.toFixed(1)}%)`}
                      />
                    </div>
                    <span className="w-12 text-right text-[10px] text-purple-400 font-bold">
                      ${inv.upsizedAccordionM.toFixed(1)}M
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 3: Raw ASCII Pre-formatted Embed */}
      {selectedView === 'ascii' && (
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs overflow-x-auto space-y-2">
          <div className="flex items-center justify-between text-slate-400 border-b border-slate-850 pb-2">
            <span className="font-bold text-white flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5 text-cyan-400" />
              OFFICIAL SYNDICATE ALLOCATION MEMORANDUM EMBED
            </span>
            <span className="text-[11px] text-slate-500">Fixed-width ASCII Layout</span>
          </div>
          <pre className="text-cyan-300 text-[11px] leading-relaxed select-all">
            {RAW_ASCII_TRANCHE_1_ALLOCATION_MODEL}
          </pre>
        </div>
      )}

      {/* Bottom Syndicate Guidance Note */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="space-y-1">
          <div className="font-bold text-white flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Syndicate Governance & Allocation Proration Rule</span>
          </div>
          <p className="text-slate-400 max-w-2xl leading-relaxed">
            Proration scale factor is uniform across all participating institutional partners: <strong>44.12%</strong> under the $150M baseline, expanding to <strong>73.53%</strong> if the Tranche 1 accordion option is exercised by the General Partner prior to closing.
          </p>
        </div>

        {onSelectCap && (
          <div className="flex items-center gap-2 shrink-0 font-mono text-xs">
            <button
              onClick={() => onSelectCap(150.0)}
              className="rounded-lg border border-emerald-500/40 bg-emerald-950/50 px-3 py-1.5 text-emerald-300 hover:bg-emerald-900/40 transition-colors"
            >
              Simulate $150M Cap
            </button>
            <button
              onClick={() => onSelectCap(250.0)}
              className="rounded-lg border border-purple-500/40 bg-purple-950/50 px-3 py-1.5 text-purple-300 hover:bg-purple-900/40 transition-colors"
            >
              Simulate $250M Cap
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
