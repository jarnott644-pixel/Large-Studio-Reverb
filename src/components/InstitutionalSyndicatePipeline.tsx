import React, { useState, useEffect, useMemo } from 'react';
import {
  TrendingUp,
  ShieldCheck,
  FileText,
  DollarSign,
  Building2,
  CheckCircle2,
  Sliders,
  Sparkles,
  ArrowUpRight,
  Filter,
  ArrowUpDown,
  Download,
  Copy,
  Check,
  Info,
  Layers,
  ChevronDown,
  ChevronUp,
  Percent,
  RefreshCw,
} from 'lucide-react';
import { InstitutionalFundRecord, SyndicateSummary } from '../types';
import { INSTITUTIONAL_FUNDS_DATA, calculateSyndicateSummary } from '../data/syndicateData';
import { Tranche1SyndicateAllocationModel } from './Tranche1SyndicateAllocationModel';

interface InstitutionalSyndicatePipelineProps {
  onNavigateToAdvisor?: (contextPrompt?: string) => void;
  className?: string;
}

export const InstitutionalSyndicatePipeline: React.FC<InstitutionalSyndicatePipelineProps> = ({
  onNavigateToAdvisor,
  className = '',
}) => {
  const [funds, setFunds] = useState<InstitutionalFundRecord[]>(INSTITUTIONAL_FUNDS_DATA);
  const [targetRaiseCAD, setTargetRaiseCAD] = useState<number>(300.0);
  const [allocationMethod, setAllocationMethod] = useState<'intent_weighted' | 'pro_rata'>('intent_weighted');
  const [sortBy, setSortBy] = useState<'intent' | 'allocation' | 'aum' | 'docs'>('intent');
  const [sortDirection, setSortDirection] = useState<'desc' | 'asc'>('desc');
  const [selectedFundType, setSelectedFundType] = useState<string>('all');
  const [expandedFundId, setExpandedFundId] = useState<string | null>(null);
  const [copiedData, setCopiedData] = useState<boolean>(false);
  const [isRebalancing, setIsRebalancing] = useState<boolean>(false);
  const [showTranche1Model, setShowTranche1Model] = useState<boolean>(true);

  const handleSelectCap = (capCAD: number) => {
    setTargetRaiseCAD(capCAD);
    setAllocationMethod('pro_rata');
  };

  // Compute calculated allocations based on targetRaiseCAD and method
  const computedAllocations = useMemo(() => {
    const totalRequested = funds.reduce((sum, f) => sum + f.requestedAllocationMillionsCAD, 0);
    if (totalRequested === 0) return {};

    const allocations: Record<string, { allocated: number; percent: number }> = {};

    if (allocationMethod === 'pro_rata') {
      const scale = targetRaiseCAD / totalRequested;
      funds.forEach((f) => {
        const allocated = Number((f.requestedAllocationMillionsCAD * scale).toFixed(1));
        const percent = Number((scale * 100).toFixed(1));
        allocations[f.id] = { allocated, percent };
      });
    } else {
      // Intent-weighted allocation
      const totalScoreWeight = funds.reduce(
        (sum, f) => sum + f.requestedAllocationMillionsCAD * (f.intentScore / 100),
        0
      );
      funds.forEach((f) => {
        const scoreWeight = f.requestedAllocationMillionsCAD * (f.intentScore / 100);
        const rawShare = totalScoreWeight > 0 ? targetRaiseCAD * (scoreWeight / totalScoreWeight) : 0;
        const capped = Math.min(f.requestedAllocationMillionsCAD, rawShare);
        const percent = f.requestedAllocationMillionsCAD > 0 ? (capped / f.requestedAllocationMillionsCAD) * 100 : 0;
        allocations[f.id] = {
          allocated: Number(capped.toFixed(1)),
          percent: Number(percent.toFixed(1)),
        };
      });
    }

    return allocations;
  }, [funds, targetRaiseCAD, allocationMethod]);

  // Compute dynamic summary metrics
  const summary: SyndicateSummary = useMemo(() => {
    return calculateSyndicateSummary(funds, targetRaiseCAD);
  }, [funds, targetRaiseCAD]);

  const totalAllocatedCAD = useMemo(() => {
    return Object.values(computedAllocations).reduce(
      (sum: number, item: { allocated: number; percent: number }) => sum + item.allocated,
      0
    );
  }, [computedAllocations]);

  // Handle sorting and filtering
  const filteredAndSortedFunds = useMemo(() => {
    let result = [...funds];

    if (selectedFundType !== 'all') {
      result = result.filter((f) => f.fundType === selectedFundType);
    }

    result.sort((a, b) => {
      let valA = 0;
      let valB = 0;

      switch (sortBy) {
        case 'intent':
          valA = a.intentScore;
          valB = b.intentScore;
          break;
        case 'allocation':
          valA = a.requestedAllocationMillionsCAD;
          valB = b.requestedAllocationMillionsCAD;
          break;
        case 'aum':
          valA = a.aumBillionsCAD;
          valB = b.aumBillionsCAD;
          break;
        case 'docs':
          valA = a.docsViewed;
          valB = b.docsViewed;
          break;
      }

      return sortDirection === 'desc' ? valB - valA : valA - valB;
    });

    return result;
  }, [funds, selectedFundType, sortBy, sortDirection]);

  // Fetch from server backend API if available
  const fetchBackendPipeline = async () => {
    try {
      const res = await fetch(`/api/syndicate/pipeline?target=${targetRaiseCAD}`);
      if (res.ok) {
        const data = await res.json();
        if (data.funds) {
          setFunds(data.funds);
        }
      }
    } catch (err) {
      console.warn('Using local syndicate state:', err);
    }
  };

  useEffect(() => {
    fetchBackendPipeline();
  }, []);

  const handleUpdateFund = (id: string, deltaAllocation: number) => {
    setFunds((prev) =>
      prev.map((f) => {
        if (f.id === id) {
          const newAlloc = Math.max(5, Math.min(200, f.requestedAllocationMillionsCAD + deltaAllocation));
          return { ...f, requestedAllocationMillionsCAD: newAlloc };
        }
        return f;
      })
    );
  };

  const copyTableAsMarkdown = () => {
    let md = `| Fund Name | Fund Type | AUM ($B CAD) | Docs Viewed | Requested Allocation ($M CAD) | Final Allocation ($M CAD) | NDA Signed | Intent Score (1-100) |\n`;
    md += `| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |\n`;

    funds.forEach((f) => {
      const alloc = computedAllocations[f.id]?.allocated || f.requestedAllocationMillionsCAD;
      md += `| ${f.fundName} | ${f.fundType} | $${f.aumBillionsCAD}B | ${f.docsViewed} | $${f.requestedAllocationMillionsCAD.toFixed(1)}M | $${alloc.toFixed(1)}M | ${f.ndaSigned ? 'YES' : 'NO'} | ${f.intentScore.toFixed(1)} |\n`;
    });

    md += `\n**Total Requested:** $${summary.totalRequestedAllocationCAD.toFixed(1)}M CAD across $${summary.totalAumBillionsCAD}B CAD Total AUM\n`;
    md += `**Target Raise:** $${targetRaiseCAD}M CAD | **Oversubscription:** ${summary.oversubscriptionMultiple}x | **Average Intent:** ${summary.averageIntentScore}/100`;

    navigator.clipboard.writeText(md);
    setCopiedData(true);
    setTimeout(() => setCopiedData(false), 2000);
  };

  const getIntentBadgeColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400 bg-emerald-950/40 border-emerald-500/40';
    if (score >= 75) return 'text-cyan-400 bg-cyan-950/40 border-cyan-500/40';
    if (score >= 60) return 'text-blue-400 bg-blue-950/40 border-blue-500/40';
    return 'text-amber-400 bg-amber-950/40 border-amber-500/40';
  };

  const getFundTypeBadge = (type: string) => {
    switch (type) {
      case 'Sovereign Pension Fund':
        return 'bg-purple-950/60 text-purple-300 border-purple-500/30';
      case 'Institutional Investor':
        return 'bg-blue-950/60 text-blue-300 border-blue-500/30';
      case 'Infrastructure Private Equity':
        return 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30';
      case 'Strategic Clean Energy':
        return 'bg-teal-950/60 text-teal-300 border-teal-500/30';
      case 'Pension Fund':
        return 'bg-indigo-950/60 text-indigo-300 border-indigo-500/30';
      case 'Energy Transition Equity':
        return 'bg-amber-950/60 text-amber-300 border-amber-500/30';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div
      id="institutional-syndicate-pipeline-root"
      className={`rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 space-y-6 ${className}`}
    >
      {/* Top Banner & Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-400">
            <Building2 className="h-4 w-4" />
            <span>INSTITUTIONAL LP SYNDICATE & CAPITAL PIPELINE</span>
            <span className="text-slate-600">•</span>
            <span className="text-cyan-300 font-semibold">SERIES A / PHASE 1 FINANCING</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2 mt-1">
            Canadian Institutional Investor Capital Formation
          </h3>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            Live institutional allocation book across sovereign pensions, tier-1 infrastructure funds, and clean energy strategics. Tracking data room engagement, executed bilateral NDAs, and high-conviction intent scoring.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <button
            id="btn-toggle-tranche-1-model"
            onClick={() => setShowTranche1Model(!showTranche1Model)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 transition-colors ${
              showTranche1Model
                ? 'border-cyan-500/50 bg-cyan-950/60 text-cyan-300 shadow-sm shadow-cyan-500/20'
                : 'border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Layers className="h-3.5 w-3.5 text-cyan-400" />
            <span>{showTranche1Model ? 'Hide Tranche 1 Model' : 'View Tranche 1 Model ($150M / $250M)'}</span>
          </button>

          <button
            id="btn-copy-syndicate-md"
            onClick={copyTableAsMarkdown}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
          >
            {copiedData ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedData ? 'Copied Markdown' : 'Export Table'}</span>
          </button>

          {onNavigateToAdvisor && (
            <button
              id="btn-analyze-syndicate-gemini"
              onClick={() => {
                const prompt = `Analyze the current AETHER Institutional LP Syndicate:
- Total Requested: $${summary.totalRequestedAllocationCAD.toFixed(1)}M CAD against a $${targetRaiseCAD}M CAD Target (${summary.oversubscriptionMultiple}x oversubscribed)
- Participating Funds:
  * CPP Investments (CPPIB): $100M CAD requested | Intent: 99.0
  * CDPQ: $60M CAD requested | Intent: 88.5
  * Brookfield Infrastructure: $75M CAD requested | Intent: 78.0
  * Northland Power Venture: $30M CAD requested | Intent: 67.1
  * Ontario Teachers' (OTPP): $50M CAD requested | Intent: 65.0
  * ARC Financial: $25M CAD requested | Intent: 42.3
Total Institutional AUM represented: $${summary.totalAumBillionsCAD}B CAD ($2.17 Trillion).
Provide strategic guidance on LP governance rights, board observer seat allocation, clean energy offtake covenants, and optimizing the final syndicate closing composition.`;
                onNavigateToAdvisor(prompt);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-gradient-to-r from-cyan-950/80 to-slate-900 px-3 py-1.5 text-cyan-300 hover:bg-cyan-900/50 transition-all shadow-md shadow-cyan-500/10"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Analyze with Gemini</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Aggregate KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5">
          <div className="text-[11px] font-mono text-emerald-300/80 uppercase">Requested Book</div>
          <div className="text-xl font-mono font-extrabold text-emerald-300 mt-1">
            ${summary.totalRequestedAllocationCAD.toFixed(1)}M
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">CAD Committed Demand</div>
        </div>

        <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-3.5">
          <div className="text-[11px] font-mono text-cyan-300/80 uppercase">Total LP AUM</div>
          <div className="text-xl font-mono font-extrabold text-cyan-200 mt-1">
            ${summary.totalAumBillionsCAD}B
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">$2.17 Trillion Institutional</div>
        </div>

        <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-3.5">
          <div className="text-[11px] font-mono text-purple-300/80 uppercase">Oversubscription</div>
          <div className="text-xl font-mono font-extrabold text-purple-300 mt-1">
            {summary.oversubscriptionMultiple}x
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">vs. ${targetRaiseCAD}M Target</div>
        </div>

        <div className="rounded-xl border border-blue-500/30 bg-blue-950/20 p-3.5">
          <div className="text-[11px] font-mono text-blue-300/80 uppercase">Weighted Intent</div>
          <div className="text-xl font-mono font-extrabold text-blue-300 mt-1">
            {summary.averageIntentScore}
            <span className="text-xs font-normal text-slate-400">/100</span>
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">High Allocation Conviction</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5">
          <div className="text-[11px] font-mono text-slate-400 uppercase">Docs Inspected</div>
          <div className="text-xl font-mono font-extrabold text-white mt-1">
            {summary.totalDocsViewed}
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">Data Room Diligence Views</div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5">
          <div className="text-[11px] font-mono text-slate-400 uppercase">NDA Executed</div>
          <div className="text-xl font-mono font-extrabold text-emerald-400 mt-1">
            {summary.ndaExecutionRatePercent}%
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">6 of 6 Bilateral Executions</div>
        </div>
      </div>

      {/* Featured Tranche 1 Syndicate Allocation Model */}
      {showTranche1Model && (
        <Tranche1SyndicateAllocationModel
          onSelectCap={handleSelectCap}
          onNavigateToAdvisor={onNavigateToAdvisor}
        />
      )}

      {/* Dynamic Book Rebalancing & Target Bar */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sliders className="h-4 w-4 text-cyan-400" />
              <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                Syndicate Allocation Book Sizing & Proration Engine
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Adjust Phase 1 capital target to simulate institutional pro-rata or conviction-weighted allocations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Quick Sizing Presets */}
            <div className="flex items-center gap-1 font-mono text-[11px]">
              <span className="text-slate-500 mr-1">Presets:</span>
              <button
                type="button"
                onClick={() => handleSelectCap(150.0)}
                className={`px-2 py-1 rounded border transition-colors ${
                  targetRaiseCAD === 150.0 && allocationMethod === 'pro_rata'
                    ? 'border-emerald-500 bg-emerald-950/60 text-emerald-300 font-bold'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                $150M Base
              </button>
              <button
                type="button"
                onClick={() => handleSelectCap(250.0)}
                className={`px-2 py-1 rounded border transition-colors ${
                  targetRaiseCAD === 250.0 && allocationMethod === 'pro_rata'
                    ? 'border-purple-500 bg-purple-950/60 text-purple-300 font-bold'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                $250M Accordion
              </button>
              <button
                type="button"
                onClick={() => {
                  setTargetRaiseCAD(300.0);
                  setAllocationMethod('intent_weighted');
                }}
                className={`px-2 py-1 rounded border transition-colors ${
                  targetRaiseCAD === 300.0
                    ? 'border-cyan-500 bg-cyan-950/60 text-cyan-300 font-bold'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                $300M Base Target
              </button>
              <button
                type="button"
                onClick={() => {
                  setTargetRaiseCAD(340.0);
                  setAllocationMethod('pro_rata');
                }}
                className={`px-2 py-1 rounded border transition-colors ${
                  targetRaiseCAD === 340.0
                    ? 'border-amber-500 bg-amber-950/60 text-amber-300 font-bold'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200'
                }`}
              >
                $340M Full Book
              </button>
            </div>

            {/* Allocation Method Toggle */}
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 p-1 font-mono text-xs">
              <button
                onClick={() => setAllocationMethod('intent_weighted')}
                className={`px-3 py-1 rounded font-medium transition-colors ${
                  allocationMethod === 'intent_weighted'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Intent-Weighted
              </button>
              <button
                onClick={() => setAllocationMethod('pro_rata')}
                className={`px-3 py-1 rounded font-medium transition-colors ${
                  allocationMethod === 'pro_rata'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Pro-Rata Flat
              </button>
            </div>
          </div>
        </div>

        {/* Target Slider */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center pt-2">
          <div className="md:col-span-3 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Target Raise Size (CAD):</span>
              <span className="text-cyan-300 font-bold">${targetRaiseCAD.toFixed(1)}M CAD</span>
            </div>
            <input
              type="range"
              min="100"
              max="400"
              step="5"
              value={targetRaiseCAD}
              onChange={(e) => setTargetRaiseCAD(Number(e.target.value))}
              className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span className={targetRaiseCAD === 150 ? 'text-emerald-400 font-bold' : ''}>$150M (Base Pro-Rata Cap)</span>
              <span className={targetRaiseCAD === 250 ? 'text-purple-400 font-bold' : ''}>$250M (Accordion Cap)</span>
              <span className={targetRaiseCAD === 300 ? 'text-cyan-400 font-bold' : ''}>$300M (Base Target)</span>
              <span className={targetRaiseCAD === 340 ? 'text-amber-400 font-bold' : ''}>$340M (100% Demand)</span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3 font-mono text-xs space-y-1">
            <div className="flex justify-between text-slate-400 text-[11px]">
              <span>Allocated Total:</span>
              <span className="font-bold text-white">${totalAllocatedCAD.toFixed(1)}M</span>
            </div>
            <div className="flex justify-between text-slate-400 text-[11px]">
              <span>Coverage:</span>
              <span className="font-bold text-emerald-400">
                {targetRaiseCAD > 0 ? ((totalAllocatedCAD / targetRaiseCAD) * 100).toFixed(0) : 0}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Sort Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
        <div className="flex items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-slate-400">Fund Type:</span>
          <select
            value={selectedFundType}
            onChange={(e) => setSelectedFundType(e.target.value)}
            className="rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-white focus:border-cyan-500 focus:outline-none"
          >
            <option value="all">All Fund Categories (6)</option>
            <option value="Sovereign Pension Fund">Sovereign Pension Funds</option>
            <option value="Institutional Investor">Institutional Investors</option>
            <option value="Infrastructure Private Equity">Infrastructure PE</option>
            <option value="Strategic Clean Energy">Strategic Clean Energy</option>
            <option value="Pension Fund">Pension Funds</option>
            <option value="Energy Transition Equity">Energy Transition Equity</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-slate-400">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-white focus:border-cyan-500 focus:outline-none"
          >
            <option value="intent">Intent Score (Conviction)</option>
            <option value="allocation">Requested Allocation ($M)</option>
            <option value="aum">AUM ($B CAD)</option>
            <option value="docs">Data Room Views</option>
          </select>

          <button
            onClick={() => setSortDirection((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
            className="p-1 rounded border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
            title="Toggle sort direction"
          >
            {sortDirection === 'desc' ? '↓' : '↑'}
          </button>
        </div>
      </div>

      {/* Main Interactive Table */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-slate-800 bg-slate-900/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="py-3 px-4">Fund Name</th>
                <th className="py-3 px-3">Fund Type</th>
                <th className="py-3 px-3 text-right">AUM ($B CAD)</th>
                <th className="py-3 px-3 text-center">Docs Viewed</th>
                <th className="py-3 px-3 text-right">Requested ($M CAD)</th>
                <th className="py-3 px-3 text-right text-cyan-300">Allocated ($M CAD)</th>
                <th className="py-3 px-3 text-center">NDA Signed</th>
                <th className="py-3 px-4 text-right">Intent Score (1-100)</th>
                <th className="py-3 px-2 text-center"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850">
              {filteredAndSortedFunds.map((fund) => {
                const allocation = computedAllocations[fund.id] || {
                  allocated: fund.requestedAllocationMillionsCAD,
                  percent: 100,
                };
                const isExpanded = expandedFundId === fund.id;

                return (
                  <React.Fragment key={fund.id}>
                    <tr
                      onClick={() => setExpandedFundId(isExpanded ? null : fund.id)}
                      className={`hover:bg-slate-900/60 cursor-pointer transition-colors ${
                        isExpanded ? 'bg-slate-900/40' : ''
                      }`}
                    >
                      <td className="py-3.5 px-4 font-semibold text-white">
                        <div className="flex items-center gap-2">
                          <span>{fund.fundName}</span>
                          {fund.intentScore >= 95 && (
                            <span className="rounded bg-emerald-500/20 border border-emerald-500/30 px-1.5 py-0.2 text-[9px] font-bold text-emerald-400">
                              LEAD
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-3">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap ${getFundTypeBadge(
                            fund.fundType
                          )}`}
                        >
                          {fund.fundType}
                        </span>
                      </td>

                      <td className="py-3.5 px-3 text-right font-bold text-slate-300">
                        ${fund.aumBillionsCAD}B
                      </td>

                      <td className="py-3.5 px-3 text-center">
                        <span className="inline-flex items-center gap-1 rounded bg-slate-800/80 px-2 py-0.5 text-slate-300">
                          <FileText className="h-3 w-3 text-slate-400" />
                          {fund.docsViewed}
                        </span>
                      </td>

                      <td className="py-3.5 px-3 text-right font-bold text-white">
                        ${fund.requestedAllocationMillionsCAD.toFixed(1)}M
                      </td>

                      <td className="py-3.5 px-3 text-right font-extrabold text-cyan-300">
                        ${allocation.allocated.toFixed(1)}M
                        <span className="block text-[10px] font-normal text-slate-400">
                          {allocation.percent}% of ask
                        </span>
                      </td>

                      <td className="py-3.5 px-3 text-center">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" />
                          YES
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden hidden sm:block">
                            <div
                              className={`h-full ${
                                fund.intentScore >= 90
                                  ? 'bg-emerald-400'
                                  : fund.intentScore >= 75
                                  ? 'bg-cyan-400'
                                  : fund.intentScore >= 60
                                  ? 'bg-blue-400'
                                  : 'bg-amber-400'
                              }`}
                              style={{ width: `${fund.intentScore}%` }}
                            />
                          </div>
                          <span
                            className={`rounded border px-2 py-0.5 text-xs font-bold ${getIntentBadgeColor(
                              fund.intentScore
                            )}`}
                          >
                            {fund.intentScore.toFixed(1)}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-2 text-center text-slate-400">
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 text-cyan-400" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </td>
                    </tr>

                    {/* Expandable Detail Panel */}
                    {isExpanded && (
                      <tr className="bg-slate-900/80 border-b border-slate-800">
                        <td colSpan={9} className="p-4 sm:p-5">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                            <div className="space-y-1">
                              <span className="text-[11px] text-slate-400">MANDATE FIT & STRATEGY:</span>
                              <div className="text-white text-xs leading-relaxed bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                                {fund.mandateFit}
                              </div>
                            </div>

                            <div className="space-y-1">
                              <span className="text-[11px] text-slate-400">INSTITUTIONAL CONTACT:</span>
                              <div className="text-cyan-300 text-xs bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                                {fund.primaryContact}
                                <span className="block text-[10px] text-slate-400 mt-1">
                                  Bilateral NDA Executed • High-Throughput Diligence Vault
                                </span>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <span className="text-[11px] text-slate-400">ADJUST ALLOCATION ASK:</span>
                              <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-lg border border-slate-800">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleUpdateFund(fund.id, -5);
                                  }}
                                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                                >
                                  - $5M
                                </button>
                                <span className="flex-1 text-center font-bold text-white">
                                  ${fund.requestedAllocationMillionsCAD.toFixed(1)}M CAD
                                </span>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleUpdateFund(fund.id, 5);
                                  }}
                                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
                                >
                                  + $5M
                                </button>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
            {/* Table Footer Totals */}
            <tfoot className="border-t border-slate-800 bg-slate-900/90 font-bold">
              <tr>
                <td className="py-3 px-4 text-white">Total Sovereign Syndicate</td>
                <td className="py-3 px-3 text-slate-400">6 Institutions</td>
                <td className="py-3 px-3 text-right text-cyan-300">${summary.totalAumBillionsCAD}B CAD</td>
                <td className="py-3 px-3 text-center text-slate-300">{summary.totalDocsViewed} Views</td>
                <td className="py-3 px-3 text-right text-white">
                  ${summary.totalRequestedAllocationCAD.toFixed(1)}M
                </td>
                <td className="py-3 px-3 text-right text-emerald-400">
                  ${totalAllocatedCAD.toFixed(1)}M CAD
                </td>
                <td className="py-3 px-3 text-center text-emerald-400">100% (6/6)</td>
                <td className="py-3 px-4 text-right text-cyan-300">
                  {summary.averageIntentScore} Wtd
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Bottom Insights Note */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-cyan-400 shrink-0" />
          <span>
            Syndicate book is <strong className="text-emerald-400">{summary.oversubscriptionMultiple}x oversubscribed</strong>. Tier-1 Sovereign Pension (CPPIB) and CDPQ anchor $160M CAD (53.3% of target base raise).
          </span>
        </div>
        <span className="text-[11px] text-slate-400 shrink-0">
          Last Synced: 2026-09-16 13:52 UTC
        </span>
      </div>
    </div>
  );
};
