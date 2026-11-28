import React, { useState } from 'react';
import {
  Shield,
  Zap,
  Cpu,
  Layers,
  Server,
  Lock,
  Flame,
  Activity,
  Droplets,
  Terminal,
  Globe,
  Radio,
  FileCode2,
  Copy,
  Check,
  Download,
  Eye,
  Sparkles,
  Sliders,
  ExternalLink,
  ChevronRight,
  Maximize2,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { TabType } from '../types';
import { BrandAssetGenerator } from './BrandAssetGenerator';
import { sanitizeSvgMarkup } from '../utils/sanitize';

interface BrandSystemViewProps {
  onNavigateTab: (tab: TabType) => void;
}

interface BrandAsset {
  id: string;
  title: string;
  category: 'IDENTITY' | 'ARCHITECTURE' | 'GEOSPATIAL' | 'SILICON';
  aspectRatio: string;
  resolution: string;
  src: string;
  description: string;
  tags: string[];
}

const BRAND_ASSETS: BrandAsset[] = [
  {
    id: 'brand-mark',
    title: 'AETHER Sovereign Compute Emblem',
    category: 'IDENTITY',
    aspectRatio: '1:1 (Square)',
    resolution: '1024 x 1024 px',
    src: '/src/assets/images/aether_brand_mark_1789446116206.jpg',
    description: 'Minimalist obsidian and titanium emblem combining an architectural ligature of "Æ" with a high-density diamond compute lattice and precision neon-cyan edge-lighting.',
    tags: ['Brand Mark', 'Monogram', 'Vector-Grade', 'Industrial Cyber-Sovereignty']
  },
  {
    id: 'immersion-pod',
    title: 'AETHER-POD-140 Modular Immersion CAD',
    category: 'ARCHITECTURE',
    aspectRatio: '16:9 (Widescreen)',
    resolution: '1792 x 1024 px',
    src: '/src/assets/images/aether_immersion_pod_1789446128791.jpg',
    description: 'Heavy-duty 48U containerized liquid immersion data center pod with 316L stainless steel quick-disconnect fluid manifolds, illuminated PAO dielectric fluid, and laser-etched sovereign titanium chassis.',
    tags: ['Modular Pod', 'Liquid Immersion', '140 kW Density', 'Thermodynamic CAD']
  },
  {
    id: 'sovereign-mesh',
    title: 'Pan-Canadian Sovereign Mesh Corridor',
    category: 'GEOSPATIAL',
    aspectRatio: '16:9 (Widescreen)',
    resolution: '1792 x 1024 px',
    src: '/src/assets/images/aether_sovereign_mesh_1789446141059.jpg',
    description: 'Clean isometric topographic network visualization across Canadian geography. Depicts dark obsidian elevation contours, dedicated DWDM dark fiber corridors, and hexagonal cyber-defense perimeter shields.',
    tags: ['Geospatial', 'Cyber Defense Grid', '100% Data Residency', 'BTM Mesh']
  },
  {
    id: 'silicon-die',
    title: 'AETHER-One Sovereign NPU Silicon Die',
    category: 'SILICON',
    aspectRatio: '1:1 (Square)',
    resolution: '1024 x 1024 px',
    src: '/src/assets/images/aether_silicon_die_1789446152253.jpg',
    description: 'Macro close-up product photograph of custom sovereign AI accelerator die with high-bandwidth memory (HBM3e) stacks, direct-to-die micro-channel copper cold plates, and precision gold traces.',
    tags: ['Custom NPU', 'HBM3e Stacks', 'Direct Cold Plate', 'Semiconductor Macro']
  }
];

interface CustomIconSpec {
  id: string;
  name: string;
  category: 'INFRASTRUCTURE' | 'SOVEREIGNTY' | 'THERMAL' | 'FINANCE';
  svgString: string;
  description: string;
}

const CUSTOM_ICONS: CustomIconSpec[] = [
  {
    id: 'sovereign-shield-lock',
    name: 'Sovereign Shield & Data Residency',
    category: 'SOVEREIGNTY',
    description: 'Represents 100% Canadian data residency with immunity from US CLOUD Act extra-territorial subpoena.',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10 11V9a2 2 0 1 1 4 0v2"/></svg>`
  },
  {
    id: 'immersion-flow-core',
    name: 'Dielectric PAO Immersion Loop',
    category: 'THERMAL',
    description: 'Dual-phase and single-phase synthetic polyalphaolefin fluid circulation at 2.1 LPM/kW flow rates.',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/><path d="M12 9v6"/><path d="M9 12h6"/></svg>`
  },
  {
    id: 'btm-hydro-grid',
    name: 'Behind-the-Meter Hydro Interconnect',
    category: 'INFRASTRUCTURE',
    description: 'Direct dual-radial 120kV switchyard coupling bypassing public utility grid queues at 1.038 PUE.',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
  },
  {
    id: 'pod-density-cluster',
    name: 'AETHER-POD 140 kW Ultra-Density',
    category: 'INFRASTRUCTURE',
    description: '48U modular containerized immersion pod engineered for next-gen 1,400W+ AI accelerators.',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/><circle cx="17" cy="6" r="1"/><circle cx="17" cy="18" r="1"/></svg>`
  },
  {
    id: 'silicon-fabric-matrix',
    name: 'Sovereign Silicon Fabric & RoCEv2',
    category: 'INFRASTRUCTURE',
    description: 'Ultra-low latency non-blocking 800Gbps RDMA fabric with hardware RoT cryptographic attestation.',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3"/><path d="M15 1v3"/><path d="M9 20v3"/><path d="M15 20v3"/><path d="M20 9h3"/><path d="M20 14h3"/><path d="M1 9h3"/><path d="M1 14h3"/></svg>`
  },
  {
    id: 'district-heat-circularity',
    name: '65°C Thermodynamic Heat Recovery',
    category: 'THERMAL',
    description: 'Direct hydronic export of 65°C immersion coolant to greenhouse and urban district heating networks.',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`
  },
  {
    id: 'financial-take-or-pay',
    name: 'Take-or-Pay Sovereign Covenants',
    category: 'FINANCE',
    description: 'Institutional debt covenants, 68.4% EBITDA floor, and long-tenor capacity contracts.',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`
  },
  {
    id: 'crypto-attestation-seal',
    name: 'Cryptographic Hardware Root-of-Trust',
    category: 'SOVEREIGNTY',
    description: 'Hardware-enforced TPM 2.0 enclave sealing and runtime memory attestation under Canadian custody.',
    svgString: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`
  }
];

export const BrandSystemView: React.FC<BrandSystemViewProps> = ({ onNavigateTab }) => {
  const [brandAssets, setBrandAssets] = useState<BrandAsset[]>(BRAND_ASSETS);
  const [selectedAsset, setSelectedAsset] = useState<BrandAsset | null>(BRAND_ASSETS[0]);
  const [copiedSvgId, setCopiedSvgId] = useState<string | null>(null);
  const [copiedAssetUrl, setCopiedAssetUrl] = useState<boolean>(false);
  const [iconStroke, setIconStroke] = useState<string>('text-cyan-400');
  const [iconSize, setIconSize] = useState<number>(32);
  const [activeAssetFilter, setActiveAssetFilter] = useState<'ALL' | 'IDENTITY' | 'ARCHITECTURE' | 'GEOSPATIAL' | 'SILICON'>('ALL');
  const [activeSection, setActiveSection] = useState<'all' | 'generator' | 'gallery' | 'icons' | 'tokens'>('all');

  const handleCopySvg = (id: string, svg: string) => {
    navigator.clipboard.writeText(svg);
    setCopiedSvgId(id);
    setTimeout(() => setCopiedSvgId(null), 2000);
  };

  const handleAddAssetToGallery = (newAsset: {
    id: string;
    title: string;
    category: 'IDENTITY' | 'ARCHITECTURE' | 'GEOSPATIAL' | 'SILICON';
    aspectRatio: string;
    resolution: string;
    src: string;
    description: string;
    tags: string[];
  }) => {
    setBrandAssets((prev) => [newAsset, ...prev]);
    setSelectedAsset(newAsset);
  };

  const filteredAssets = activeAssetFilter === 'ALL'
    ? brandAssets
    : brandAssets.filter((a) => a.category === activeAssetFilter);

  return (
    <div className="space-y-10 py-4">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-cyan-400">
              AETHER-BRAND-SYSTEM // DESIGN SPECS
            </span>
            <span className="text-slate-600">•</span>
            <span className="font-mono text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">
              CYBER-SOVEREIGN SPECIFICATION v4.2
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Industrial Brand Identity & Iconography System
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
            A comprehensive design system for AETHER Sovereign Compute Systems. Engineered for industrial CAD blueprints, high-density server rack stenciling, institutional investor dossiers, and cyber-sovereign digital interfaces.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveSection('generator')}
            className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs transition-all ${
              activeSection === 'generator'
                ? 'border-cyan-400 bg-cyan-950 text-cyan-300 font-bold shadow'
                : 'border-cyan-500/30 bg-cyan-950/40 text-cyan-300 hover:bg-cyan-900/40'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>Asset Forge (Generator)</span>
          </button>
          <button
            onClick={() => onNavigateTab('blueprint')}
            className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-300 hover:bg-slate-800 transition-colors"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>Immersion Blueprint</span>
          </button>
          <button
            onClick={() => onNavigateTab('orchestrator')}
            className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 font-mono text-xs text-slate-300 hover:bg-slate-800 transition-colors"
          >
            <Terminal className="h-3.5 w-3.5 text-cyan-400" />
            <span>Orchestrator Matrix</span>
          </button>
        </div>
      </div>

      {/* Interactive Section Navigation Pills */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800/80 pb-3 font-mono text-xs">
        <span className="text-slate-400 text-[11px] font-semibold mr-1">Section Focus:</span>
        <button
          onClick={() => setActiveSection('all')}
          className={`px-3 py-1 rounded-lg text-xs transition-colors ${
            activeSection === 'all'
              ? 'bg-cyan-500 text-slate-950 font-bold'
              : 'border border-slate-800 bg-slate-900 text-slate-300 hover:text-white'
          }`}
        >
          Complete Suite (All)
        </button>
        <button
          onClick={() => setActiveSection('generator')}
          className={`px-3 py-1 rounded-lg text-xs transition-colors flex items-center gap-1.5 ${
            activeSection === 'generator'
              ? 'bg-cyan-500 text-slate-950 font-bold'
              : 'border border-cyan-500/30 bg-cyan-950/40 text-cyan-300 hover:bg-cyan-900/40'
          }`}
        >
          <Sparkles className="h-3 w-3" />
          <span>Vector & Pitch Asset Generator</span>
        </button>
        <button
          onClick={() => setActiveSection('gallery')}
          className={`px-3 py-1 rounded-lg text-xs transition-colors ${
            activeSection === 'gallery'
              ? 'bg-cyan-500 text-slate-950 font-bold'
              : 'border border-slate-800 bg-slate-900 text-slate-300 hover:text-white'
          }`}
        >
          Brand Assets Gallery ({brandAssets.length})
        </button>
        <button
          onClick={() => setActiveSection('icons')}
          className={`px-3 py-1 rounded-lg text-xs transition-colors ${
            activeSection === 'icons'
              ? 'bg-cyan-500 text-slate-950 font-bold'
              : 'border border-slate-800 bg-slate-900 text-slate-300 hover:text-white'
          }`}
        >
          Modular Icon Library (SVG)
        </button>
        <button
          onClick={() => setActiveSection('tokens')}
          className={`px-3 py-1 rounded-lg text-xs transition-colors ${
            activeSection === 'tokens'
              ? 'bg-cyan-500 text-slate-950 font-bold'
              : 'border border-slate-800 bg-slate-900 text-slate-300 hover:text-white'
          }`}
        >
          Design Tokens & Placards
        </button>
      </div>

      {/* Vector & Image Asset Generator Tool */}
      {(activeSection === 'all' || activeSection === 'generator') && (
        <div id="asset-generator">
          <BrandAssetGenerator onAddToGallery={handleAddAssetToGallery} />
        </div>
      )}

      {/* Hero Asset Showcase Section */}
      {(activeSection === 'all' || activeSection === 'gallery') && (
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-400" />
              High-Fidelity Sovereign Brand Assets
            </h3>
            <p className="text-xs text-slate-400">
              High-resolution visual assets generated with custom physical-rendering models for AETHER infrastructure.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900/80 border border-slate-800 font-mono text-xs">
            {(['ALL', 'IDENTITY', 'ARCHITECTURE', 'GEOSPATIAL', 'SILICON'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveAssetFilter(filter)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                  activeAssetFilter === filter
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Asset Viewer */}
        {selectedAsset && (
          <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/80 p-5 sm:p-6 backdrop-blur space-y-6 shadow-2xl shadow-cyan-950/40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Image Preview Container */}
              <div className="lg:col-span-7 relative group overflow-hidden rounded-xl border border-slate-800 bg-black/60 aspect-[16/10] flex items-center justify-center">
                <img
                  src={selectedAsset.src}
                  alt={selectedAsset.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur border border-slate-700/80 px-2.5 py-1 rounded-lg font-mono text-[10px] text-cyan-300 font-bold">
                  {selectedAsset.category} // {selectedAsset.aspectRatio}
                </div>
                <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur border border-slate-700/80 px-2.5 py-1 rounded-lg font-mono text-[10px] text-emerald-400 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3" />
                  VERIFIED ASSET READY
                </div>
              </div>

              {/* Asset Technical Details */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-1">
                  <span className="font-mono text-[11px] text-cyan-400 font-bold uppercase tracking-wider">
                    Asset Spec // {selectedAsset.id}
                  </span>
                  <h4 className="text-xl font-extrabold text-white tracking-tight">
                    {selectedAsset.title}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed pt-1">
                    {selectedAsset.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                    <span className="text-[10px] text-slate-400 block mb-1">Native Resolution</span>
                    <span className="text-white font-bold">{selectedAsset.resolution}</span>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                    <span className="text-[10px] text-slate-400 block mb-1">Aspect Ratio</span>
                    <span className="text-cyan-300 font-bold">{selectedAsset.aspectRatio}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono text-slate-400 block">Metadata Tags:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAsset.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-[10px] text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <a
                    href={selectedAsset.src}
                    download={`${selectedAsset.id}.jpg`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 px-4 py-2.5 font-mono text-xs font-bold text-slate-950 transition-colors shadow-lg shadow-cyan-500/20"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Full Asset</span>
                  </a>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.origin + selectedAsset.src);
                      setCopiedAssetUrl(true);
                      setTimeout(() => setCopiedAssetUrl(false), 2500);
                    }}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 font-mono text-xs transition-colors ${
                      copiedAssetUrl
                        ? 'border-emerald-500/50 bg-emerald-950/40 text-emerald-300'
                        : 'border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200'
                    }`}
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>{copiedAssetUrl ? 'Copied to Clipboard!' : 'Copy Asset Path'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Thumbnails Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => setSelectedAsset(asset)}
              className={`cursor-pointer rounded-xl border transition-all overflow-hidden p-3 bg-slate-900/60 space-y-2.5 ${
                selectedAsset?.id === asset.id
                  ? 'border-cyan-400 bg-slate-900 shadow-md shadow-cyan-500/10'
                  : 'border-slate-800 hover:border-slate-700 hover:bg-slate-900/80'
              }`}
            >
              <div className="aspect-video w-full rounded-lg overflow-hidden bg-black/80 relative">
                <img
                  src={asset.src}
                  alt={asset.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-1.5 left-1.5 bg-slate-950/90 text-cyan-300 font-mono text-[9px] px-1.5 py-0.5 rounded font-bold">
                  {asset.category}
                </span>
              </div>
              <div>
                <h5 className="text-xs font-bold text-white truncate">{asset.title}</h5>
                <span className="text-[10px] font-mono text-slate-400">{asset.resolution}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      )}

      {/* Cyber-Sovereign Design Tokens & Color Matrix */}
      {(activeSection === 'all' || activeSection === 'tokens') && (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-6">
        <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sliders className="h-4 w-4 text-cyan-400" />
              Sovereign Design Tokens & Color Palette
            </h3>
            <p className="text-xs text-slate-400">
              Engineered for high contrast, maximum legibility under server room illumination, and strict WCAG AA compliance.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-400">Design Spec 2026</span>
        </div>

        {/* Swatches Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            {
              name: 'Obsidian Canvas',
              hex: '#020617',
              role: 'Deep Sovereign Background',
              sampleBg: 'bg-slate-950',
              textColor: 'text-white'
            },
            {
              name: 'Cyber Cyan',
              hex: '#06b6d4',
              role: 'Primary Photon & Telemetry',
              sampleBg: 'bg-cyan-500',
              textColor: 'text-slate-950'
            },
            {
              name: 'Sovereign Emerald',
              hex: '#10b981',
              role: 'Hardware Verification & Hydro',
              sampleBg: 'bg-emerald-500',
              textColor: 'text-slate-950'
            },
            {
              name: 'Amber Threshold',
              hex: '#f59e0b',
              role: 'Human-in-the-Loop Review Gate',
              sampleBg: 'bg-amber-500',
              textColor: 'text-slate-950'
            },
            {
              name: 'Titanium Carbon',
              hex: '#1e293b',
              role: 'Submerged Chassis & Pod CAD',
              sampleBg: 'bg-slate-800',
              textColor: 'text-white'
            },
            {
              name: 'Hyper-Grid Blue',
              hex: '#3b82f6',
              role: '800G RoCEv2 Fabric Interlink',
              sampleBg: 'bg-blue-500',
              textColor: 'text-white'
            }
          ].map((token) => (
            <div
              key={token.name}
              className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-2 font-mono text-xs"
            >
              <div
                className={`h-12 w-full rounded-lg ${token.sampleBg} flex items-end p-1.5 shadow-inner`}
              >
                <span className={`text-[10px] font-bold ${token.textColor}`}>{token.hex}</span>
              </div>
              <div>
                <span className="text-white font-bold text-[11px] block">{token.name}</span>
                <span className="text-[10px] text-slate-400 leading-tight block">{token.role}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Typography Trio */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-800 font-mono text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-1">
            <span className="text-[10px] text-cyan-400 font-bold">DISPLAY // MONUMENTAL</span>
            <div className="text-lg font-bold text-white font-serif tracking-wider">Cinzel Decorative</div>
            <p className="text-[11px] text-slate-400 font-sans">
              Used for sovereign identity titles, executive treaties, and external institutional banners.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-1">
            <span className="text-[10px] text-cyan-400 font-bold">TELEMETRY & HARDWARE</span>
            <div className="text-lg font-bold text-cyan-300 font-mono">JetBrains Mono</div>
            <p className="text-[11px] text-slate-400 font-sans">
              Used for live PUE readings, CAD coordinates, cryptographic verification hashes, and APIs.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-1">
            <span className="text-[10px] text-cyan-400 font-bold">OPERATIONAL BODY</span>
            <div className="text-lg font-bold text-white font-sans">Plus Jakarta Sans</div>
            <p className="text-[11px] text-slate-400 font-sans">
              Used for strategic narrative, executive dossiers, financial models, and operational dashboards.
            </p>
          </div>
        </div>
      </div>
      )}

      {/* Industrial-Grade Modular Iconography Suite */}
      {(activeSection === 'all' || activeSection === 'icons') && (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileCode2 className="h-4 w-4 text-cyan-400" />
              Modular Industrial Iconography Library (SVG Vector)
            </h3>
            <p className="text-xs text-slate-400">
              Precision geometric icons crafted for 24x24px grid alignment with 1.8px stroke uniformity and zero unnecessary ornamentation.
            </p>
          </div>

          {/* Interactive Styling Controls */}
          <div className="flex items-center gap-3 font-mono text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 text-[11px]">Tone:</span>
              <select
                value={iconStroke}
                onChange={(e) => setIconStroke(e.target.value)}
                className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white"
              >
                <option value="text-cyan-400">Cyber Cyan</option>
                <option value="text-emerald-400">Sovereign Emerald</option>
                <option value="text-amber-400">Amber Warning</option>
                <option value="text-white">Titanium White</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 text-[11px]">Size:</span>
              <select
                value={iconSize}
                onChange={(e) => setIconSize(Number(e.target.value))}
                className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-white"
              >
                <option value={24}>24px</option>
                <option value={32}>32px</option>
                <option value={40}>40px</option>
              </select>
            </div>
          </div>
        </div>

        {/* Icon Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CUSTOM_ICONS.map((icon) => (
            <div
              key={icon.id}
              className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3 flex flex-col justify-between group hover:border-cyan-500/40 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div
                    className={`p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center ${iconStroke}`}
                    style={{ width: iconSize + 20, height: iconSize + 20 }}
                    dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(icon.svgString) }}
                  />
                  <span className="font-mono text-[9px] text-slate-400 border border-slate-800 rounded px-1.5 py-0.5">
                    {icon.category}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {icon.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 pt-1 leading-snug">
                    {icon.description}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-900 flex items-center justify-between">
                <span className="font-mono text-[10px] text-slate-500">{icon.id}</span>
                <button
                  onClick={() => handleCopySvg(icon.id, icon.svgString)}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  {copiedSvgId === icon.id ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy SVG</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      )}

      {/* Industrial Hardware Stencil & Placarding Guidelines */}
      {(activeSection === 'all' || activeSection === 'tokens') && (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-emerald-400" />
            <h3 className="text-lg font-bold text-white">
              Physical Rack Placarding & Laser-Etching Specifications
            </h3>
          </div>
          <span className="font-mono text-xs text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">
            STANAG / CSA C22.2 COMPLIANT
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs text-slate-300">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
            <span className="text-cyan-400 font-bold block">1. Immersion Chamber Placard</span>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Laser-etched on 316L brushed stainless steel plate. Must include dielectric fluid type (CAS: 68037-01-4 PAO), total liquid volume (1,200 L), max flow velocity, and emergency hydraulic shut-off valve diagrams.
            </p>
            <div className="rounded bg-slate-900 p-2 text-[10px] text-cyan-300">
              STENCIL: "AETHER-POD-140 // DIELECTRIC PAO // 2.1 LPM/kW"
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
            <span className="text-emerald-400 font-bold block">2. Sovereign Data Residency Badge</span>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Affixed to all rack ingress doors. Certifies 100% Canadian soil custody, physical security per RCMP Protected B guidelines, and hardware cryptographic root-of-trust tamper switches.
            </p>
            <div className="rounded bg-slate-900 p-2 text-[10px] text-emerald-300">
              BADGE: "PROTECTED B // ZERO US CLOUD ACT // 100% CAN"
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2">
            <span className="text-amber-400 font-bold block">3. 120kV Substation Interlink Notice</span>
            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              High-voltage behind-the-meter connection markings. Details dual-radial 120kV transformer step-down feeds, vacuum circuit breaker sync, and automatic transfer switch (ATS) failover parameters.
            </p>
            <div className="rounded bg-slate-900 p-2 text-[10px] text-amber-300">
              WARNING: "120kV BTM DUAL-RADIAL // DANGER HIGH VOLTAGE"
            </div>
          </div>
        </div>
      </div>
      )}
    </div>
  );
};
