import React, { useState } from 'react';
import {
  FileText,
  Cpu,
  Droplets,
  DollarSign,
  Calendar,
  ShieldCheck,
  Truck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Building2,
  AlertCircle
} from 'lucide-react';
import { PurchaseOrderRecord } from '../types';
import { COMMITTED_PURCHASE_ORDERS, PROCUREMENT_METRICS } from '../data/procurementData';

interface ProcurementCapExLedgerProps {
  onNavigateToAdvisor?: (contextPrompt?: string) => void;
  className?: string;
}

export const ProcurementCapExLedger: React.FC<ProcurementCapExLedgerProps> = ({
  onNavigateToAdvisor,
  className = '',
}) => {
  const [purchaseOrders] = useState<PurchaseOrderRecord[]>(COMMITTED_PURCHASE_ORDERS);
  const [expandedPoId, setExpandedPoId] = useState<string | null>('PO-2026-AETHER-001');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAllJson, setCopiedAllJson] = useState<boolean>(false);

  const copyPoJson = (po: PurchaseOrderRecord) => {
    navigator.clipboard.writeText(JSON.stringify(po, null, 2));
    setCopiedId(po.purchase_order_id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const copyAllOrdersJson = () => {
    navigator.clipboard.writeText(JSON.stringify(purchaseOrders, null, 2));
    setCopiedAllJson(true);
    setTimeout(() => setCopiedAllJson(false), 2000);
  };

  const formatCAD = (amount: number) => {
    return new Intl.NumberFormat('en-CA', {
      style: 'currency',
      currency: 'CAD',
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className={`space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6 backdrop-blur-md ${className}`}>
      {/* Header & Meta */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <Truck className="h-4 w-4" />
            <span>INFRASTRUCTURE CAPEX & PROCUREMENT LEDGER</span>
            <span className="text-slate-600">•</span>
            <span>COMMITTED PURCHASE ORDERS</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1 flex items-center gap-2.5">
            <span>Hardware & Coolant Supply Chain Commitments</span>
            <span className="rounded-md border border-emerald-500/40 bg-emerald-950/60 px-2 py-0.5 text-[11px] font-mono text-emerald-300">
              EXECUTED
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">
            Binding purchase order commitments executed with tier-1 silicon OEMs and chemical refiners for the Genesis Phase 1 deployment. Includes milestone delivery tranches, 20% deposit schedules, and factory acceptance test (FAT) covenants.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <button
            id="btn-copy-po-json"
            onClick={copyAllOrdersJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-slate-200 hover:bg-slate-700 hover:text-white transition-colors"
          >
            {copiedAllJson ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedAllJson ? 'Copied All PO JSON' : 'Export POs (JSON)'}</span>
          </button>

          {onNavigateToAdvisor && (
            <button
              id="btn-po-analyze-gemini"
              onClick={() => {
                const prompt = `Conduct a comprehensive risk and treasury review of AETHER's executed purchase orders:
1. PO-2026-AETHER-001:
   - Vendor: NVIDIA Corporation / OEM Integrator
   - Scope: 25,000 HGX B200 / H200 Liquid-Capable Compute Boards
   - Value: $560,000,000 CAD ($22,400 CAD/unit)
   - Terms: 20% deposit upon PO execution ($112,000,000 CAD), balance upon Factory Acceptance Test (FAT)
   - Delivery: 6,250 units Q4 2026, 18,750 units Q1 2027
2. PO-2026-AETHER-002:
   - Vendor: Engineered Dielectric Fluids Inc.
   - Scope: 450,000 Liters Synthetic Two-Phase Hydrocarbon Dielectric Coolant (Low GWP)
   - Value: $8,325,000 CAD ($18.50 CAD/L)
   - Delivery: Staggered delivery starting Oct 15, 2026

Provide executive recommendations on:
- Matching Tranche 1 syndicate capital drawdowns ($150M Base / $250M Accordion) against the $112M NVIDIA deposit.
- Liquid-cooling warranty protection and OEM immersion compatibility sign-offs.
- Foreign exchange hedging (USD/CAD) and tariff mitigation strategies.
- Critical path logistics from factory acceptance test to on-site immersion commissioning.`;
                onNavigateToAdvisor(prompt);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-gradient-to-r from-cyan-950/80 to-slate-900 px-3 py-1.5 text-cyan-300 hover:bg-cyan-900/50 transition-all shadow-md shadow-cyan-500/10"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <span>Analyze CapEx Terms</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* High-Level CapEx KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-3.5">
          <div className="text-[11px] font-mono text-cyan-300/80 uppercase flex items-center justify-between">
            <span>Total Committed CapEx</span>
            <DollarSign className="h-3.5 w-3.5 text-cyan-400" />
          </div>
          <div className="text-xl font-mono font-extrabold text-cyan-300 mt-1">
            ${(PROCUREMENT_METRICS.totalCommittedCapexCAD / 1000000).toFixed(2)}M
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">$568,325,000.00 CAD Total</div>
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5">
          <div className="text-[11px] font-mono text-amber-300/80 uppercase flex items-center justify-between">
            <span>Upfront Deposit (20%)</span>
            <Clock className="h-3.5 w-3.5 text-amber-400" />
          </div>
          <div className="text-xl font-mono font-extrabold text-amber-300 mt-1">
            ${(PROCUREMENT_METRICS.totalImmediateDepositCAD / 1000000).toFixed(1)}M
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">Due on Execution (NVIDIA)</div>
        </div>

        <div className="rounded-xl border border-purple-500/30 bg-purple-950/20 p-3.5">
          <div className="text-[11px] font-mono text-purple-300/80 uppercase flex items-center justify-between">
            <span>Balance on FAT</span>
            <ShieldCheck className="h-3.5 w-3.5 text-purple-400" />
          </div>
          <div className="text-xl font-mono font-extrabold text-purple-300 mt-1">
            ${(PROCUREMENT_METRICS.totalBalanceUponFATCAD / 1000000).toFixed(1)}M
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">Upon Factory Acceptance</div>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5">
          <div className="text-[11px] font-mono text-emerald-300/80 uppercase flex items-center justify-between">
            <span>Compute Boards</span>
            <Cpu className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="text-xl font-mono font-extrabold text-emerald-400 mt-1">
            {PROCUREMENT_METRICS.totalComputeUnits.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">HGX B200 / H200 Nodes</div>
        </div>

        <div className="rounded-xl border border-blue-500/30 bg-blue-950/20 p-3.5">
          <div className="text-[11px] font-mono text-blue-300/80 uppercase flex items-center justify-between">
            <span>Dielectric Fluid</span>
            <Droplets className="h-3.5 w-3.5 text-blue-400" />
          </div>
          <div className="text-xl font-mono font-extrabold text-blue-300 mt-1">
            {(PROCUREMENT_METRICS.totalCoolantLiters / 1000).toFixed(0)}k L
          </div>
          <div className="text-[10px] text-slate-400 font-mono mt-0.5">Two-Phase Low GWP Coolant</div>
        </div>
      </div>

      {/* Tranche 1 Syndicate Coverage Banner */}
      <div className="rounded-xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/40 via-slate-900/90 to-cyan-950/40 p-4 font-mono text-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0">
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <div>
            <div className="font-bold text-white flex items-center gap-2">
              <span>Syndicate Tranche 1 Capital Adequacy Confirmed</span>
              <span className="text-emerald-400 font-normal">
                (Deposit Coverage: {PROCUREMENT_METRICS.syndicateDepositCoverageBase150M}x Base / {PROCUREMENT_METRICS.syndicateDepositCoverageAccordion250M}x Accordion)
              </span>
            </div>
            <p className="text-slate-300 text-[11px] mt-0.5">
              The $150.0M CAD Base Pro-Rata allocation fully covers the $112.0M CAD NVIDIA deposit + $8.325M coolant order with <strong>$29.68M CAD remaining</strong> as contingency buffer. Under the $250.0M CAD Accordion, liquidity cushion expands to <strong>$129.68M CAD</strong>.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
          <span className="rounded bg-slate-950 px-2.5 py-1 border border-slate-800 text-slate-300 text-[11px]">
            Execution Readiness: <strong>100%</strong>
          </span>
        </div>
      </div>

      {/* Detailed Purchase Order Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span className="uppercase font-bold tracking-wider">Committed Purchase Orders (2 Items)</span>
          <span>Currency: Canadian Dollars (CAD)</span>
        </div>

        {purchaseOrders.map((po) => {
          const isExpanded = expandedPoId === po.purchase_order_id;
          const isSilicon = po.category === 'SILICON_COMPUTE';
          const poTotal = po.items.reduce((s, it) => s + it.total_cad, 0);

          return (
            <div
              key={po.purchase_order_id}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                isExpanded
                  ? 'border-cyan-500/40 bg-slate-900/90 shadow-lg shadow-cyan-500/5'
                  : 'border-slate-800 bg-slate-950/70 hover:border-slate-700'
              }`}
            >
              {/* Card Summary Header */}
              <div
                className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
                onClick={() => setExpandedPoId(isExpanded ? null : po.purchase_order_id)}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`p-2.5 rounded-xl shrink-0 ${
                      isSilicon
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                        : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    }`}
                  >
                    {isSilicon ? <Cpu className="h-5 w-5" /> : <Droplets className="h-5 w-5" />}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-white tracking-wide">
                        {po.purchase_order_id}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-mono font-bold ${
                          isSilicon
                            ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/60'
                            : 'bg-blue-950 text-blue-300 border border-blue-800/60'
                        }`}
                      >
                        {isSilicon ? 'SILICON HARDWARE' : 'DIELECTRIC FLUID'}
                      </span>
                      <span className="rounded bg-emerald-950/80 px-2 py-0.5 text-[10px] font-mono font-semibold text-emerald-400 border border-emerald-800/50">
                        {po.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-300">
                      <Building2 className="h-3.5 w-3.5 text-slate-500" />
                      <span className="font-medium text-slate-200">{po.vendor}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400">{po.items[0]?.description}</span>
                    </div>
                  </div>
                </div>

                {/* Right side financials and expand button */}
                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-slate-800 pt-3 md:pt-0">
                  <div className="text-left md:text-right font-mono">
                    <div className="text-[10px] text-slate-400 uppercase">Total Obligation</div>
                    <div className="text-base sm:text-lg font-bold text-white">
                      {formatCAD(poTotal)}
                    </div>
                    {po.deposit_amount_cad && (
                      <div className="text-[11px] text-amber-400">
                        Deposit: {formatCAD(po.deposit_amount_cad)}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        copyPoJson(po);
                      }}
                      title="Copy JSON"
                      className="p-2 rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                    >
                      {copiedId === po.purchase_order_id ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-slate-200"
                    >
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded PO Details */}
              {isExpanded && (
                <div className="border-t border-slate-800 bg-slate-950/60 p-4 sm:p-6 space-y-4">
                  {/* Item Line Details Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-mono text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 uppercase text-[11px]">
                          <th className="pb-2">Line Item & Description</th>
                          <th className="pb-2 text-right">Quantity / Vol</th>
                          <th className="pb-2 text-right">Unit Price (CAD)</th>
                          <th className="pb-2 text-right">Total (CAD)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900">
                        {po.items.map((item, idx) => (
                          <tr key={idx} className="text-slate-200">
                            <td className="py-3 pr-4">
                              <div className="font-semibold text-white">{item.description}</div>
                              <div className="text-[11px] text-cyan-300/90 mt-0.5 flex items-center gap-1.5">
                                <Truck className="h-3 w-3 text-cyan-400" />
                                <span>Schedule: {item.delivery_schedule}</span>
                              </div>
                            </td>
                            <td className="py-3 px-3 text-right">
                              {item.quantity_units
                                ? `${item.quantity_units.toLocaleString()} Units`
                                : `${item.volume_liters?.toLocaleString()} Liters`}
                            </td>
                            <td className="py-3 px-3 text-right text-slate-300">
                              {item.unit_cost_cad
                                ? formatCAD(item.unit_cost_cad)
                                : `${formatCAD(item.unit_cost_per_liter_cad || 0)} / L`}
                            </td>
                            <td className="py-3 pl-3 text-right font-bold text-white">
                              {formatCAD(item.total_cad)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Payment Terms & Conditions Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-xs">
                    <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 space-y-1">
                      <div className="text-slate-400 text-[11px] uppercase flex items-center gap-1.5">
                        <DollarSign className="h-3.5 w-3.5 text-amber-400" />
                        <span>Payment Terms</span>
                      </div>
                      <div className="text-slate-200 font-medium">{po.payment_terms}</div>
                    </div>

                    <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 space-y-1">
                      <div className="text-slate-400 text-[11px] uppercase flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Delivery Milestone Breakdown</span>
                      </div>
                      <div className="text-slate-200">
                        {isSilicon ? (
                          <div className="space-y-0.5">
                            <div>• Q4 2026: <strong>6,250 units</strong> (Tranche 1 Initial Genesis)</div>
                            <div>• Q1 2027: <strong>18,750 units</strong> (Full Scale Cluster)</div>
                          </div>
                        ) : (
                          <div>• Oct 15, 2026: Staggered delivery of 450,000 L certified coolant</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Raw JSON Accordion snippet */}
                  <div className="pt-2">
                    <details className="group">
                      <summary className="cursor-pointer font-mono text-[11px] text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                        <span>View Raw Purchase Order JSON Schema</span>
                      </summary>
                      <pre className="mt-2 p-3 rounded-lg border border-slate-800 bg-slate-950 font-mono text-[11px] text-slate-300 overflow-x-auto">
                        {JSON.stringify(po, null, 2)}
                      </pre>
                    </details>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Deployment Timeline Visualizer */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-3">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="font-bold text-white uppercase flex items-center gap-2">
            <Calendar className="h-4 w-4 text-cyan-400" />
            <span>Procurement & Delivery Critical Path</span>
          </span>
          <span className="text-slate-400">Total Horizon: Q3 2026 – Q1 2027</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 space-y-1">
            <div className="text-cyan-400 font-bold flex items-center justify-between">
              <span>Sept 2026 (Immediate)</span>
              <span className="text-[10px] bg-cyan-950 text-cyan-300 px-1.5 py-0.5 rounded">Deposit Stage</span>
            </div>
            <p className="text-[11px] text-slate-300">
              PO execution and wire of 20% silicon deposit ($112.0M CAD) to lock factory production slots with OEM integrator.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 space-y-1">
            <div className="text-blue-400 font-bold flex items-center justify-between">
              <span>Oct 15 – Nov 2026</span>
              <span className="text-[10px] bg-blue-950 text-blue-300 px-1.5 py-0.5 rounded">Coolant Arrival</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Staggered arrival of 450,000 L synthetic two-phase coolant ($8.325M CAD) via dedicated rail/ISO tanks to Ontario/Quebec pods.
            </p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 space-y-1">
            <div className="text-emerald-400 font-bold flex items-center justify-between">
              <span>Q4 2026 – Q1 2027</span>
              <span className="text-[10px] bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded">FAT & Commissioning</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Factory Acceptance Testing (FAT) on 25,000 HGX units followed by balance release ($448.0M CAD) upon cluster power-on.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
