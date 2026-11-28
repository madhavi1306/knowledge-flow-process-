import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  GitBranch,
  HelpCircle,
  Layers,
  Lightbulb,
  Link2,
  ListOrdered,
  Milestone,
  Network,
  Sparkles,
  Zap,
} from 'lucide-react'

export default function TopicConnectionFlow({
  material,
  prevTopic = null,
  nextTopic = null,
  chapterTitle = 'Core Chapter',
  onSelectTopic = null,
}) {
  const [activeTab, setActiveTab] = useState('flow') // 'flow' | 'steps'

  if (!material) return null

  const topicTitle = material.topicTitle || 'Current Topic'
  const prevName = prevTopic?.name || `${chapterTitle} Foundations`
  const nextName = nextTopic?.name || `Advanced Mastery & Application`

  // Generate 3 simple student-friendly operational stages
  const rawSteps = material.stepByStepExplanation || []
  const step1 = rawSteps[0] || 'Understand the initial input, problem statement, and goals.'
  const step2 = rawSteps[1] || 'Apply the fundamental rules, formulas, and analytical steps.'
  const step3 = rawSteps[2] || rawSteps[rawSteps.length - 1] || 'Reach the verified outcome, optimized result, or solution.'

  return (
    <div className="w-full rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden my-4">
      {/* 1. Header Bar */}
      <div className="px-6 py-4 bg-gradient-to-r from-blue-50/80 via-indigo-50/40 to-white border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-600 text-white shadow-xs">
            <Network size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-700">
                Simple Connection Graph & Roadmap
              </span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full border border-emerald-300">
                Easy to Learn
              </span>
            </div>
            <h3 className="text-sm font-black text-slate-900 tracking-tight">
              How "{topicTitle}" Connects in Simple Terms
            </h3>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('flow')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'flow'
                ? 'bg-white text-blue-700 shadow-xs ring-1 ring-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GitBranch size={13} /> 🔗 How Topics Connect
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('steps')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'steps'
                ? 'bg-white text-blue-700 shadow-xs ring-1 ring-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ListOrdered size={13} /> 📋 Easy Step-by-Step
          </button>
        </div>
      </div>

      {/* 2. TAB A: Simple Topic Connection Flow (Visual Roadmap) */}
      {activeTab === 'flow' && (
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-xs text-slate-600 flex items-center gap-1.5 font-medium">
            <Compass size={15} className="text-blue-600 shrink-0" />
            See how this concept connects backwards to prerequisites and forwards to future lessons:
          </p>

          {/* 3-Column Visual Connection Roadmap */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
            {/* Box 1: Before / Prerequisite */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between space-y-3 relative">
              <div className="space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 flex items-center gap-1">
                  <ArrowLeft size={12} className="text-slate-400" /> 1. Where You Start (Prerequisite)
                </span>
                <h4 className="text-sm font-black text-slate-800 line-clamp-2">
                  {prevName}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Provides the core background rules and vocabulary that make {topicTitle} possible.
                </p>
              </div>

              {prevTopic && onSelectTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(prevTopic.id)}
                  className="text-[11px] font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 pt-2 border-t border-slate-200/80"
                >
                  Review previous topic →
                </button>
              )}
            </div>

            {/* Box 2: CURRENT TOPIC (Highlighted Center) */}
            <div className="p-5 rounded-2xl bg-gradient-to-b from-blue-50 to-indigo-50/60 border-2 border-blue-500 shadow-md flex flex-col justify-between space-y-3 relative ring-4 ring-blue-100">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-700 bg-blue-100/80 px-2 py-0.5 rounded-full border border-blue-200 flex items-center gap-1">
                    <Sparkles size={11} className="text-blue-600" /> 2. You Are Learning This Now
                  </span>
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping" />
                </div>

                <h4 className="text-base font-black text-blue-950">
                  {topicTitle}
                </h4>

                <p className="text-xs font-semibold text-blue-900 leading-relaxed bg-white/80 p-2.5 rounded-xl border border-blue-200/60">
                  {material.simpleDefinition || 'Core concept defining the operations and mechanisms of this unit.'}
                </p>
              </div>

              {/* 3 Inner Connected Action Chips */}
              <div className="pt-2 border-t border-blue-200/70 space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-800 block">
                  How It Connects Internally:
                </span>
                <div className="flex items-center justify-between text-[11px] font-bold text-blue-900 gap-1 bg-white p-2 rounded-xl border border-blue-200/80">
                  <span className="truncate">1. Input</span>
                  <span className="text-blue-400">➜</span>
                  <span className="truncate">2. Action</span>
                  <span className="text-blue-400">➜</span>
                  <span className="truncate">3. Result</span>
                </div>
              </div>
            </div>

            {/* Box 3: What It Unlocks Next */}
            <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex flex-col justify-between space-y-3 relative">
              <div className="space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-700 flex items-center gap-1">
                  3. What This Unlocks Next <ArrowRight size={12} className="text-emerald-500" />
                </span>
                <h4 className="text-sm font-black text-emerald-950 line-clamp-2">
                  {nextName}
                </h4>
                <p className="text-xs text-emerald-900 leading-relaxed">
                  Once you master {topicTitle}, you will apply it directly to solve problems in this next chapter.
                </p>
              </div>

              {nextTopic && onSelectTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(nextTopic.id)}
                  className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 pt-2 border-t border-emerald-200"
                >
                  Continue to next topic →
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. TAB B: Ultra-Simple Step-by-Step Breakdown */}
      {activeTab === 'steps' && (
        <div className="p-6 sm:p-8 space-y-4 bg-slate-50/40">
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-lg bg-blue-100 text-blue-700">
              <Lightbulb size={16} />
            </span>
            <h4 className="text-sm font-black text-slate-900">
              Understand "{topicTitle}" in 4 Simple Steps:
            </h4>
          </div>

          <div className="space-y-3">
            {/* Step 1: In Plain English */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-blue-700 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-black text-[11px] flex items-center justify-center">1</span>
                  The Core Idea in Plain English
                </span>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">What is it?</span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed font-semibold pl-6">
                {material.simpleDefinition || 'A fundamental concept organizing information and actions in this module.'}
              </p>
            </div>

            {/* Step 2: How It Operates */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-indigo-700 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-black text-[11px] flex items-center justify-center">2</span>
                  How It Works Step-by-Step
                </span>
                <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">The Process</span>
              </div>
              <div className="space-y-2 pl-6">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-800 leading-relaxed flex items-start gap-2">
                  <span className="font-bold text-blue-600 shrink-0">Stage A:</span>
                  <span>{step1}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-800 leading-relaxed flex items-start gap-2">
                  <span className="font-bold text-indigo-600 shrink-0">Stage B:</span>
                  <span>{step2}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-800 leading-relaxed flex items-start gap-2">
                  <span className="font-bold text-emerald-600 shrink-0">Stage C:</span>
                  <span>{step3}</span>
                </div>
              </div>
            </div>

            {/* Step 3: Real Life Analogy */}
            {material.realWorldExample && (
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 shadow-2xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-amber-600 text-white font-black text-[11px] flex items-center justify-center">3</span>
                    Real-Life Everyday Analogy
                  </span>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">Easy to Picture</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed italic font-medium pl-6">
                  "{material.realWorldExample}"
                </p>
              </div>
            )}

            {/* Step 4: Quick Memory Rule */}
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 shadow-2xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-black text-[11px] flex items-center justify-center">4</span>
                  1-Sentence Memory Rule (For Exams & Retention)
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">Quick Recall</span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed font-bold pl-6">
                {material.importantPoints?.[0] || `${topicTitle} coordinates inputs into verified outcomes with systematic validation.`}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
