import React, { useState, useRef } from 'react';
import {
  Sparkles,
  Download,
  Copy,
  Check,
  Code2,
  Image as ImageIcon,
  Layers,
  Zap,
  Shield,
  RefreshCw,
  Maximize2,
  FileText,
  Sliders,
  AlertCircle,
  FolderPlus,
  Eye,
  Cpu,
  Flame,
  Network
} from 'lucide-react';
import { sanitizeSvgMarkup } from '../utils/sanitize';

export interface GeneratedAssetItem {
  id: string;
  title: string;
  type: 'vector-svg' | 'raster-image';
  prompt: string;
  category: 'ARCHITECTURE' | 'SOVEREIGNTY' | 'THERMAL' | 'SILICON' | 'FINANCE';
  svgContent?: string;
  imageUrl?: string;
  aspectRatio: string;
  timestamp: string;
}

interface BrandAssetGeneratorProps {
  onAddToGallery?: (asset: {
    id: string;
    title: string;
    category: 'IDENTITY' | 'ARCHITECTURE' | 'GEOSPATIAL' | 'SILICON';
    aspectRatio: string;
    resolution: string;
    src: string;
    description: string;
    tags: string[];
  }) => void;
}

// Built-in starter vector assets for immediate pitch-deck presentation use
const STARTER_VECTORS: GeneratedAssetItem[] = [
  {
    id: 'starter-immersion-schematic',
    title: 'AETHER-POD-140 Dual-Loop Immersion Flowchart',
    type: 'vector-svg',
    category: 'ARCHITECTURE',
    prompt: '48U containerized liquid immersion pod closed-loop schematic with primary PAO loop, secondary plate heat exchanger, and 65°C district hydronic export.',
    aspectRatio: '16:10 (800x500)',
    timestamp: '2026-09-14T21:00:00Z',
    svgContent: `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" style="background:#020617; font-family:'JetBrains Mono', monospace;">
  <defs>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" stroke-width="0.7" stroke-dasharray="2 2" />
    </pattern>
    <linearGradient id="cyanGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#0891b2" stop-opacity="0.3" />
    </linearGradient>
    <linearGradient id="amberGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#b45309" stop-opacity="0.4" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <rect width="800" height="500" fill="#020617" />
  <rect width="800" height="500" fill="url(#grid)" />

  <!-- Header Branding -->
  <text x="35" y="42" fill="#38bdf8" font-size="11" font-weight="700" letter-spacing="2">AETHER SOVEREIGN COMPUTE // THERMODYNAMIC CAD SPEC</text>
  <text x="35" y="66" fill="#f8fafc" font-size="18" font-weight="800">AETHER-POD-140 : CLOSED-LOOP IMMERSION MANIFOLD</text>
  <text x="765" y="42" text-anchor="end" fill="#10b981" font-size="10" font-weight="600">PUE: 1.038 // ZERO CHILLER</text>
  <line x1="35" y1="78" x2="765" y2="78" stroke="#334155" stroke-width="1" />

  <!-- 48U Immersion Tank Block -->
  <rect x="50" y="110" width="220" height="310" rx="8" fill="#0f172a" stroke="#06b6d4" stroke-width="1.8" filter="url(#glow)" />
  <rect x="62" y="122" width="196" height="286" rx="4" fill="#020617" stroke="#1e293b" stroke-width="1" />
  <text x="160" y="146" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">48U IMMERSION CORE</text>
  <text x="160" y="162" text-anchor="middle" fill="#94a3b8" font-size="9">SYNTHETIC PAO DIELECTRIC</text>

  <!-- Server Blades Submerged -->
  <g fill="#1e293b" stroke="#0ea5e9" stroke-width="1">
    <rect x="75" y="178" width="170" height="14" rx="2" />
    <rect x="75" y="198" width="170" height="14" rx="2" />
    <rect x="75" y="218" width="170" height="14" rx="2" />
    <rect x="75" y="238" width="170" height="14" rx="2" />
    <rect x="75" y="258" width="170" height="14" rx="2" />
    <rect x="75" y="278" width="170" height="14" rx="2" />
    <rect x="75" y="298" width="170" height="14" rx="2" />
    <rect x="75" y="318" width="170" height="14" rx="2" />
  </g>
  <text x="160" y="354" text-anchor="middle" fill="#f59e0b" font-size="10" font-weight="700">140 kW / TANK DENSITY</text>
  <text x="160" y="372" text-anchor="middle" fill="#64748b" font-size="9">1,200 L DIELECTRIC VOLUME</text>

  <!-- Flow Manifolds -->
  <path d="M 270 200 L 370 200" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" />
  <polygon points="365,196 375,200 365,204" fill="#f59e0b" />
  <text x="320" y="190" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">68.2°C OUTLET</text>

  <path d="M 370 340 L 270 340" fill="none" stroke="#06b6d4" stroke-width="3" stroke-linecap="round" />
  <polygon points="275,336 265,340 275,344" fill="#06b6d4" />
  <text x="320" y="332" text-anchor="middle" fill="#06b6d4" font-size="9" font-weight="700">38.0°C INLET</text>

  <!-- Central Plate Heat Exchanger (CDU) -->
  <rect x="375" y="140" width="150" height="250" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="1.5" />
  <text x="450" y="166" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">PLATE HEAT EXCHANGER</text>
  <text x="450" y="182" text-anchor="middle" fill="#94a3b8" font-size="9">316L STAINLESS STEEL</text>
  <line x1="395" y1="200" x2="505" y2="200" stroke="#334155" stroke-width="1" />

  <circle cx="450" cy="245" r="28" fill="#020617" stroke="#06b6d4" stroke-width="2" />
  <path d="M 438 245 L 462 245 M 450 233 L 450 257" stroke="#06b6d4" stroke-width="2" />
  <text x="450" y="290" text-anchor="middle" fill="#38bdf8" font-size="9">N+1 MAG-DRIVE PUMP</text>
  <text x="450" y="308" text-anchor="middle" fill="#10b981" font-size="9" font-weight="700">ΔT APPROACH: 2.4°C</text>

  <!-- Secondary Loop to Municipal Heat Export -->
  <path d="M 525 200 L 625 200" fill="none" stroke="#f97316" stroke-width="3" stroke-linecap="round" />
  <polygon points="620,196 630,200 620,204" fill="#f97316" />
  <text x="575" y="190" text-anchor="middle" fill="#f97316" font-size="9" font-weight="700">65.4°C HYDRONIC</text>

  <path d="M 625 340 L 525 340" fill="none" stroke="#0ea5e9" stroke-width="3" stroke-linecap="round" />
  <polygon points="530,336 520,340 530,344" fill="#0ea5e9" />
  <text x="575" y="332" text-anchor="middle" fill="#0ea5e9" font-size="9" font-weight="700">22.0°C RETURN</text>

  <!-- District Energy / Free-Cooling Module -->
  <rect x="630" y="140" width="135" height="250" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="1.8" />
  <text x="697" y="170" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">DISTRICT HEATING</text>
  <text x="697" y="186" text-anchor="middle" fill="#94a3b8" font-size="9">MUNICIPAL RE-USE</text>
  <text x="697" y="240" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="800">450 HOMES</text>
  <text x="697" y="258" text-anchor="middle" fill="#64748b" font-size="9">HEATED PER MW</text>
  <text x="697" y="300" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">$32 CAD/MWh</text>
  <text x="697" y="318" text-anchor="middle" fill="#64748b" font-size="9">SECONDARY REVENUE</text>

  <!-- Status Bar Footer -->
  <rect x="35" y="445" width="730" height="32" rx="6" fill="#0f172a" stroke="#1e293b" stroke-width="1" />
  <text x="50" y="465" fill="#64748b" font-size="10">STATUS:</text>
  <text x="105" y="465" fill="#10b981" font-size="10" font-weight="700">CLOSED-LOOP DIELECTRIC ENFORCED</text>
  <text x="360" y="465" fill="#64748b" font-size="10">ATMOSPHERIC CONSUMPTION:</text>
  <text x="535" y="465" fill="#38bdf8" font-size="10" font-weight="700">0.00 GAL H2O / MWh</text>
  <text x="750" y="465" text-anchor="end" fill="#f59e0b" font-size="10" font-weight="700">STANAG C22.2</text>
</svg>`
  },
  {
    id: 'starter-sovereign-seal',
    title: 'Protected B Canadian Data Sovereignty Seal',
    type: 'vector-svg',
    category: 'SOVEREIGNTY',
    prompt: 'Circular high-security stamp for Protected B data residency, Canadian soil jurisdiction, and zero US CLOUD Act exposure.',
    aspectRatio: '1:1 (600x600)',
    timestamp: '2026-09-14T21:05:00Z',
    svgContent: `<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" style="background:#020617; font-family:'JetBrains Mono', monospace;">
  <defs>
    <linearGradient id="sealGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#06b6d4" />
      <stop offset="50%" stop-color="#10b981" />
      <stop offset="100%" stop-color="#3b82f6" />
    </linearGradient>
  </defs>

  <rect width="600" height="600" fill="#020617" />

  <!-- Outer Concentric Rings -->
  <circle cx="300" cy="300" r="260" fill="none" stroke="#1e293b" stroke-width="2" />
  <circle cx="300" cy="300" r="248" fill="none" stroke="#06b6d4" stroke-width="2" stroke-dasharray="6 4" opacity="0.8" />
  <circle cx="300" cy="300" r="236" fill="#090d16" stroke="#10b981" stroke-width="1.5" />
  <circle cx="300" cy="300" r="175" fill="#020617" stroke="#334155" stroke-width="1.5" />

  <!-- Circular Technical Text -->
  <path id="textCircleTop" d="M 120,300 A 180,180 0 0,1 480,300" fill="none" />
  <text font-size="11" font-weight="800" fill="#38bdf8" letter-spacing="3.5">
    <textPath href="#textCircleTop" startOffset="50%" text-anchor="middle">
      AETHER SOVEREIGN COMPUTE // CANADIAN SOIL
    </textPath>
  </text>

  <path id="textCircleBottom" d="M 480,300 A 180,180 0 0,1 120,300" fill="none" />
  <text font-size="10" font-weight="700" fill="#10b981" letter-spacing="2.8">
    <textPath href="#textCircleBottom" startOffset="50%" text-anchor="middle">
      ZERO US CLOUD ACT EXPOSURE • PIPEDA ENFORCED
    </textPath>
  </text>

  <!-- Central Emblem Shield & Maple Leaf Geometry -->
  <polygon points="300,195 385,245 385,345 300,395 215,345 215,245" fill="#0f172a" stroke="#06b6d4" stroke-width="2.5" />
  
  <!-- Stylized Geometric Leaf / Node Lattice -->
  <path d="M 300 220 L 320 270 L 360 270 L 330 295 L 345 340 L 300 315 L 255 340 L 270 295 L 240 270 L 280 270 Z" fill="none" stroke="#10b981" stroke-width="2.2" stroke-linejoin="round" />
  
  <circle cx="300" cy="300" r="8" fill="#38bdf8" />
  <circle cx="300" cy="300" r="14" fill="none" stroke="#38bdf8" stroke-width="1" stroke-dasharray="2 2" />

  <!-- Badge Details -->
  <text x="300" y="435" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="800" letter-spacing="2">PROTECTED B</text>
  <text x="300" y="455" text-anchor="middle" fill="#64748b" font-size="9" letter-spacing="1">ROOT OF TRUST ENCLAVE</text>
  <text x="300" y="475" text-anchor="middle" fill="#38bdf8" font-size="8">SIG: 0x8F9A...4D2C</text>
</svg>`
  },
  {
    id: 'starter-grid-topology',
    title: '120kV Behind-The-Meter Dual-Radial Interconnect',
    type: 'vector-svg',
    category: 'ARCHITECTURE',
    prompt: 'Direct substation coupling diagram bypassing public distribution queues with dual 120kV transformers and N+1 sync switchgear.',
    aspectRatio: '16:10 (800x500)',
    timestamp: '2026-09-14T21:10:00Z',
    svgContent: `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" style="background:#020617; font-family:'JetBrains Mono', monospace;">
  <rect width="800" height="500" fill="#020617" />
  
  <!-- Grid Lines -->
  <g stroke="#1e293b" stroke-width="0.5">
    <line x1="0" y1="100" x2="800" y2="100" />
    <line x1="0" y1="200" x2="800" y2="200" />
    <line x1="0" y1="300" x2="800" y2="300" />
    <line x1="0" y1="400" x2="800" y2="400" />
  </g>

  <!-- Header -->
  <text x="35" y="42" fill="#f59e0b" font-size="11" font-weight="700" letter-spacing="2">INFRASTRUCTURE PILLAR I // POWER ARCHITECTURE</text>
  <text x="35" y="66" fill="#f8fafc" font-size="18" font-weight="800">120 kV BEHIND-THE-METER CLEAN SUBSTATION</text>
  <text x="765" y="42" text-anchor="end" fill="#10b981" font-size="10" font-weight="700">100% HYDRO-QUÉBEC DIRECT</text>
  <line x1="35" y1="78" x2="765" y2="78" stroke="#334155" stroke-width="1" />

  <!-- Hydro Transmission Tower Source -->
  <rect x="50" y="130" width="160" height="260" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="1.8" />
  <text x="130" y="160" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">HYDRO GENERATION</text>
  <text x="130" y="178" text-anchor="middle" fill="#64748b" font-size="9">735kV TO 120kV TRANSMISSION</text>
  <path d="M 130 195 L 110 270 L 150 270 Z M 100 240 L 160 240" fill="none" stroke="#10b981" stroke-width="2" />
  <text x="130" y="315" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">1.25 GW</text>
  <text x="130" y="333" text-anchor="middle" fill="#94a3b8" font-size="9">CLEAN BASELOAD ALLOCATION</text>
  <text x="130" y="355" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">3.8¢ CAD / kWh</text>

  <!-- Feeder Line A -->
  <path d="M 210 180 L 330 180" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 3" />
  <text x="270" y="170" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">FEEDER A: 120kV</text>

  <!-- Feeder Line B -->
  <path d="M 210 320 L 330 320" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="5 3" />
  <text x="270" y="310" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">FEEDER B: 120kV DUAL-RADIAL</text>

  <!-- On-Site Substation Stepdown -->
  <rect x="330" y="120" width="180" height="280" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.8" />
  <text x="420" y="150" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">BTM SWITCHYARD</text>
  <text x="420" y="168" text-anchor="middle" fill="#94a3b8" font-size="9">DUAL 75 MVA TRANSFORMERS</text>

  <rect x="350" y="185" width="140" height="40" rx="4" fill="#020617" stroke="#334155" stroke-width="1" />
  <text x="420" y="210" text-anchor="middle" fill="#38bdf8" font-size="9">STEPDOWN: 120kV -> 13.8kV</text>

  <rect x="350" y="240" width="140" height="40" rx="4" fill="#020617" stroke="#334155" stroke-width="1" />
  <text x="420" y="265" text-anchor="middle" fill="#10b981" font-size="9">FAST-TRANSFER VACUUM CB</text>

  <text x="420" y="320" text-anchor="middle" fill="#f8fafc" font-size="10" font-weight="700">N+1 REDUNDANT BUS</text>
  <text x="420" y="338" text-anchor="middle" fill="#94a3b8" font-size="9">NO UTILITY QUEUE WAIT</text>

  <!-- High-Density Distribution to Compute Hall -->
  <path d="M 510 250 L 610 250" fill="none" stroke="#06b6d4" stroke-width="3" />
  <polygon points="605,246 615,250 605,254" fill="#06b6d4" />
  <text x="560" y="240" text-anchor="middle" fill="#06b6d4" font-size="9" font-weight="700">415V BUSWAY</text>

  <!-- AETHER Compute Hall -->
  <rect x="610" y="130" width="150" height="260" rx="8" fill="#0f172a" stroke="#06b6d4" stroke-width="2" />
  <text x="685" y="160" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">AETHER HALL</text>
  <text x="685" y="178" text-anchor="middle" fill="#94a3b8" font-size="9">IMMERSION POD CLUSTER</text>
  <rect x="625" y="200" width="120" height="18" rx="2" fill="#020617" stroke="#06b6d4" stroke-width="1" />
  <rect x="625" y="225" width="120" height="18" rx="2" fill="#020617" stroke="#06b6d4" stroke-width="1" />
  <rect x="625" y="250" width="120" height="18" rx="2" fill="#020617" stroke="#06b6d4" stroke-width="1" />
  <rect x="625" y="275" width="120" height="18" rx="2" fill="#020617" stroke="#06b6d4" stroke-width="1" />
  <text x="685" y="325" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">100 MW HALL</text>
  <text x="685" y="343" text-anchor="middle" fill="#38bdf8" font-size="9">140 kW / POD DENSITY</text>
  <text x="685" y="365" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">TCO: -35% VS US</text>
</svg>`
  }
];

