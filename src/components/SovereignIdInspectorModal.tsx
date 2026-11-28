import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  Lock,
  Zap,
  Server,
  Terminal,
  Copy,
  Check,
  X,
  ExternalLink,
  Cpu,
  Fingerprint,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { TabType } from '../types';

interface SovereignIdInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialIdentifier?: string;
  onNavigateTab: (tab: TabType) => void;
  onSelectAiPrompt?: (prompt: string) => void;
}

export const SovereignIdInspectorModal: React.FC<SovereignIdInspectorModalProps> = ({
  isOpen,
  onClose,
  initialIdentifier = '520fd334-17aa-4c7f-b87d-08a2aae6e7a4',
  onNavigateTab,
  onSelectAiPrompt,
}) => {
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [isLoading, setIsLoading] = useState(false);
  const [attestationData, setAttestationData] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const fetchInspection = async (targetId: string) => {
    if (!targetId.trim()) return;
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/sovereign/inspect/${encodeURIComponent(targetId.trim())}`);
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to inspect sovereign identifier');
      }
      setAttestationData(data.attestation);
    } catch (err: any) {
      setErrorMsg(err.message || 'Inspection error occurred.');
      setAttestationData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      if (initialIdentifier) {
        setIdentifier(initialIdentifier);
        fetchInspection(initialIdentifier);
      } else {
        fetchInspection('520fd334-17aa-4c7f-b87d-08a2aae6e7a4');
      }
    }
  }, [isOpen, initialIdentifier]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl rounded-2xl border border-cyan-500/40 bg-slate-900 shadow-2xl shadow-cyan-950/60 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-950/50 text-cyan-400">
              <Fingerprint className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-wide">
                  Sovereign Enclave & Token Inspector
                </h3>
                <span className="rounded bg-cyan-500/10 border border-cyan-500/30 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                  REAL-TIME ATTESTATION
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Verify cryptographic hardware trust boundaries, enclave UUIDs, and tenant isolation hashes.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search Bar & Quick Tokens */}
        <div className="p-6 border-b border-slate-800/80 bg-slate-900/60 space-y-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchInspection(identifier);
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Enter UUID (e.g., 520fd334-17aa-4c7f-b87d-08a2aae6e7a4), Task ID, or Hash..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950/90 pl-10 pr-4 py-2.5 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 px-5 py-2.5 font-medium text-xs text-white hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 transition-all shadow-md shadow-cyan-900/30"
            >
              {isLoading ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                <ShieldCheck className="h-4 w-4" />
              )}
              <span>Verify Token</span>
            </button>
          </form>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-[11px] text-slate-500">Quick Tokens:</span>
            <button
              onClick={() => {
                setIdentifier('520fd334-17aa-4c7f-b87d-08a2aae6e7a4');
                fetchInspection('520fd334-17aa-4c7f-b87d-08a2aae6e7a4');
              }}
              className="rounded-lg border border-cyan-500/30 bg-cyan-950/40 px-2.5 py-1 font-mono text-[11px] text-cyan-300 hover:bg-cyan-900/50 transition-colors"
            >
              520fd334-17aa-4c7f-b87d-08a2aae6e7a4
            </button>
            <button
              onClick={() => {
                setIdentifier('CA-GOV-DEFENSE-088');
                fetchInspection('CA-GOV-DEFENSE-088');
              }}
              className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:bg-slate-700 transition-colors"
            >
              CA-GOV-DEFENSE-088
            </button>
            <button
              onClick={() => {
                setIdentifier('HEALTH-CA-GENOMICS-04');
                fetchInspection('HEALTH-CA-GENOMICS-04');
              }}
              className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:bg-slate-700 transition-colors"
            >
              HEALTH-CA-GENOMICS-04
            </button>
          </div>
        </div>

        {/* Modal Body / Results */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {errorMsg && (
            <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-950/30 p-3 text-xs text-red-300 font-mono">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {attestationData && (
            <div className="space-y-5 animate-fadeIn">
              {/* Top Status Card */}
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-white">
                        {attestationData.enclave_id}
                      </span>
                      <span className="rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 font-mono text-[10px] font-bold">
                        {attestationData.attestation_status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Attestation verified against AETHER Canadian sovereign root-of-trust.
                    </p>
                  </div>
                </div>

                <div className="text-right font-mono text-[11px] text-slate-400 shrink-0">
                  <div>Verified: {new Date(attestationData.verification_timestamp).toLocaleTimeString()}</div>
                  <div className="text-emerald-400 font-bold">PUE {attestationData.thermal_pue} • Clean Hydro</div>
                </div>
              </div>

              {/* Grid of Key Attributes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 space-y-1">
                  <div className="text-slate-500 text-[10px]">SOVEREIGN JURISDICTION</div>
                  <div className="text-amber-300 font-semibold flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-amber-400" />
                    <span>{attestationData.jurisdiction}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 pt-1">
                    PIPEDA &amp; Protected B Certified (Zero US CLOUD Act Nexus)
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 space-y-1">
                  <div className="text-slate-500 text-[10px]">HARDWARE ROOT OF TRUST</div>
                  <div className="text-cyan-300 font-semibold flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{attestationData.hardware_root_of_trust}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 pt-1">
                    Confidential VM memory encryption with optical diode outbound isolation
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 space-y-1">
                  <div className="text-slate-500 text-[10px]">DATACENTER ZONE &amp; POWER</div>
                  <div className="text-emerald-300 font-semibold flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{attestationData.datacenter_zone}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 pt-1">
                    {attestationData.substation_interconnect}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 space-y-1">
                  <div className="text-slate-500 text-[10px]">OPTICAL EGRESS BARRIER</div>
                  <div className="text-purple-300 font-semibold flex items-center gap-1.5">
                    <Server className="h-3.5 w-3.5 text-purple-400" />
                    <span>{attestationData.zero_egress_optical_diode}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 pt-1">
                    Physical hardware layer blocks unauthorized cross-border packet transmission
                  </div>
                </div>
              </div>

              {/* Cryptographic SHA-256 HMAC Hash */}
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-400 flex items-center gap-1.5">
                    <Fingerprint className="h-3.5 w-3.5 text-cyan-400" />
                    CRYPTOGRAPHIC ISOLATION KEY HASH (SHA-256 HKDF)
                  </span>
                  <button
                    onClick={() => handleCopy(attestationData.cryptographic_hash, 'hash')}
                    className="flex items-center gap-1 text-[11px] font-mono text-cyan-400 hover:text-cyan-300"
                  >
                    {copiedKey === 'hash' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedKey === 'hash' ? 'Copied' : 'Copy Hash'}</span>
                  </button>
                </div>
                <div className="font-mono text-[11px] text-cyan-300 break-all bg-slate-900/90 rounded-lg p-2.5 border border-cyan-900/30 select-all">
                  {attestationData.cryptographic_hash}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onNavigateTab('orchestrator');
                  }}
                  className="flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 font-mono text-xs text-slate-200 transition-colors"
                >
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  <span>Dispatch via Multi-Agent Orchestrator</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onNavigateTab('fabric');
                  }}
                  className="flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2 font-mono text-xs text-slate-200 transition-colors"
                >
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Inspect in Tenant Vault</span>
                </button>

                {onSelectAiPrompt && (
                  <button
                    onClick={() => {
                      onClose();
                      onSelectAiPrompt(
                        `Conduct an executive sovereign security audit on token ${identifier} bound to enclave ${attestationData.enclave_id}. Verify zero-egress hardware compliance and Canadian data sovereignty under the PIPEDA framework.`
                      );
                    }}
                    className="flex items-center gap-2 rounded-xl bg-cyan-950/60 hover:bg-cyan-900/80 border border-cyan-500/40 px-4 py-2 font-mono text-xs text-cyan-300 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Run Gemini AI Security Audit</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
