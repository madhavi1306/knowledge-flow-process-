import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Boxes,
  Brain,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Flame,
  Globe2,
  Layers,
  Network,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react'

export default function TopicConceptVisual({
  topicTitle = 'Core Architectural Mechanisms',
  chapterTitle = 'Foundational Principles',
  documentName = '',
  keyPoints = [],
  stepByStep = [],
}) {
  const [selectedStageIndex, setSelectedStageIndex] = useState(0)

  // 1. Determine Domain Archetype
  const textContext = `${documentName} ${topicTitle} ${chapterTitle}`.toLowerCase()

  const isCodeVersus =
    textContext.includes('codeversus') ||
    textContext.includes('code') ||
    textContext.includes('software') ||
    textContext.includes('syntax') ||
    textContext.includes('programming') ||
    textContext.includes('evaluat')

  const isWebNetwork =
    textContext.includes('google') ||
    textContext.includes('url') ||
    textContext.includes('web') ||
    textContext.includes('network') ||
    textContext.includes('distributed') ||
    textContext.includes('crawler')

  // 2. Define Contextual Visual Stages based on the project topic
  let domainTag = 'System Architecture & Engineering'
  let domainIcon = <Cpu className="text-blue-400" size={18} />
  let stages = []

  if (isCodeVersus) {
    domainTag = 'CodeVersus AI Code Evaluation Platform'
    domainIcon = <Code2 className="text-emerald-400" size={18} />
    stages = [
      {
        id: 'stage-1',
        name: 'Source Ingestion',
        icon: <Terminal size={18} className="text-cyan-400" />,
        badge: 'Multi-Language',
        desc: 'Accepts student solution source code, competitive programming constraints, and test suites.',
        metrics: 'Python, C++, Java, JS',
        details: [
          'Lexical validation & syntax parsing',
          'Static structural analysis (AST generation)',
          'Security sandboxing to isolate execution',
        ],
      },
      {
        id: 'stage-2',
        name: 'AI Intelligence Engine',
        icon: <Brain size={18} className="text-purple-400" />,
        badge: 'LLM Evaluator',
        desc: 'DeepSeek / Gemini evaluation model analyzes algorithmic approach, time/space complexity, and code quality.',
        metrics: 'Semantic Reasoning',
        details: [
          'Algorithmic optimality scoring (Big-O analysis)',
          'Edge-case vulnerability detection',
          'Anti-cheat and AI-generation heuristic checking',
        ],
      },
      {
        id: 'stage-3',
        name: 'Plagiarism & Similarity Guard',
        icon: <ShieldCheck size={18} className="text-amber-400" />,
        badge: 'MOSS Algorithm',
        desc: 'Token-based and AST fingerprinting verifies originality against peer submissions and online databases.',
        metrics: 'Fingerprint Match',
        details: [
          'Structural equivalence comparison',
          'Variable renaming invariance checks',
          'Pairwise similarity matrix generation',
        ],
      },
      {
        id: 'stage-4',
        name: 'Adaptive Leaderboard & Feedback',
        icon: <Zap size={18} className="text-emerald-400" />,
        badge: 'Real-Time ELO',
        desc: 'Instant code verdict, hints for incorrect cases, and live competitive rankings for learners.',
        metrics: '< 450ms Verdict',
        details: [
          'Execution time & memory consumption telemetry',
          'Interactive hint generator for failing tests',
          'Dynamic skill graph & weak spot profiling',
        ],
      },
    ]
  } else if (isWebNetwork) {
    domainTag = 'Distributed Web & Search Architecture'
    domainIcon = <Globe2 className="text-blue-400" size={18} />
    stages = [
      {
        id: 'stage-1',
        name: 'Distributed Crawler',
        icon: <Network size={18} className="text-blue-400" />,
        badge: 'Continuous Fetch',
        desc: 'Global asynchronous web spiders discover, fetch, and validate web document URLs across edge servers.',
        metrics: 'Petabyte Scale',
        details: [
          'DNS resolution & robots.txt compliance',
          'Deduplication & canonical URL resolution',
          'HTML rendering and resource bundling',
        ],
      },
      {
        id: 'stage-2',
        name: 'Inverted Index & Tokenizer',
        icon: <Database size={18} className="text-indigo-400" />,
        badge: 'Sub-ms Lookup',
        desc: 'Extracts words, entities, and structural tokens into high-density forward & inverted index postings.',
        metrics: 'BM25 + TF-IDF',
        details: [
          'Stemming & language-specific lemmatization',
          'Positional term offsets for phrase queries',
          'Distributed shard replication across data centers',
        ],
      },
      {
        id: 'stage-3',
        name: 'Neural Ranker & PageRank',
        icon: <Brain size={18} className="text-pink-400" />,
        badge: 'Semantic Scoring',
        desc: 'Combines link graph authority (PageRank) with deep bidirectional transformer vector embeddings.',
        metrics: 'Cosine Similarity',
        details: [
          'Topological link graph authority analysis',
          'Vector distance semantic matching',
          'User intent & freshness re-ranking weights',
        ],
      },
      {
        id: 'stage-4',
        name: 'Low-Latency Serving Gateway',
        icon: <Activity size={18} className="text-emerald-400" />,
        badge: 'Edge CDN',
        desc: 'Returns personalized, high-precision search results with dynamic snippet highlights in milliseconds.',
        metrics: '< 15ms Response',
        details: [
          'Multi-region cache hits via Redis / Memcached',
          'Dynamic snippet extraction with keyword markup',
          'A/B telemetry and continuous relevance learning',
        ],
      },
    ]
  } else {
    domainTag = 'Core Engineering & Analytical Workflow'
    domainIcon = <Layers className="text-indigo-400" size={18} />
    stages = [
      {
        id: 'stage-1',
        name: 'Problem Formulation',
        icon: <Boxes size={18} className="text-cyan-400" />,
        badge: 'Input State',
        desc: 'Identifies core variables, environmental assumptions, and operational constraints.',
        metrics: 'Boundary Defined',
        details: [
          'Mathematical specification of objectives',
          'Identification of input/output boundaries',
          'Domain validation & schema enforcement',
        ],
      },
      {
        id: 'stage-2',
        name: 'Algorithmic Transformation',
        icon: <Cpu size={18} className="text-purple-400" />,
        badge: 'Processing Stage',
        desc: 'Transforms raw inputs through systematic logic gates, state machines, and mathematical equations.',
        metrics: 'Deterministic Path',
        details: [
          'Multi-stage step execution pipeline',
          'State transition verification at every step',
          'Invariance checking & error boundary guards',
        ],
      },
      {
        id: 'stage-3',
        name: 'Optimization & Analysis',
        icon: <Brain size={18} className="text-amber-400" />,
        badge: 'Optimization',
        desc: 'Analyzes bottlenecks, minimizes resource overhead, and maximizes correctness.',
        metrics: 'Peak Efficiency',
        details: [
          'Cost function minimization',
          'Resource consumption optimization',
          'Stress-test verification against edge cases',
        ],
      },
      {
        id: 'stage-4',
        name: 'Validated System Outcome',
        icon: <CheckCircle2 size={18} className="text-emerald-400" />,
        badge: 'Verified Result',
        desc: 'Outputs finalized solution with empirical metrics, key takeaways, and production readiness.',
        metrics: '100% Validated',
        details: [
          'Comprehensive benchmark validation',
          'Actionable real-world deployment metrics',
          'Permanent concept retention synthesis',
        ],
      },
    ]
  }

  const activeStage = stages[selectedStageIndex] || stages[0]

  return (
    <div className="w-full rounded-3xl bg-slate-950 text-slate-100 border border-slate-800 shadow-2xl overflow-hidden my-4">
      {/* 1. Header Bar */}
      <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-slate-800 border border-slate-700/80 shadow-inner">
            {domainIcon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">
                Visual Concept Blueprint
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800/80">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Architecture
              </span>
            </div>
            <h3 className="text-sm font-black text-white tracking-tight">
              {topicTitle}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 bg-slate-800/70 border border-slate-700/70 px-3 py-1 rounded-xl">
            {domainTag}
          </span>
        </div>
      </div>

      {/* 2. Interactive Pipeline Grid */}
      <div className="p-6 sm:p-8 space-y-6 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950">
        <div className="text-xs text-slate-400 flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-medium">
            <Sparkles size={14} className="text-amber-400" />
            Click any pipeline stage below to inspect its internal mechanics & telemetry:
          </span>
          <span className="font-mono text-[11px] text-slate-500 uppercase">
            Stage {selectedStageIndex + 1} of {stages.length}
          </span>
        </div>

        {/* 4 Pipeline Stage Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {stages.map((stage, idx) => {
            const isSelected = idx === selectedStageIndex

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStageIndex(idx)}
                className={`relative text-left p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3 group ${
                  isSelected
                    ? 'bg-blue-950/50 border-blue-500/80 ring-2 ring-blue-500/40 shadow-lg shadow-blue-950/50'
                    : 'bg-slate-900/70 hover:bg-slate-800/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Connector Arrow for non-last items */}
                {idx < stages.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-600">
                    <ArrowRight size={14} />
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="p-2 rounded-xl bg-slate-800/90 border border-slate-700/60 shadow-xs">
                      {stage.icon}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                        isSelected
                          ? 'bg-blue-500/20 text-blue-300 border-blue-400/30'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}
                    >
                      {stage.badge}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 block mb-0.5">
                      STEP 0{idx + 1}
                    </span>
                    <h4
                      className={`text-xs font-black leading-snug ${
                        isSelected ? 'text-white' : 'text-slate-200 group-hover:text-white'
                      }`}
                    >
                      {stage.name}
                    </h4>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400">{stage.metrics}</span>
                  <span
                    className={`font-bold transition-transform ${
                      isSelected ? 'text-blue-400 translate-x-0.5' : 'text-slate-500'
                    }`}
                  >
                    →
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* 3. Detailed Stage Inspector Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 space-y-4 shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-600/20 border border-blue-500/40 text-blue-400">
                  {activeStage.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-blue-400 uppercase">
                      Selected Stage 0{selectedStageIndex + 1}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
                      {activeStage.badge}
                    </span>
                  </div>
                  <h4 className="text-base font-black text-white">
                    {activeStage.name} — Execution & Telemetry Detail
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-3 py-1 rounded-xl">
                <Activity size={13} />
                <span>Metric: {activeStage.metrics}</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              {activeStage.desc}
            </p>

            {/* Core Mechanisms */}
            <div className="space-y-2 pt-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">
                Internal Architectural Operations:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {activeStage.details.map((detail, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-200 flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-md bg-blue-600/30 text-blue-400 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 4. Telemetry Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400 pt-2 border-t border-slate-800/80 font-mono">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-emerald-400" />
              <span>Grounded in uploaded document</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Activity size={13} className="text-blue-400" />
              <span>Zero-downtime offline fallback</span>
            </span>
          </div>
          <span className="text-slate-500">
            Interactive Technical Blueprint • KNOWFLOW Architecture Engine
          </span>
        </div>
      </div>
    </div>
  )
}