const PRESET_TEMPLATES = [
  {
    label: 'Immersion Pod 140kW Flowchart',
    prompt: '48U containerized liquid immersion pod closed-loop schematic with primary PAO loop, secondary plate heat exchanger, and 65°C district hydronic export.',
    category: 'ARCHITECTURE' as const,
    assetType: 'diagram',
    title: 'AETHER-POD-140 Closed-Loop Flowchart'
  },
  {
    label: '120kV Substation BTM Interconnect',
    prompt: 'Behind-the-meter 120kV dual-radial substation interconnect schematic directly linked to clean hydro-Québec generation with vacuum switchgear and 415V busway.',
    category: 'ARCHITECTURE' as const,
    assetType: 'diagram',
    title: '120kV BTM Substation Schematic'
  },
  {
    label: 'Protected B Sovereignty Seal',
    prompt: 'Circular high-security cryptographic badge and seal for Canadian Data Sovereignty, 100% domestic soil custody, and zero US CLOUD Act exposure.',
    category: 'SOVEREIGNTY' as const,
    assetType: 'badge',
    title: 'Protected B Canadian Residency Stamp'
  },
  {
    label: 'Pan-Canadian Dark Fiber Corridor',
    prompt: 'Isometric network topology map illustrating dedicated DWDM dark fiber corridors connecting Montreal, Ottawa, and Toronto foundational compute clusters with sub-3.8ms latency.',
    category: 'GEOSPATIAL' as const,
    assetType: 'map',
    title: 'Pan-Canadian Sovereign Mesh Corridor'
  },
  {
    label: 'AETHER-One NPU Silicon Packaging',
    prompt: 'Semiconductor architecture block diagram of custom AETHER-One sovereign NPU, displaying 3D-stacked HBM3e clusters, optical CXL fabric links, and direct cold plate mounting.',
    category: 'SILICON' as const,
    assetType: 'die',
    title: 'AETHER-One Sovereign Silicon Die Blueprint'
  },
  {
    label: 'District Heat Hydronic Loop',
    prompt: 'Hydronic thermal recovery flowchart demonstrating 65°C data center effluent export to municipal district heating for 450 residential homes per MW.',
    category: 'THERMAL' as const,
    assetType: 'diagram',
    title: '65°C Effluent District Heating Schematic'
  },
  {
    label: 'Take-or-Pay Debt Waterfall',
    prompt: 'Financial engineering waterfall diagram for sovereign AI infrastructure debt covenants, 68.4% EBITDA floor, and institutional anchor offtake contracts.',
    category: 'FINANCE' as const,
    assetType: 'infographic',
    title: 'Take-or-Pay Infrastructure Debt Covenants'
  }
];

