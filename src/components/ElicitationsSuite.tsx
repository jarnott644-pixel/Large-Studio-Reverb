import React, { useState } from 'react';
import { ELICITATION_DOCS } from '../data/blueprintData';
import { ElicitationKey, TabType } from '../types';
import { 
  FileText, 
  Download, 
  Copy, 
  Check, 
  Sparkles, 
  Loader2, 
  ChevronRight, 
  Layers, 
  Zap, 
  Compass, 
  Table, 
  ExternalLink,
  MessageSquare
} from 'lucide-react';

interface ElicitationsSuiteProps {
  onNavigateTab: (tab: TabType) => void;
  onSelectAiPrompt?: (promptText: string) => void;
}

export const ElicitationsSuite: React.FC<ElicitationsSuiteProps> = ({ onNavigateTab, onSelectAiPrompt }) => {
  const [selectedKey, setSelectedKey] = useState<ElicitationKey>('pitch-deck');
  const [copied, setCopied] = useState(false);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiCustomOutput, setAiCustomOutput] = useState<string | null>(null);

  const doc = ELICITATION_DOCS[selectedKey];

  const handleCopy = () => {
    let fullText = `# ${doc.label}\n\n${doc.executiveAbstract}\n\n`;
    doc.sections.forEach((sec) => {
      fullText += `## ${sec.title}\n\n${sec.content}\n\n`;
      if (sec.callout) {
        fullText += `> ${sec.callout.title}: ${sec.callout.value} (${sec.callout.detail})\n\n`;
      }
      if (sec.tables) {
        fullText += `| ${sec.tables.headers.join(' | ')} |\n`;
        fullText += `| ${sec.tables.headers.map(() => '---').join(' | ')} |\n`;
        sec.tables.rows.forEach((row) => {
          fullText += `| ${row.join(' | ')} |\n`;
        });
        fullText += '\n';
      }
    });

    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunAiExpansion = async () => {
    setIsGeneratingAi(true);
    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `User Elicitation Query: "${doc.query}"

Provide an advanced, high-impact executive expansion for AETHER Sovereign Compute Systems based on the latest 2026 AI infrastructure landscape. Focus on:
1. Exact financial covenants, infrastructure debt vs equity structuring.
2. Direct comparison against US hyperscaler power constraints (PJM/ERCOT interconnect delays).
3. Thermodynamic liquid immersion cooling metrics (<1.05 PUE, 140 kW/rack).
4. Canadian sovereign legal framework (AIDA, PIPEDA, Protected B certification).
Include markdown tables and concrete numeric benchmarks.`,
        }),
      });

      const data = await response.json();
      if (data.success && data.text) {
        setAiCustomOutput(data.text);
      } else {
        setAiCustomOutput(
          `Error: ${data.error || 'Failed to generate content'}. Please check that GEMINI_API_KEY is configured in AI Studio Settings > Secrets.`
        );
      }
    } catch (err: any) {
      setAiCustomOutput(`Request failed: ${err.message}`);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <div className="space-y-8 py-4">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <span>STRATEGIC ARTIFACTS & ELICITATIONS</span>
            <span className="text-slate-600">•</span>
            <span>EXECUTIVE DOSSIERS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Institutional Blueprint & Playbook Suite
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl">
            Publication-grade executive pitch decks, engineering specifications, and 90-day operational playbooks. Seamlessly expandable through the Gemini 3.8 Flash AI reasoning engine.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-mono font-semibold text-slate-200 transition-colors hover:bg-slate-800"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied Dossier' : 'Copy Full Markdown'}
          </button>
        </div>
      </div>

      {/* 3 Elicitation Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.keys(ELICITATION_DOCS).map((key) => {
          const item = ELICITATION_DOCS[key];
          const isSelected = selectedKey === key;
          const Icon = key === 'pitch-deck' ? FileText : key === 'cooling-blueprint' ? Zap : Compass;
          return (
            <button
              key={key}
              onClick={() => {
                setSelectedKey(key as ElicitationKey);
                setAiCustomOutput(null);
              }}
              className={`p-5 rounded-2xl text-left border transition-all duration-200 relative ${
                isSelected
                  ? 'border-cyan-500 bg-cyan-950/40 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/30'
                  : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] font-bold text-cyan-400">
                  ELICITATION ARTIFACT
                </span>
                <Icon className="h-4 w-4 text-cyan-400" />
              </div>
              <h3 className="text-sm font-bold text-white mb-1.5 line-clamp-2">
                {item.label}
              </h3>
              <p className="text-[11px] text-slate-400 line-clamp-2">
                {item.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Document Viewer */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 space-y-8">
        {/* Document Header & AI Action Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-1 max-w-3xl">
            <span className="font-mono text-xs font-bold text-cyan-400">
              QUERY: &ldquo;{doc.query}&rdquo;
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              {doc.label}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 pt-1 leading-relaxed">
              {doc.executiveAbstract}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
            <button
              onClick={handleRunAiExpansion}
              disabled={isGeneratingAi}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-400 px-4 py-2 text-xs font-mono font-bold text-slate-950 hover:brightness-110 transition-all shadow-md shadow-cyan-500/20 disabled:opacity-50"
            >
              {isGeneratingAi ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Synthesizing AI Addendum...
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  Live AI Custom Expansion
                </>
              )}
            </button>

            <button
              onClick={() => {
                if (onSelectAiPrompt) {
                  onSelectAiPrompt(doc.query);
                }
                onNavigateTab('advisor');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs font-mono text-slate-300 hover:bg-slate-800 transition-colors"
            >
              <MessageSquare className="h-3.5 w-3.5 text-cyan-400" />
              Open in Strategic Advisor
            </button>
          </div>
        </div>

        {/* Live AI Generated Output (if requested) */}
        {aiCustomOutput && (
          <div className="rounded-xl border border-cyan-500/40 bg-gradient-to-br from-cyan-950/40 via-slate-950 to-slate-950 p-6 space-y-3">
            <div className="flex items-center justify-between border-b border-cyan-900/50 pb-2">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-300">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                GEMINI 3.8 FLASH REAL-TIME EXECUTIVE ADDENDUM
              </div>
              <span className="font-mono text-[10px] text-slate-400">Live Synthesis</span>
            </div>
            <div className="prose prose-invert prose-xs sm:prose-sm max-w-none text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
              {aiCustomOutput}
            </div>
          </div>
        )}

        {/* Core Document Sections */}
        <div className="space-y-8 divide-y divide-slate-800/80">
          {doc.sections.map((section, idx) => (
            <div key={idx} className={idx > 0 ? 'pt-6 space-y-4' : 'space-y-4'}>
              <h4 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
                {section.title}
              </h4>

              <div className="text-xs sm:text-sm text-slate-300 whitespace-pre-line leading-relaxed">
                {section.content}
              </div>

              {section.callout && (
                <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] font-bold text-cyan-400 uppercase">
                      {section.callout.title}
                    </div>
                    <div className="text-xs text-slate-300">
                      {section.callout.detail}
                    </div>
                  </div>
                  <div className="font-mono text-lg font-extrabold text-white text-right">
                    {section.callout.value}
                  </div>
                </div>
              )}

              {section.tables && (
                <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-1">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-mono bg-slate-900/80">
                        {section.tables.headers.map((h, hIdx) => (
                          <th key={hIdx} className="py-2.5 px-3.5">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300 font-mono">
                      {section.tables.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-900/40 transition-colors">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={`py-2 px-3.5 ${cIdx === 0 ? 'font-semibold text-white' : ''}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
