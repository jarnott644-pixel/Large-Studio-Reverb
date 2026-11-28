import React, { useState, useEffect } from 'react';
import {
  Dna,
  Atom,
  FlaskConical,
  BookOpen,
  Cpu,
  Layers,
  Search,
  ExternalLink,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Database,
  Play,
  Save,
  LogIn,
  LogOut,
  User,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { TabType } from '../types';
import { auth, db, loginWithGoogle, logoutUser, handleFirestoreError, OperationType } from '../firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { collection, doc, getDoc, setDoc, onSnapshot, query, where } from 'firebase/firestore';
import { toSafeHttpUrl } from '../utils/sanitize';

interface ScienceBioComputeAgentProps {
  onNavigateTab: (tab: TabType) => void;
  onSelectAiPrompt?: (prompt: string) => void;
}

interface AlphaFoldData {
  entryId: string;
  gene: string;
  uniprotAccession: string;
  uniprotId: string;
  organismScientificName: string;
  meanPlddt: number;
  cifUrl: string;
  bcifUrl?: string;
  pdbUrl: string;
  paeDocUrl?: string;
  paeImageUrl?: string;
  fractionPlddtVeryHigh?: number;
  fractionPlddtConfident?: number;
  fractionPlddtLow?: number;
  fractionPlddtVeryLow?: number;
  sequenceLength: number;
}

interface PdbData {
  pdbId: string;
  title: string;
  experimentalMethod: string;
  resolutionAngstrom: string | number;
  depositDate: string;
  polymerCount: number;
  molecularWeightKDa: number;
  cifDownloadUrl: string;
  pdbDownloadUrl: string;
}

interface PubChemData {
  cid: number;
  name: string;
  iupacName: string;
  formula: string;
  molecularWeight: string;
  canonicalSmiles: string;
  structure2dUrl: string;
  pubchemWebUrl: string;
}

interface PubMedArticle {
  pmid: string;
  title: string;
  source: string;
  pubdate: string;
  authors: string;
  url: string;
}

interface SavedBioJob {
  jobId: string;
  userId: string;
  jobType: string;
  targetIdentifier: string;
  parameters: string;
  status: string;
  estimatedCostCad: number;
  createdAt: string;
}

export const ScienceBioComputeAgent: React.FC<ScienceBioComputeAgentProps> = ({
  onNavigateTab,
  onSelectAiPrompt,
}) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState<'alphafold' | 'pdb' | 'pubchem' | 'pubmed' | 'queue'>('alphafold');

  // AlphaFold State
  const [uniprotQuery, setUniprotQuery] = useState('P04637'); // p53
  const [alphaFoldLoading, setAlphaFoldLoading] = useState(false);
  const [alphaFoldData, setAlphaFoldData] = useState<AlphaFoldData | null>(null);
  const [alphaFoldError, setAlphaFoldError] = useState<string | null>(null);

  // PDB State
  const [pdbQuery, setPdbQuery] = useState('1TUP');
  const [pdbLoading, setPdbLoading] = useState(false);
  const [pdbData, setPdbData] = useState<PdbData | null>(null);
  const [pdbError, setPdbError] = useState<string | null>(null);

  // PubChem State
  const [pubchemQuery, setPubchemQuery] = useState('Paclitaxel');
  const [pubchemLoading, setPubchemLoading] = useState(false);
  const [pubchemData, setPubchemData] = useState<PubChemData | null>(null);
  const [pubchemError, setPubchemError] = useState<string | null>(null);

  // PubMed State
  const [pubmedQuery, setPubmedQuery] = useState('AlphaFold protein structure sovereign AI');
  const [pubmedLoading, setPubmedLoading] = useState(false);
  const [pubmedArticles, setPubmedArticles] = useState<PubMedArticle[]>([]);
  const [pubmedError, setPubmedError] = useState<string | null>(null);

  // Firestore Saved Jobs State
  const [savedJobs, setSavedJobs] = useState<SavedBioJob[]>([]);
  const [isSavingJob, setIsSavingJob] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // Listen to Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Listen to User's Firestore Bio Jobs when authenticated
  useEffect(() => {
    if (!currentUser) {
      setSavedJobs([]);
      return;
    }

    const colPath = 'bio_jobs';
    const q = query(
      collection(db, colPath),
      where('userId', '==', currentUser.uid)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const jobs: SavedBioJob[] = [];
        snapshot.forEach((doc) => {
          jobs.push(doc.data() as SavedBioJob);
        });
        jobs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setSavedJobs(jobs);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, colPath);
      }
    );

    return () => unsubscribe();
  }, [currentUser]);

  // Initial fetch for AlphaFold
  useEffect(() => {
    fetchAlphaFold('P04637');
  }, []);

  const handleLogin = async () => {
    try {
      const user = await loginWithGoogle();
      // Persist user profile to /users/{userId}, preserving existing createdAt
      const userDocRef = doc(db, 'users', user.uid);
      const nowIso = new Date().toISOString();
      try {
        const existingSnap = await getDoc(userDocRef);
        const existingData = existingSnap.exists() ? existingSnap.data() : null;
        await setDoc(
          userDocRef,
          {
            userId: user.uid,
            email: (user.email || 'researcher@aether-compute.ca').slice(0, 256),
            displayName: (user.displayName || 'Sovereign Bio-Compute Operator').slice(0, 128),
            photoURL: (user.photoURL || '').slice(0, 1024),
            role: existingData?.role || 'researcher',
            createdAt: existingData?.createdAt || nowIso,
            updatedAt: nowIso,
          },
          { merge: true }
        );
      } catch (fsErr) {
        handleFirestoreError(fsErr, OperationType.WRITE, `users/${user.uid}`);
      }
    } catch (err: any) {
      console.error('Google Sign-In Error:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (err) {
      console.error('Logout Error:', err);
    }
  };

  const fetchAlphaFold = async (id: string) => {
    setAlphaFoldLoading(true);
    setAlphaFoldError(null);
    try {
      const res = await fetch(`/api/science/alphafold/${id.trim()}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch AlphaFold structure');
      }
      setAlphaFoldData(data);
    } catch (err: any) {
      setAlphaFoldError(err.message);
      setAlphaFoldData(null);
    } finally {
      setAlphaFoldLoading(false);
    }
  };

  const fetchPdb = async (id: string) => {
    setPdbLoading(true);
    setPdbError(null);
    try {
      const res = await fetch(`/api/science/pdb/${id.trim()}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch PDB entry');
      }
      setPdbData(data);
    } catch (err: any) {
      setPdbError(err.message);
      setPdbData(null);
    } finally {
      setPdbLoading(false);
    }
  };

  const fetchPubChem = async (name: string) => {
    setPubchemLoading(true);
    setPubchemError(null);
    try {
      const res = await fetch(`/api/science/pubchem/${encodeURIComponent(name.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch PubChem compound');
      }
      setPubchemData(data);
    } catch (err: any) {
      setPubchemError(err.message);
      setPubchemData(null);
    } finally {
      setPubchemLoading(false);
    }
  };

  const fetchPubMed = async (queryTerm: string) => {
    setPubmedLoading(true);
    setPubmedError(null);
    try {
      const res = await fetch(`/api/science/pubmed?term=${encodeURIComponent(queryTerm.trim())}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to search PubMed');
      }
      setPubmedArticles(data.articles || []);
    } catch (err: any) {
      setPubmedError(err.message);
      setPubmedArticles([]);
    } finally {
      setPubmedLoading(false);
    }
  };

  const handleDispatchJobToSovereignCluster = async (
    jobType: 'alphafold_prediction' | 'pdb_structure' | 'pubchem_compound' | 'pubmed_literature',
    targetId: string,
    paramsText: string,
    costCad: number
  ) => {
    if (!currentUser) {
      setSaveSuccessMsg('Authentication required: Sign in with Google with Firebase to dispatch compute jobs.');
      setTimeout(() => setSaveSuccessMsg(null), 4500);
      return;
    }

    setIsSavingJob(true);
    setSaveSuccessMsg(null);
    const jobId = `BIO-JOB-${Date.now().toString(36).toUpperCase()}`;

    const safeTargetId = (targetId || 'UNKNOWN').trim().slice(0, 128) || 'UNKNOWN';
    const safeParams = (paramsText || '').trim().slice(0, 2048);
    const safeCost = Number.isFinite(costCad) && costCad >= 0 ? costCad : 0;

    const newJob: SavedBioJob = {
      jobId,
      userId: currentUser.uid,
      jobType,
      targetIdentifier: safeTargetId,
      parameters: safeParams,
      status: 'QUEUED',
      estimatedCostCad: safeCost,
      createdAt: new Date().toISOString(),
    };

    try {
      const jobDocRef = doc(db, 'bio_jobs', jobId);
      await setDoc(jobDocRef, newJob);
      setSaveSuccessMsg(`Job ${jobId} successfully dispatched and persisted to Firestore!`);
      setTimeout(() => setSaveSuccessMsg(null), 4000);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'bio_jobs');
    } finally {
      setIsSavingJob(false);
    }
  };

  return (
    <div className="space-y-6 py-4">
      {/* Top Header & Auth Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-400">
            <Dna className="h-4 w-4" />
            <span>AETHER SOVEREIGN LIFE SCIENCES // DEEPMIND SCIENCE SUITE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Molecular AI & Bio-Compute Workbench
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl">
            High-performance structural bioinformatics, AlphaFold DB 3D predictions, RCSB PDB validation, PubChem chemistry, and PubMed evidence grounded on AETHER's 100% domestic liquid-immersion cluster.
          </p>
        </div>

        {/* Firebase Authentication Status Bar */}
        <div className="flex items-center gap-3 bg-slate-900/90 border border-slate-800 p-2.5 rounded-xl">
          {currentUser ? (
            <div className="flex items-center gap-3">
              {currentUser.photoURL ? (
                <img
                  src={currentUser.photoURL}
                  alt={currentUser.displayName || 'User'}
                  className="w-8 h-8 rounded-full border border-cyan-500/40"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-cyan-950 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-bold text-xs">
                  {currentUser.email?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}
              <div className="text-left">
                <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  <span>{currentUser.displayName || currentUser.email?.split('@')[0]}</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-500/30">
                    Verified
                  </span>
                </div>
                <div className="text-[10px] font-mono text-slate-500 truncate max-w-[150px]">
                  {currentUser.email}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-red-400 rounded-lg transition-colors"
                title="Sign Out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="flex items-center gap-2 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold transition-colors shadow-lg shadow-cyan-950/50"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Google Sign-In (Firebase)</span>
            </button>
          )}
        </div>
      </div>

      {saveSuccessMsg && (
        <div className="p-3 bg-emerald-950/70 border border-emerald-500/50 text-emerald-300 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{saveSuccessMsg}</span>
        </div>
      )}

      {/* Sub-Tabs Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800/80 pb-3">
        <button
          onClick={() => setActiveSubTab('alphafold')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
            activeSubTab === 'alphafold'
              ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
          }`}
        >
          <Dna className="h-3.5 w-3.5 text-cyan-400" />
          <span>AlphaFold DB Structures</span>
        </button>

        <button
          onClick={() => {
            setActiveSubTab('pdb');
            if (!pdbData && !pdbLoading) fetchPdb('1TUP');
          }}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
            activeSubTab === 'pdb'
              ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
          }`}
        >
          <Atom className="h-3.5 w-3.5 text-emerald-400" />
          <span>RCSB PDB Experimental</span>
        </button>

        <button
          onClick={() => {
            setActiveSubTab('pubchem');
            if (!pubchemData && !pubchemLoading) fetchPubChem('Paclitaxel');
          }}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
            activeSubTab === 'pubchem'
              ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
          }`}
        >
          <FlaskConical className="h-3.5 w-3.5 text-amber-400" />
          <span>PubChem Compounds</span>
        </button>

        <button
          onClick={() => {
            setActiveSubTab('pubmed');
            if (pubmedArticles.length === 0 && !pubmedLoading) fetchPubMed(pubmedQuery);
          }}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
            activeSubTab === 'pubmed'
              ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
          <span>PubMed Literature</span>
        </button>

        <button
          onClick={() => setActiveSubTab('queue')}
          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ml-auto ${
            activeSubTab === 'queue'
              ? 'bg-purple-950/80 text-purple-300 border border-purple-500/40 shadow-sm shadow-purple-500/20'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
          }`}
        >
          <Database className="h-3.5 w-3.5 text-purple-400" />
          <span>Firestore Job Ledger ({savedJobs.length})</span>
        </button>
      </div>

      {/* 1. AlphaFold DB Structure Panel */}
      {activeSubTab === 'alphafold' && (
        <div className="space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1 w-full flex items-center gap-2">
              <input
                type="text"
                value={uniprotQuery}
                onChange={(e) => setUniprotQuery(e.target.value)}
                placeholder="Enter UniProt ID (e.g. P04637, P00533, P0DTC2)"
                className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono uppercase"
              />
              <button
                onClick={() => fetchAlphaFold(uniprotQuery)}
                disabled={alphaFoldLoading}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                {alphaFoldLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
                <span>Fetch Prediction</span>
              </button>
            </div>

            {/* Quick Benchmark Targets */}
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-500 text-[11px] font-mono">Presets:</span>
              {[
                { label: 'p53 (Tumor Suppressor)', id: 'P04637' },
                { label: 'EGFR (Oncology)', id: 'P00533' },
                { label: 'Spike Glycoprotein', id: 'P0DTC2' },
                { label: 'Insulin', id: 'P01308' },
              ].map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => {
                    setUniprotQuery(preset.id);
                    fetchAlphaFold(preset.id);
                  }}
                  className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[11px] font-mono"
                >
                  {preset.id}
                </button>
              ))}
            </div>
          </div>

          {alphaFoldLoading && (
            <div className="p-8 text-center bg-slate-900/50 border border-slate-800 rounded-xl">
              <Loader2 className="h-6 w-6 animate-spin mx-auto text-cyan-400 mb-2" />
              <p className="text-xs text-slate-400 font-mono">Querying EMBL-EBI AlphaFold Database v6 API...</p>
            </div>
          )}

          {alphaFoldError && (
            <div className="p-4 bg-red-950/60 border border-red-500/40 rounded-xl text-xs text-red-300 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{alphaFoldError}</span>
            </div>
          )}

          {alphaFoldData && !alphaFoldLoading && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 p-5 rounded-xl space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                      ALPHAFOLD PREDICTION // {alphaFoldData.entryId}
                    </div>
                    <h3 className="text-xl font-bold text-white mt-1">
                      Gene: {alphaFoldData.gene} <span className="text-sm font-normal text-slate-400">({alphaFoldData.organismScientificName})</span>
                    </h3>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      UniProt Accession: {alphaFoldData.uniprotAccession} • Sequence Length: {alphaFoldData.sequenceLength} aa
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-slate-400 font-mono">Mean pLDDT Score</div>
                    <div className={`text-2xl font-black font-mono ${alphaFoldData.meanPlddt >= 90 ? 'text-emerald-400' : alphaFoldData.meanPlddt >= 70 ? 'text-cyan-400' : 'text-amber-400'}`}>
                      {alphaFoldData.meanPlddt.toFixed(1)} / 100
                    </div>
                  </div>
                </div>

                {/* Confidence Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>Structural Confidence Metric</span>
                    <span>{alphaFoldData.meanPlddt >= 90 ? 'Very High Confidence' : alphaFoldData.meanPlddt >= 70 ? 'Confident' : 'Low / Flexible'}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden flex">
                    <div
                      style={{ width: `${(alphaFoldData.fractionPlddtVeryHigh || 0.6) * 100}%` }}
                      className="bg-blue-600 h-full"
                      title="Very High (pLDDT > 90)"
                    />
                    <div
                      style={{ width: `${(alphaFoldData.fractionPlddtConfident || 0.25) * 100}%` }}
                      className="bg-cyan-500 h-full"
                      title="Confident (90 > pLDDT > 70)"
                    />
                    <div
                      style={{ width: `${(alphaFoldData.fractionPlddtLow || 0.1) * 100}%` }}
                      className="bg-amber-500 h-full"
                      title="Low (70 > pLDDT > 50)"
                    />
                    <div
                      style={{ width: `${(alphaFoldData.fractionPlddtVeryLow || 0.05) * 100}%` }}
                      className="bg-orange-600 h-full"
                      title="Very Low (pLDDT < 50)"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pt-1">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-600 inline-block"></span> &gt;90 Very High</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-500 inline-block"></span> 70-90 Confident</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span> 50-70 Low</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-600 inline-block"></span> &lt;50 Very Low</span>
                  </div>
                </div>

                {/* PAE or Structure Downloads */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
                  <a
                    href={toSafeHttpUrl(alphaFoldData.pdbUrl, 'https://alphafold.ebi.ac.uk')}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors"
                  >
                    <span>Download PDB Model</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={toSafeHttpUrl(alphaFoldData.cifUrl, 'https://alphafold.ebi.ac.uk')}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors"
                  >
                    <span>Download mmCIF</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  {alphaFoldData.paeDocUrl && (
                    <a
                      href={toSafeHttpUrl(alphaFoldData.paeDocUrl, 'https://alphafold.ebi.ac.uk')}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors"
                    >
                      <span>PAE Matrix Doc</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* Action & Sovereign Cluster Dispatch Card */}
              <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-xl flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                    SOVEREIGN COMPUTE DISPATCH
                  </div>
                  <h4 className="text-base font-bold text-white mt-1">High-Throughput Bio-Simulation</h4>
                  <p className="text-xs text-slate-400 mt-2">
                    Submit structure {alphaFoldData.entryId} to AETHER's liquid-immersion GPU cluster for molecular dynamics (GROMACS / OpenMM) or ligand docking.
                  </p>
                  <div className="mt-4 p-3 bg-slate-950 rounded-lg border border-slate-800 space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Compute Swarm:</span>
                      <span className="text-cyan-400">Swarm_A_Sovereign_Infra</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Immersion Pod:</span>
                      <span className="text-emerald-400">POD-01 (140kW / 1.038 PUE)</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Est. Quota Cost:</span>
                      <span className="text-white">$320.00 CAD</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() =>
                    handleDispatchJobToSovereignCluster(
                      'alphafold_prediction',
                      alphaFoldData.uniprotAccession,
                      `AlphaFold pLDDT ${alphaFoldData.meanPlddt.toFixed(1)} structure analysis for ${alphaFoldData.gene}`,
                      320.0
                    )
                  }
                  disabled={isSavingJob}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-950/50"
                >
                  {isSavingJob ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                  <span>Save & Dispatch to Cluster</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. RCSB PDB Experimental Panel */}
      {activeSubTab === 'pdb' && (
        <div className="space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1 w-full flex items-center gap-2">
              <input
                type="text"
                value={pdbQuery}
                onChange={(e) => setPdbQuery(e.target.value)}
                placeholder="Enter 4-letter PDB code (e.g. 1TUP, 4HHB, 6VXX)"
                className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono uppercase"
              />
              <button
                onClick={() => fetchPdb(pdbQuery)}
                disabled={pdbLoading}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                {pdbLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
                <span>Fetch PDB Record</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-500 text-[11px] font-mono">Benchmarks:</span>
              {['1TUP', '4HHB', '6VXX', '1BNA'].map((code) => (
                <button
                  key={code}
                  onClick={() => {
                    setPdbQuery(code);
                    fetchPdb(code);
                  }}
                  className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[11px] font-mono"
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          {pdbLoading && (
            <div className="p-8 text-center bg-slate-900/50 border border-slate-800 rounded-xl">
              <Loader2 className="h-6 w-6 animate-spin mx-auto text-emerald-400 mb-2" />
              <p className="text-xs text-slate-400 font-mono">Querying RCSB Protein Data Bank API...</p>
            </div>
          )}

          {pdbError && (
            <div className="p-4 bg-red-950/60 border border-red-500/40 rounded-xl text-xs text-red-300 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{pdbError}</span>
            </div>
          )}

          {pdbData && !pdbLoading && (
            <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-xl space-y-4">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
                    RCSB PROTEIN DATA BANK // {pdbData.pdbId}
                  </div>
                  <h3 className="text-lg font-bold text-white mt-1 max-w-2xl">{pdbData.title}</h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    Method: {pdbData.experimentalMethod} • Resolution: {pdbData.resolutionAngstrom} Å • Deposited: {pdbData.depositDate}
                  </p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={toSafeHttpUrl(pdbData.pdbDownloadUrl, 'https://www.rcsb.org')}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors"
                  >
                    <span>Download .PDB</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <button
                    onClick={() =>
                      handleDispatchJobToSovereignCluster(
                        'pdb_structure',
                        pdbData.pdbId,
                        `PDB Structure ${pdbData.pdbId} experimental validation`,
                        240.0
                      )
                    }
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save Job</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Polymers</span>
                  <span className="text-white text-sm font-bold">{pdbData.polymerCount} chain(s)</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Molecular Weight</span>
                  <span className="text-cyan-400 text-sm font-bold">{pdbData.molecularWeightKDa} kDa</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Resolution</span>
                  <span className="text-emerald-400 text-sm font-bold">{pdbData.resolutionAngstrom} Å</span>
                </div>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">Method</span>
                  <span className="text-amber-400 text-sm font-bold">{pdbData.experimentalMethod}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. PubChem Chemistry Panel */}
      {activeSubTab === 'pubchem' && (
        <div className="space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1 w-full flex items-center gap-2">
              <input
                type="text"
                value={pubchemQuery}
                onChange={(e) => setPubchemQuery(e.target.value)}
                placeholder="Enter compound name (e.g. Paclitaxel, Remdesivir, Metformin)"
                className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
              />
              <button
                onClick={() => fetchPubChem(pubchemQuery)}
                disabled={pubchemLoading}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                {pubchemLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
                <span>Fetch Compound</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-500 text-[11px] font-mono">Presets:</span>
              {['Paclitaxel', 'Remdesivir', 'Metformin', 'Aspirin'].map((name) => (
                <button
                  key={name}
                  onClick={() => {
                    setPubchemQuery(name);
                    fetchPubChem(name);
                  }}
                  className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[11px] font-mono"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {pubchemLoading && (
            <div className="p-8 text-center bg-slate-900/50 border border-slate-800 rounded-xl">
              <Loader2 className="h-6 w-6 animate-spin mx-auto text-amber-400 mb-2" />
              <p className="text-xs text-slate-400 font-mono">Querying PubChem PUG REST API...</p>
            </div>
          )}

          {pubchemError && (
            <div className="p-4 bg-red-950/60 border border-red-500/40 rounded-xl text-xs text-red-300 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{pubchemError}</span>
            </div>
          )}

          {pubchemData && !pubchemLoading && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-xl flex items-center justify-center">
                <img
                  src={pubchemData.structure2dUrl}
                  alt={pubchemData.name}
                  className="max-h-56 rounded-lg bg-white p-2 shadow-inner"
                />
              </div>

              <div className="md:col-span-2 bg-slate-900/90 border border-slate-800 p-5 rounded-xl space-y-3">
                <div className="text-[10px] font-mono text-amber-400 uppercase tracking-widest">
                  PUBCHEM COMPOUND // CID: {pubchemData.cid}
                </div>
                <h3 className="text-xl font-bold text-white">{pubchemData.name}</h3>
                <p className="text-xs text-slate-400 font-mono">{pubchemData.iupacName}</p>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono pt-2">
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">Molecular Formula</span>
                    <span className="text-cyan-400 font-bold text-sm">{pubchemData.formula}</span>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                    <span className="text-slate-500 text-[10px] block">Molecular Weight</span>
                    <span className="text-emerald-400 font-bold text-sm">{pubchemData.molecularWeight} g/mol</span>
                  </div>
                </div>

                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-xs font-mono">
                  <span className="text-slate-500 text-[10px] block">Canonical SMILES</span>
                  <span className="text-slate-300 break-all select-all">{pubchemData.canonicalSmiles}</span>
                </div>

                <div className="flex gap-2 pt-2">
                  <a
                    href={toSafeHttpUrl(pubchemData.pubchemWebUrl, 'https://pubchem.ncbi.nlm.nih.gov')}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-lg text-xs font-mono flex items-center gap-1.5"
                  >
                    <span>View on PubChem</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <button
                    onClick={() =>
                      handleDispatchJobToSovereignCluster(
                        'pubchem_compound',
                        `CID-${pubchemData.cid}`,
                        `PubChem compound docking for ${pubchemData.name}`,
                        180.0
                      )
                    }
                    className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>Save Job</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. PubMed Literature Panel */}
      {activeSubTab === 'pubmed' && (
        <div className="space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex-1 w-full flex items-center gap-2">
              <input
                type="text"
                value={pubmedQuery}
                onChange={(e) => setPubmedQuery(e.target.value)}
                placeholder="Search NCBI PubMed (e.g. AlphaFold, immersion cooling, drug discovery)"
                className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
              />
              <button
                onClick={() => fetchPubMed(pubmedQuery)}
                disabled={pubmedLoading}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                {pubmedLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
                <span>Search PubMed</span>
              </button>
            </div>
          </div>

          {pubmedLoading && (
            <div className="p-8 text-center bg-slate-900/50 border border-slate-800 rounded-xl">
              <Loader2 className="h-6 w-6 animate-spin mx-auto text-indigo-400 mb-2" />
              <p className="text-xs text-slate-400 font-mono">Querying NCBI PubMed E-utilities...</p>
            </div>
          )}

          {pubmedArticles.length > 0 && (
            <div className="space-y-3">
              {pubmedArticles.map((article) => (
                <div key={article.pmid} className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl hover:border-indigo-500/40 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest">
                        PMID: {article.pmid} • {article.pubdate} • {article.source}
                      </div>
                      <h4 className="text-sm font-bold text-white mt-1 hover:text-indigo-300">
                        <a href={toSafeHttpUrl(article.url, 'https://pubmed.ncbi.nlm.nih.gov')} target="_blank" rel="noreferrer" className="flex items-center gap-1.5">
                          <span>{article.title}</span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">Authors: {article.authors}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. Firestore Bio Jobs Ledger Panel */}
      {activeSubTab === 'queue' && (
        <div className="space-y-4">
          <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">Firestore Persistent Job Queue</h3>
              <p className="text-xs text-slate-400">
                Jobs stored in Firestore collection <code className="text-cyan-400">/bio_jobs</code> synced with real-time listeners.
              </p>
            </div>
            {!currentUser && (
              <button
                onClick={handleLogin}
                className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Sign in to view your jobs</span>
              </button>
            )}
          </div>

          {savedJobs.length === 0 ? (
            <div className="p-12 text-center bg-slate-900/40 border border-slate-800 rounded-xl text-slate-500 text-xs font-mono">
              {currentUser ? 'No bio-compute jobs dispatched yet. Submit a structure from AlphaFold, PDB, or PubChem above.' : 'Sign in with Google to view and sync your dispatched sovereign compute jobs.'}
            </div>
          ) : (
            <div className="space-y-3">
              {savedJobs.map((job) => (
                <div key={job.jobId} className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-cyan-400">{job.jobId}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 uppercase">
                        {job.jobType}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {job.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 mt-1 font-semibold">
                      Target: <span className="font-mono text-white">{job.targetIdentifier}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{job.parameters}</div>
                  </div>

                  <div className="text-right font-mono text-xs text-slate-400 shrink-0">
                    <div>${job.estimatedCostCad.toFixed(2)} CAD</div>
                    <div className="text-[10px] text-slate-500">{new Date(job.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
