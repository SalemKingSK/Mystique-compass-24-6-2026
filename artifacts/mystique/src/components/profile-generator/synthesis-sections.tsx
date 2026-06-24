"use client";

/**
 * MYSTIQUE COMPASS — Synthesis Sections
 * Deep cross-module insights rendered as subsections under existing tabs.
 */

import * as React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Layers, AlertTriangle, Compass, Zap, Star, ShieldAlert, Heart, Target, Eye, CalendarDays, Sun, Moon, Clock, History, Sprout, Gem, Globe, Flame, Waves, Mountain, Wind, BookOpen } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { AccordionContentWithPlayer } from './accordion-content-with-player';
import type { SynthesisResult } from '@/lib/numerology/synthesis';
import type { AstroInsightOutput, NumerologyData } from './types';
import { computeSynthesis } from '@/lib/numerology/synthesis';
import { getNumberMeanings } from '@/lib/numerology/number-meanings';

function SH({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-4 mt-6">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"/>
      <h3 className="font-cinzel font-semibold text-[0.7rem] text-amber-400 flex items-center gap-2 uppercase tracking-[0.28em]">{icon} {title}</h3>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"/>
    </div>
  );
}

function SynthesisBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.55rem] font-cinzel uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 text-amber-400/80">
      <Sparkles className="w-2.5 h-2.5" /> Deep Synthesis
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ASTROLOGY SYNTHESIS (under Astrology tab)
// ═══════════════════════════════════════════════════════════════════════════════

