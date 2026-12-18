import { Clock, MessageSquareWarning, Swords } from 'lucide-react';
import { useState } from 'react';
import { DUEL_CARD, ROBBERY_STEPS } from '../data/rulesData';

export function ConflictAlgorithmsSection() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const currentStep = ROBBERY_STEPS[activeStepIndex];

  return (
    <section id="duels" className="py-10 sm:py-16 border-t border-slate-800/80">
      <div className="mb-6 sm:mb-8 max-w-3xl">
        <p className="font-mono text-xs font-medium tracking-wider text-blue-400">
          Алгоритмы действий · Раздел 4
        </p>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
          Что делать, если случился инцидент
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
          Понятный порядок без лишних споров в мировом чате: таймер на 24 часа при грабеже и правила честной дуэли один на один.
        </p>
      </div>

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-12 items-stretch">
        {/* Situation A: Robbery 4-step interactive algorithm */}
        <article className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-700/70 bg-[#1E293B] p-5 sm:p-7">
          <div>
            <div>
              <div className="flex items-center gap-2 text-xs text-blue-400">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="font-semibold">Ситуация А</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-300">п. 4.5–4.8</span>
              </div>
              <h3 className="mt-2 text-lg sm:text-xl font-bold text-white">
                У вас ограбили караван или секретную операцию
              </h3>
            </div>

            {/* Interactive step selector tabs */}
            <div
              role="tablist"
              aria-label="Шаги урегулирования грабежа"
              className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {ROBBERY_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`flex min-h-[52px] flex-col items-start justify-center rounded-lg border px-3 py-2.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      isActive
                        ? 'border-blue-500/80 bg-blue-500/15 text-white'
                        : 'border-slate-700/80 bg-slate-900/40 text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold text-blue-400 tabular-nums">
                      Шаг {item.step}
                    </span>
                    <span className="mt-0.5 text-xs font-medium leading-snug line-clamp-1">
                      {item.timerOrTag}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active step detail panel */}
            <div className="mt-4 rounded-xl border border-slate-700/80 bg-[#0F172A]/80 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base font-semibold text-white">
                  Шаг {currentStep.step}. {currentStep.title}
                </h4>
                <span className="font-mono text-xs font-semibold text-blue-400">
                  {currentStep.timerOrTag}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {currentStep.description}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {currentStep.actionHint}
              </p>
            </div>

            {/* Full compact 4-step timeline overview for immediate zero-latency scanning */}
            <ol className="mt-5 space-y-2.5">
              {ROBBERY_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <li key={item.step}>
                    <button
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      className={`w-full min-h-[44px] flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 rounded-lg px-3 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-slate-800/90 text-white'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-baseline gap-2 shrink-0">
                        <span className="font-mono font-semibold text-blue-400 tabular-nums">
                          0{item.step}.
                        </span>
                        <span className="font-medium text-slate-200">{item.title}:</span>
                      </div>
                      <span className="line-clamp-2 sm:truncate">{item.description}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </article>

        {/* Situation B: 1v1 Duel card */}
        <article className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-700/70 bg-[#1E293B] p-5 sm:p-7">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-emerald-400">
                  <Swords className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-semibold">Ситуация Б</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-slate-300">{DUEL_CARD.clauses}</span>
                </div>
                <h3 className="mt-2 text-lg sm:text-xl font-bold text-white">
                  {DUEL_CARD.title}
                </h3>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <p className="text-xs font-semibold text-emerald-300">
                  Когда дуэль считается согласованной
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  Если один игрок бросил вызов, а второй прямо согласился в переписке:
                </p>
                <p className="mt-2 font-mono text-xs sm:text-sm text-emerald-300 leading-relaxed">
                  {DUEL_CARD.triggerPhrases.join('  ·  ')}
                </p>
              </div>

              <ul className="space-y-3 text-sm leading-relaxed text-slate-300">
                {DUEL_CARD.rules.map((rule, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
                <MessageSquareWarning className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Важно: если договориться о дуэли не удалось, спор передаётся лидерам альянсов или в НАП-10.
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-700/70">
            <span className="text-xs text-slate-400">Распространяется исключительно на двух согласившихся участников</span>
          </div>
        </article>
      </div>
    </section>
  );
}