export const BrandAssetGenerator: React.FC<BrandAssetGeneratorProps> = ({ onAddToGallery }) => {
  const [activeTab, setActiveTab] = useState<'vector-svg' | 'raster-ai'>('vector-svg');
  const [promptInput, setPromptInput] = useState<string>(
    '48U containerized liquid immersion pod closed-loop schematic with primary PAO loop, secondary plate heat exchanger, and 65°C district hydronic export.'
  );
  const [titleInput, setTitleInput] = useState<string>('AETHER-POD-140 Closed-Loop Flowchart');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '1:1' | '4:3'>('16:9');
  const [styleMode, setStyleMode] = useState<string>('cyber-cyan');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Active preview asset
  const [currentAsset, setCurrentAsset] = useState<GeneratedAssetItem>(STARTER_VECTORS[0]);
  const [generatedHistory, setGeneratedHistory] = useState<GeneratedAssetItem[]>(STARTER_VECTORS);
  const [viewMode, setViewMode] = useState<'preview' | 'code'>('preview');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [pinnedToGallery, setPinnedToGallery] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleSelectPreset = (preset: typeof PRESET_TEMPLATES[0]) => {
    setPromptInput(preset.prompt);
    setTitleInput(preset.title);
    setErrorMsg(null);
  };

  const handleGenerate = async () => {
    if (!promptInput.trim()) return;
    setIsGenerating(true);
    setErrorMsg(null);
    setPinnedToGallery(false);

    try {
      if (activeTab === 'vector-svg') {
        const response = await fetch('/api/brand/generate-vector-svg', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: promptInput,
            title: titleInput || 'Sovereign Vector Schematic',
            assetType: styleMode,
          }),
        });

        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.error || 'Vector generation failed.');
        }

        const newAsset: GeneratedAssetItem = {
          id: `vec-${Date.now()}`,
          title: titleInput || 'Custom Vector Asset',
          type: 'vector-svg',
          prompt: promptInput,
          category: 'ARCHITECTURE',
          svgContent: data.svg,
          aspectRatio: '16:10 (800x500)',
          timestamp: data.timestamp || new Date().toISOString(),
        };

        setCurrentAsset(newAsset);
        setGeneratedHistory((prev) => [newAsset, ...prev]);
      } else {
        // Raster / AI Image mode
        const response = await fetch('/api/brand/generate-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: promptInput,
            aspectRatio,
            style: styleMode,
          }),
        });

        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.error || 'Image generation failed.');
        }

        const newAsset: GeneratedAssetItem = {
          id: `img-${Date.now()}`,
          title: titleInput || 'Custom Sovereign Render',
          type: data.imageUrl ? 'raster-image' : 'vector-svg',
          prompt: promptInput,
          category: 'ARCHITECTURE',
          imageUrl: data.imageUrl,
          svgContent: data.svg,
          aspectRatio: aspectRatio,
          timestamp: data.timestamp || new Date().toISOString(),
        };

        setCurrentAsset(newAsset);
        setGeneratedHistory((prev) => [newAsset, ...prev]);
      }
    } catch (err: any) {
      console.error('Generation error:', err);
      setErrorMsg(err.message || 'An error occurred during asset generation.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadSvg = () => {
    if (!currentAsset.svgContent) return;
    const blob = new Blob([currentAsset.svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${currentAsset.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    if (currentAsset.imageUrl) {
      const link = document.createElement('a');
      link.href = currentAsset.imageUrl;
      link.download = `${currentAsset.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    if (!currentAsset.svgContent) return;
    // Convert SVG to PNG via client canvas
    const img = new Image();
    const svgBlob = new Blob([currentAsset.svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 1000;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `${currentAsset.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const handleCopySvgCode = () => {
    if (!currentAsset.svgContent) return;
    navigator.clipboard.writeText(currentAsset.svgContent);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handlePinToGallery = () => {
    if (!onAddToGallery) return;

    let src = '';
    if (currentAsset.imageUrl) {
      src = currentAsset.imageUrl;
    } else if (currentAsset.svgContent) {
      // Create inline data URI
      src = `data:image/svg+xml;utf8,${encodeURIComponent(currentAsset.svgContent)}`;
    }

    onAddToGallery({
      id: currentAsset.id,
      title: currentAsset.title,
      category: 'ARCHITECTURE',
      aspectRatio: currentAsset.aspectRatio,
      resolution: 'Vector Scalable (SVG / Hi-Res)',
      src,
      description: currentAsset.prompt,
      tags: ['Pitch Deck', 'Vector Asset', 'Cyber-Sovereign', 'AETHER Generated']
    });

    setPinnedToGallery(true);
    setTimeout(() => setPinnedToGallery(false), 3000);
  };

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-950 p-6 sm:p-8 space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <Sparkles className="h-4 w-4" />
            <span>EXECUTIVE PITCH DECK & DOCUMENTATION ASSET FORGE</span>
            <span className="text-slate-600">•</span>
            <span className="text-emerald-400">VECTOR & SCHEMATIC SYNTHESIZER</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">
            Cyber-Sovereign Vector & Schematic Generator
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
            Synthesize high-precision, infinitely scalable vector SVG diagrams, flowcharts, and cyber-sovereign badges engineered for investor slide decks, technical dossiers, and internal RFC documentation.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center rounded-xl border border-slate-800 bg-slate-900/80 p-1 font-mono text-xs self-start lg:self-center">
          <button
            onClick={() => setActiveTab('vector-svg')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-bold transition-all ${
              activeTab === 'vector-svg'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>Vector SVG Schematics</span>
          </button>
          <button
            onClick={() => setActiveTab('raster-ai')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-bold transition-all ${
              activeTab === 'raster-ai'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>High-Res AI Visuals</span>
          </button>
        </div>
      </div>

      {/* Preset Quick-Buttons */}
      <div className="space-y-2">
        <span className="font-mono text-[11px] text-slate-400 block font-semibold">
          Select Pitch Deck & Architectural Presets:
        </span>
        <div className="flex flex-wrap gap-2">
          {PRESET_TEMPLATES.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectPreset(preset)}
              className="rounded-lg border border-slate-800 bg-slate-900/60 hover:border-cyan-500/40 hover:bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition-colors flex items-center gap-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>{preset.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Prompt Form & Controls */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div>
              <label className="font-mono text-xs text-slate-300 font-semibold block mb-1">
                Asset Title (Pitch Deck / Document Figure):
              </label>
              <input
                type="text"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder="e.g., AETHER 140 kW Dielectric Immersion Loop Flowchart"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white placeholder-slate-600 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="font-mono text-xs text-slate-300 font-semibold block mb-1">
                Technical Specification & Visual Prompt:
              </label>
              <textarea
                rows={3}
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Describe the technical diagram, flow connections, labels, or cyber-sovereign badge..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950 p-3 font-mono text-xs text-slate-200 placeholder-slate-600 focus:border-cyan-400 focus:outline-none leading-relaxed"
              />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800 pt-3 lg:pt-0 lg:pl-4">
            <div className="space-y-3">
              <div>
                <label className="font-mono text-[11px] text-slate-400 block mb-1">
                  Styling Theme & Accents:
                </label>
                <select
                  value={styleMode}
                  onChange={(e) => setStyleMode(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-slate-200"
                >
                  <option value="cyber-cyan">Cyber Cyan & Obsidian (Default)</option>
                  <option value="sovereign-emerald">Sovereign Emerald (Hydro Clean Focus)</option>
                  <option value="amber-thermal">High-Voltage & Thermal Amber</option>
                  <option value="monochrome-cad">Titanium Monochrome CAD</option>
                </select>
              </div>

              {activeTab === 'raster-ai' && (
                <div>
                  <label className="font-mono text-[11px] text-slate-400 block mb-1">
                    Slide Aspect Ratio:
                  </label>
                  <select
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value as any)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-slate-200"
                  >
                    <option value="16:9">16:9 Widescreen (Pitch Slide)</option>
                    <option value="1:1">1:1 Square (Emblem / Badge)</option>
                    <option value="4:3">4:3 Standard (Documentation)</option>
                  </select>
                </div>
              )}

              <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[10px] text-slate-400 space-y-1">
                <div className="flex justify-between">
                  <span>Engine:</span>
                  <span className="text-cyan-300 font-bold">
                    {activeTab === 'vector-svg' ? 'Gemini 3.8 Flash (Vector)' : 'Gemini 3.1 Flash Image'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Output:</span>
                  <span className="text-emerald-400 font-bold">
                    {activeTab === 'vector-svg' ? 'Pure Scalable SVG (.svg)' : 'Vector-Art PNG (.png)'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Color Mode:</span>
                  <span className="text-slate-300">Obsidian #020617</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !promptInput.trim()}
              className="w-full rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-mono text-xs font-bold py-2.5 px-4 flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Synthesizing Vector Spec...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Generate Pitch Deck Asset</span>
                </>
              )}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-amber-500/30 bg-amber-950/40 p-3 font-mono text-xs text-amber-300">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{errorMsg} (A resilient schematic layout has been preserved below).</span>
            </div>
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="self-start sm:self-auto px-3 py-1 rounded-md bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[11px] font-bold shrink-0 transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Retry Generation</span>
            </button>
          </div>
        )}
      </div>

      {/* Primary Asset Workbench & Inspector */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 overflow-hidden space-y-0">
        {/* Workbench Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/80 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-slate-400">ACTIVE ASSET:</span>
              <span className="text-white font-bold">{currentAsset.title}</span>
            </div>
            <span className="rounded bg-cyan-950 border border-cyan-500/40 px-2 py-0.5 font-mono text-[10px] text-cyan-300 font-semibold">
              {currentAsset.type === 'vector-svg' ? 'VECTOR SVG' : 'RASTER IMAGE'}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            {currentAsset.svgContent && (
              <div className="flex rounded-lg border border-slate-800 bg-slate-900 p-0.5">
                <button
                  onClick={() => setViewMode('preview')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                    viewMode === 'preview' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Visual Preview
                </button>
                <button
                  onClick={() => setViewMode('code')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                    viewMode === 'code' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Raw SVG Code
                </button>
              </div>
            )}

            {/* Export Actions */}
            {currentAsset.svgContent && (
              <button
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-950/50 hover:bg-cyan-900/60 px-3 py-1.5 text-cyan-300 font-semibold transition-colors"
                title="Download Scalable Vector Graphic for Illustrator/Figma/Keynote"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download .SVG</span>
              </button>
            )}

            <button
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 px-3 py-1.5 text-slate-200 transition-colors"
              title="Download PNG for Pitch Decks and Google Slides"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download .PNG</span>
            </button>

            {currentAsset.svgContent && (
              <button
                onClick={handleCopySvgCode}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 px-3 py-1.5 text-slate-200 transition-colors"
              >
                {copiedCode ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy SVG</span>
                  </>
                )}
              </button>
            )}

            {onAddToGallery && (
              <button
                onClick={handlePinToGallery}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-950/40 hover:bg-emerald-900/60 px-3 py-1.5 text-emerald-300 font-semibold transition-colors"
                title="Pin this asset into the main Brand Assets Gallery above"
              >
                {pinnedToGallery ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Added to Gallery!</span>
                  </>
                ) : (
                  <>
                    <FolderPlus className="h-3.5 w-3.5" />
                    <span>Pin to Brand Gallery</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Viewport Area */}
        <div className="p-4 sm:p-6 bg-slate-950/90 flex flex-col items-center justify-center min-h-[380px] overflow-hidden">
          {viewMode === 'preview' ? (
            <div className="w-full max-w-4xl rounded-xl border border-slate-800 bg-[#020617] p-2 sm:p-4 shadow-2xl overflow-hidden flex items-center justify-center">
              {currentAsset.type === 'raster-image' && currentAsset.imageUrl ? (
                <div className="relative w-full aspect-video rounded-lg overflow-hidden">
                  <img
                    src={currentAsset.imageUrl}
                    alt={currentAsset.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : currentAsset.svgContent ? (
                <div
                  className="w-full h-auto flex items-center justify-center [&>svg]:w-full [&>svg]:h-auto [&>svg]:max-h-[520px] [&>svg]:rounded-lg"
                  dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(currentAsset.svgContent) }}
                />
              ) : (
                <div className="text-slate-500 font-mono text-xs">No preview available</div>
              )}
            </div>
          ) : (
            <div className="w-full max-w-4xl rounded-xl border border-slate-800 bg-slate-950 p-4 max-h-[480px] overflow-auto font-mono text-[11px] text-cyan-300">
              <pre className="whitespace-pre-wrap break-all leading-relaxed">
                {currentAsset.svgContent}
              </pre>
            </div>
          )}

          {/* Technical Caption */}
          <div className="w-full max-w-4xl mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-slate-400 font-mono text-[10px] px-1">
            <span>
              SPEC: <strong className="text-slate-200">{currentAsset.prompt}</strong>
            </span>
            <span className="shrink-0 text-cyan-400">
              {currentAsset.aspectRatio} • {new Date(currentAsset.timestamp).toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>

      {/* Generated Assets Tray / History Carousel */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs font-bold text-slate-300 flex items-center gap-2">
            <Layers className="h-3.5 w-3.5 text-cyan-400" />
            <span>Generated Pitch & Documentation Assets ({generatedHistory.length})</span>
          </span>
          <span className="font-mono text-[10px] text-slate-500">
            Click any item to inspect, copy, or export
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {generatedHistory.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setCurrentAsset(item);
                setViewMode('preview');
              }}
              className={`cursor-pointer rounded-xl border p-3 bg-slate-900/60 space-y-2 transition-all ${
                currentAsset.id === item.id
                  ? 'border-cyan-400 bg-slate-900 shadow-md shadow-cyan-500/10'
                  : 'border-slate-800 hover:border-slate-700 hover:bg-slate-900/80'
              }`}
            >
              <div className="h-28 w-full rounded-lg overflow-hidden bg-black/90 relative flex items-center justify-center p-1 border border-slate-800">
                {item.type === 'raster-image' && item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : item.svgContent ? (
                  <div
                    className="w-full h-full scale-90 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full pointer-events-none"
                    dangerouslySetInnerHTML={{ __html: sanitizeSvgMarkup(item.svgContent) }}
                  />
                ) : null}
                <span className="absolute bottom-1 right-1 bg-slate-950/90 text-cyan-300 font-mono text-[8px] px-1 py-0.5 rounded">
                  {item.type === 'vector-svg' ? 'SVG' : 'RASTER'}
                </span>
              </div>

              <div>
                <h5 className="text-xs font-bold text-white truncate">{item.title}</h5>
                <p className="text-[10px] text-slate-400 font-mono truncate">{item.prompt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