export function SynthesisAstroSections({ synthesis, insight }: { synthesis: SynthesisResult; insight: AstroInsightOutput }) {
  const { decan, doubleAnimal, sexagenary, heavenlyStem, earthlyBranch } = synthesis;
  if (!decan && (!doubleAnimal || !doubleAnimal.isDouble) && !sexagenary && !heavenlyStem && !earthlyBranch) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="mt-2">
      <SH icon={<Compass className="w-3.5 h-3.5" />} title="Deep Synthesis" />
      <Accordion type="multiple" className="w-full space-y-2">
        {decan && (
          <AccordionItem value="decan" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(212,175,55,0.1)' }}><Target className="w-4 h-4 text-amber-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-amber-300">{decan.title}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{insight.western_sign} • Decan {decan.decanNumber} • Ruled by {decan.rulingPlanet} • {decan.dateRange}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <AccordionContentWithPlayer text={decan.interpretation} />
            </AccordionContent>
          </AccordionItem>
        )}
        {doubleAnimal && doubleAnimal.isDouble && (
          <AccordionItem value="double-animal" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(168,85,247,0.1)' }}><Layers className="w-4 h-4 text-purple-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-purple-300">Double {doubleAnimal.animal}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{doubleAnimal.title}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <AccordionContentWithPlayer text={doubleAnimal.interpretation} />
            </AccordionContent>
          </AccordionItem>
        )}
        {sexagenary && (
          <AccordionItem value="sexagenary" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(212,175,55,0.18)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(212,175,55,0.12)' }}><Mountain className="w-4 h-4 text-amber-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-amber-300">Sexagenary: {sexagenary.name}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{heavenlyStem.element} ({heavenlyStem.polarity}) × {earthlyBranch.element} ({earthlyBranch.animal})</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={sexagenary.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
        {heavenlyStem && (
          <AccordionItem value="heavenly-stem" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(250,204,21,0.08)' }}><Flame className="w-4 h-4 text-yellow-400/70" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-yellow-300/80">Heavenly Stem {heavenlyStem.stem}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{heavenlyStem.title} • {heavenlyStem.element} • {heavenlyStem.polarity}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={heavenlyStem.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
        {earthlyBranch && (
          <AccordionItem value="earthly-branch" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(14,165,233,0.08)' }}><Waves className="w-4 h-4 text-sky-400/70" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-sky-300/80">Earthly Branch: {earthlyBranch.animal} ({earthlyBranch.animalChinese})</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{earthlyBranch.element} • {earthlyBranch.direction} • {earthlyBranch.season}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={earthlyBranch.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
        {synthesis.zodiacRelationships && (
          <AccordionItem value="zodiac-relationships" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(236,72,153,0.12)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(236,72,153,0.1)' }}><Sparkles className="w-4 h-4 text-pink-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-pink-300">Zodiac Relationships: {synthesis.zodiacRelationships.animal}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">Secret Friend: {synthesis.zodiacRelationships.secretFriend} • Enemy: {synthesis.zodiacRelationships.astrologicalEnemy} • Peach Blossom: {synthesis.zodiacRelationships.peachBlossom}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={synthesis.zodiacRelationships.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
      </Accordion>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ASTRO MORE (birth day of week)
// ═══════════════════════════════════════════════════════════════════════════════

export function SynthesisAstroMoreSections({ synthesis }: { synthesis: SynthesisResult }) {
  const { birthDayOfWeek } = synthesis;
  if (!birthDayOfWeek) return null;
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="mt-2">
      <Accordion type="multiple" className="w-full space-y-2">
        <AccordionItem value="day-of-week" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <AccordionTrigger className="px-4 py-3 hover:no-underline group">
            <div className="flex items-center gap-3 text-left">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(251,191,36,0.1)' }}><Sun className="w-4 h-4 text-yellow-400" /></div>
              <div>
                <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-yellow-300">Born on {birthDayOfWeek.dayName}</span><SynthesisBadge /></div>
                <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{birthDayOfWeek.planet} • {birthDayOfWeek.title}</p>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={birthDayOfWeek.interpretation} /></AccordionContent>
        </AccordionItem>
      </Accordion>
    </motion.div>
  );
}

export function SynthesisNumerologySections({ synthesis, numerology }: { synthesis: SynthesisResult; numerology: NumerologyData }) {
  const { combinedAbsences, cellPairs, karmicFateNullMeaning, compoundPersonalizedInsight, personalYearCustomized } = synthesis;
  const absPatterns = combinedAbsences?.patterns || [];
  const cellPatterns = cellPairs?.patterns || [];

  const { birthDayAnalysis, challenges, masterNumbers, maturityNumber, birthDayOfWeek } = synthesis;
  const { lifePath, lifePathPeriods, karmicDebts, personalMonth, birthMonthAnalysis } = synthesis;
  const hasAny = absPatterns.length > 0 || cellPatterns.length > 0 || !!karmicFateNullMeaning || !!compoundPersonalizedInsight || !!personalYearCustomized || !!birthDayAnalysis || !!challenges || masterNumbers.length > 0 || !!maturityNumber || !!lifePath || !!lifePathPeriods || karmicDebts.length > 0 || !!personalMonth || !!birthMonthAnalysis || !!synthesis.personalYearAnalysis || !!synthesis.universalYear || !!synthesis.karmicLessons;
  if (!hasAny) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="mt-2">
      <SH icon={<Brain className="w-3.5 h-3.5" />} title="Deep Synthesis" />
      <Accordion type="multiple" className="w-full space-y-2">
        {cellPatterns.map((p) => (
          <AccordionItem key={p.id} value={`cell-${p.id}`} className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(52,211,153,0.1)' }}><Zap className="w-4 h-4 text-emerald-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-emerald-300">{p.name}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">Cells: {p.involvedCells.join(', ')} • {p.polarity}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <AccordionContentWithPlayer text={p.interpretation} />
            </AccordionContent>
          </AccordionItem>
        ))}
        {birthDayAnalysis && (
          <AccordionItem value="birth-day" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(52,211,153,0.1)' }}><CalendarDays className="w-4 h-4 text-emerald-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-emerald-300">Birth Day {birthDayAnalysis.day}: {birthDayAnalysis.title}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">Ruling Number {birthDayAnalysis.rulingNumber} • {birthDayAnalysis.keywords}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={birthDayAnalysis.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
        {challenges && challenges.challenges.map((c) => (
          <AccordionItem key={`challenge-${c.stage}`} value={`challenge-${c.stage}`} className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(239,68,68,0.08)' }}><ShieldAlert className="w-4 h-4 text-orange-400/70" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-orange-300/80">Challenge {c.stage}: {c.title}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{c.label} • Ages {c.ages} • Challenge Number {c.number}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={c.interpretation} /></AccordionContent>
          </AccordionItem>
        ))}
        {masterNumbers.map((m) => (
          <AccordionItem key={`master-${m.number}`} value={`master-${m.number}`} className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(200,168,75,0.15)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(212,175,55,0.15)' }}><Star className="w-4 h-4 text-amber-300" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-amber-300">Master Number {m.number}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{m.title}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={m.interpretation} /></AccordionContent>
          </AccordionItem>
        ))}
        {maturityNumber && (
          <AccordionItem value="maturity" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(168,85,247,0.1)' }}><Moon className="w-4 h-4 text-purple-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-purple-300">Maturity Number {maturityNumber.number}{maturityNumber.isMaster ? ' ★' : ''}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{maturityNumber.title}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={maturityNumber.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
                {lifePath && (
          <AccordionItem value="life-path" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(168,85,247,0.15)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(168,85,247,0.1)' }}><Compass className="w-4 h-4 text-purple-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-purple-300">Life Path {lifePath.number}: {lifePath.title}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">Your Soul's Core Curriculum</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={lifePath.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
        {lifePathPeriods && lifePathPeriods.periods.map((p) => (
          <AccordionItem key={`period-${p.period}`} value={`period-${p.period}`} className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.08)' }}><Sprout className="w-4 h-4 text-emerald-400/70" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-emerald-300/80">{p.period} Period — Number {p.number}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">Ages {p.ages}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={p.interpretation} /></AccordionContent>
          </AccordionItem>
        ))}
        {birthMonthAnalysis && (
          <AccordionItem value="birth-month" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(139,92,246,0.08)' }}><Gem className="w-4 h-4 text-violet-400/70" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-violet-300/80">Born in {birthMonthAnalysis.monthName}: {birthMonthAnalysis.title}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">Birth Month Number {birthMonthAnalysis.number}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={birthMonthAnalysis.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
        {personalMonth && (
          <AccordionItem value="personal-month" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(34,211,238,0.12)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(34,211,238,0.08)' }}><Clock className="w-4 h-4 text-cyan-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-cyan-300">Personal Month {personalMonth.personalMonth}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{personalMonth.title} • Personal Year {personalMonth.personalYear}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={personalMonth.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
        {karmicDebts.map((kd) => (
          <AccordionItem key={`karmic-${kd.number}-${kd.foundIn}`} value={`karmic-${kd.number}-${kd.foundIn}`} className="rounded-xl overflow-hidden" style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.12)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(239,68,68,0.08)' }}><AlertTriangle className="w-4 h-4 text-red-400/70" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-red-300/80">Karmic Debt {kd.number} — Found in {kd.foundIn}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{kd.title}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={kd.interpretation} /></AccordionContent>
          </AccordionItem>
        ))}
        {synthesis.karmicLessons && (
          <>
            <AccordionItem value="karmic-lessons-summary" className="rounded-xl overflow-hidden" style={{ background: 'rgba(168,85,247,0.06)', border: '1px solid rgba(168,85,247,0.15)' }}>
              <AccordionTrigger className="px-4 py-3 hover:no-underline group">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(168,85,247,0.1)' }}><Compass className="w-4 h-4 text-purple-400" /></div>
                  <div>
                    <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-purple-300">Karmic Lessons</span><SynthesisBadge /></div>
                    <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{synthesis.karmicLessons.lessons.filter(l => !l.present).length} Missing Numbers · Soul Curriculum</p>
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={synthesis.karmicLessons.summary} /></AccordionContent>
            </AccordionItem>
            {synthesis.karmicLessons.lessons.filter(l => !l.present).map((l) => (
              <AccordionItem key={`karmic-lesson-${l.number}`} value={`karmic-lesson-${l.number}`} className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <AccordionTrigger className="px-4 py-3 hover:no-underline group">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(168,85,247,0.06)' }}><Sparkles className="w-4 h-4 text-purple-400/60" /></div>
                    <div>
                      <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-purple-300/70">Missing Number {l.number}</span><SynthesisBadge /></div>
                      <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{l.title}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={l.interpretation} /></AccordionContent>
              </AccordionItem>
            ))}
          </>
        )}
                {absPatterns.map((p) => (
          <AccordionItem key={p.id} value={`abs-${p.id}`} className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(239,68,68,0.08)' }}><AlertTriangle className="w-4 h-4 text-red-400/70" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-red-300/80">{p.name}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">Missing: {p.missingNumbers.join(', ')} • {p.severity}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <AccordionContentWithPlayer text={p.interpretation} />
            </AccordionContent>
          </AccordionItem>
        ))}
        {karmicFateNullMeaning && (
          <AccordionItem value="karmic-null" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(168,85,247,0.1)' }}><Star className="w-4 h-4 text-purple-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-purple-300">Karmic Fate: Fresh Slate</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">No predetermined karmic debt number</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={karmicFateNullMeaning} /></AccordionContent>
          </AccordionItem>
        )}
        {compoundPersonalizedInsight && (
          <AccordionItem value="compound-pers" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(251,191,36,0.1)' }}><Layers className="w-4 h-4 text-yellow-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-yellow-300">Compound Number — Personalized</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">How your compound interacts with your number matrix</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={compoundPersonalizedInsight} /></AccordionContent>
          </AccordionItem>
        )}
        {personalYearCustomized && (
          <AccordionItem value="py-cust" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(96,165,250,0.1)' }}><Eye className="w-4 h-4 text-blue-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-blue-300">Personal Year — Customized</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">Number-matrix-modified year energy</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={personalYearCustomized + (synthesis.compoundEnrichedPY || '')} /></AccordionContent>
          </AccordionItem>
        )}
        {synthesis.personalYearAnalysis && (
          <AccordionItem value="personal-year" className="rounded-xl overflow-hidden" style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(139,92,246,0.12)' }}><Target className="w-4 h-4 text-violet-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-violet-300">Personal Year {synthesis.personalYearAnalysis.year}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{synthesis.personalYearAnalysis.title}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={synthesis.personalYearAnalysis.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
        {synthesis.universalYear && (
          <AccordionItem value="universal-year" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(34,211,238,0.12)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(34,211,238,0.08)' }}><Globe className="w-4 h-4 text-cyan-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-cyan-300">{synthesis.universalYear.title}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">The Collective Vibration of {synthesis.universalYear.calendarYear}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={synthesis.universalYear.interpretation} /></AccordionContent>
          </AccordionItem>
        )}
      </Accordion>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PSYCHOMATRIX SYNTHESIS (under Psychomatrix tab)
// ═══════════════════════════════════════════════════════════════════════════════

export function SynthesisPsychomatrixSections({ synthesis }: { synthesis: SynthesisResult }) {
  const { lineIntersections, planeAnalysis } = synthesis;
  const patterns = lineIntersections?.patterns || [];
  if (patterns.length === 0 && !planeAnalysis) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }} className="mt-2">
      <SH icon={<ShieldAlert className="w-3.5 h-3.5" />} title="Line Intersection Synthesis" />
      <Accordion type="multiple" className="w-full space-y-2">
        {patterns.map((p) => (
          <AccordionItem key={p.id} value={`line-${p.id}`} className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(244,114,182,0.1)' }}><Heart className="w-4 h-4 text-pink-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-pink-300">{p.name}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{p.condition}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4">
              <AccordionContentWithPlayer text={p.interpretation} />
            </AccordionContent>
          </AccordionItem>
        ))}
        {planeAnalysis && (
          <AccordionItem value="plane-analysis" className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(139,92,246,0.15)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(139,92,246,0.1)' }}><Layers className="w-4 h-4 text-violet-400" /></div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-violet-300">Four Planes of Expression</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">Dominant: {planeAnalysis.dominantPlane} • Weakest: {planeAnalysis.weakestPlane}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={planeAnalysis.synthesis} /></AccordionContent>
          </AccordionItem>
        )}
        {planeAnalysis && [
          { p: planeAnalysis.mental, icon: <Brain className="w-4 h-4 text-indigo-400" />, color: 'rgba(99,102,241,0.1)', textColor: 'text-indigo-300' },
          { p: planeAnalysis.physical, icon: <Zap className="w-4 h-4 text-amber-400" />, color: 'rgba(251,191,36,0.1)', textColor: 'text-amber-300' },
          { p: planeAnalysis.emotional, icon: <Heart className="w-4 h-4 text-rose-400" />, color: 'rgba(251,113,133,0.1)', textColor: 'text-rose-300' },
          { p: planeAnalysis.intuitive, icon: <Eye className="w-4 h-4 text-cyan-400" />, color: 'rgba(34,211,238,0.1)', textColor: 'text-cyan-300' },
        ].map(({ p, icon, color, textColor }) => (
          <AccordionItem key={`plane-${p.name}`} value={`plane-${p.name}`} className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: color }}>{icon}</div>
                <div>
                  <div className="flex items-center gap-2"><span className={`font-cinzel text-[0.75rem] ${textColor}`}>{p.name} Plane — {p.level}</span><SynthesisBadge /></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">Score {p.score} ({p.percentage}%) • Cells {p.cells.join('-')}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={p.interpretation} /></AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// HOOK
// ═══════════════════════════════════════════════════════════════════════════════

export function useSynthesis(insight: AstroInsightOutput | null, numerology: NumerologyData | null): SynthesisResult | null {
  return React.useMemo(() => {
    if (!insight || !numerology) return null;
    return computeSynthesis(numerology, insight);
  }, [insight, numerology]);
}

export function NumberMeaningsSection() {
  const meanings = React.useMemo(() => getNumberMeanings(), []);
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.5 }} className="mt-2">
      <SH icon={<BookOpen className="w-3.5 h-3.5" />} title="Number Meanings Reference" />
      <Accordion type="multiple" className="w-full space-y-2">
        {meanings.map((m) => (
          <AccordionItem key={`meaning-${m.number}`} value={`meaning-${m.number}`} className="rounded-xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.015)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <AccordionTrigger className="px-4 py-3 hover:no-underline group">
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center font-cinzel text-lg" style={{ background: 'rgba(212,175,55,0.1)', color: '#d4af37' }}>{m.number}</div>
                <div>
                  <div className="flex items-center gap-2"><span className="font-cinzel text-[0.75rem] text-amber-200">{m.title}</span></div>
                  <p className="text-[0.6rem] text-slate-500 font-cinzel uppercase tracking-wider mt-0.5">{m.planet} • {m.tarot} • {m.element} • {m.keywords}</p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 pb-4"><AccordionContentWithPlayer text={m.interpretation} /></AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </motion.div>
  );
}
