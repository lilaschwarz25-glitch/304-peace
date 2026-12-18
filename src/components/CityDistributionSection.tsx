import { CalendarClock, Castle, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { CITY_DISTRIBUTION_TABLE, CITY_RULES } from '../data/rulesData';

export function CityDistributionSection() {
  const [selectedRank, setSelectedRank] = useState<number>(1);

  const activeRow =
    CITY_DISTRIBUTION_TABLE.find((row) => row.ranks.includes(selectedRank)) ??
    CITY_DISTRIBUTION_TABLE[0];

  return (
    <section id="cities" className="py-10 sm:py-16 border-t border-slate-800/80">
      <div className="mb-6 sm:mb-8 max-w-3xl">
        <p className="font-mono text-xs font-medium tracking-wider text-amber-400">
          Территории и города · Раздел 3
        </p>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
          Сетка городов и правила захвата
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
          Распределение городов по итогам недели и чёткий регламент дуэлей за города 1-го уровня.
        </p>
      </div>

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-12 items-start">
        {/* Left column: Key City Rules & Level 1 Duel rules */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-slate-700/70 bg-[#1E293B] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs text-amber-400">
              <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-semibold">Ключевые правила владения</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-slate-300">п. 3.1.3–3.1.4</span>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs text-slate-400">Фиксация рейтинга альянсов</p>
                <p className="mt-1 font-mono text-base font-bold text-amber-400 tabular-nums">
                  {CITY_RULES.fixationTime}
                </p>
              </div>
              <div className="border-t border-slate-700/70 pt-3">
                <p className="text-xs font-semibold text-red-400">Штраф за бойкот КВК</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {CITY_RULES.boycottRule}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-700/70 bg-[#1E293B] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs text-blue-400">
              <Castle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-semibold">Дуэли за города 1-го уровня</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-slate-300">п. 3.2</span>
            </div>

            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
              <li>
                <strong className="text-white">Дни проведения:</strong> {CITY_RULES.duelSchedule}
              </li>
              <li>
                <strong className="text-white">Участники:</strong> {CITY_RULES.duelParticipants}
              </li>
              <li>
                <strong className="text-white">Предупреждение:</strong> {CITY_RULES.duelNotice}
              </li>
              <li>
                <strong className="text-white">Запрет во время боя:</strong> {CITY_RULES.duelFairPlay}
              </li>
            </ul>

            <div className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-red-300">
                <ShieldAlert className="h-4 w-4 text-red-400 shrink-0" aria-hidden="true" />
                <span>Санкция за срыв (п. 3.2.6)</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-200">{CITY_RULES.sanctionDefender}</p>
              <p className="text-xs leading-relaxed text-slate-200">{CITY_RULES.sanctionAttacker}</p>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Rank Picker & Table 1 */}
        <div className="lg:col-span-7 rounded-xl border border-slate-700/70 bg-[#1E293B] p-5 sm:p-6">
          <div>
            <p className="font-mono text-xs text-slate-400">Таблица 1 · п. 3.1.2</p>
            <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">
              Сетка распределения городов по рейтингу
            </h3>
          </div>

          {/* Interactive rank buttons 1..15 */}
          <div className="mt-5">
            <p className="text-xs font-medium text-slate-400 mb-2">
              Выберите место вашего альянса в рейтинге (1–15):
            </p>
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-15 gap-1.5">
              {Array.from({ length: 15 }, (_, i) => i + 1).map((rank) => {
                const isSelected = rank === selectedRank;
                return (
                  <button
                    key={rank}
                    type="button"
                    onClick={() => setSelectedRank(rank)}
                    aria-pressed={isSelected}
                    className={`h-11 sm:h-10 rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      isSelected
                        ? 'border-amber-400 bg-amber-500 text-slate-950'
                        : 'border-slate-700 bg-[#0F172A]/70 text-slate-300 hover:border-slate-500 hover:text-white'
                    }`}
                  >
                    {rank}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected rank readout */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4">
            <div>
              <p className="text-xs text-amber-300 font-medium">
                {selectedRank} место в рейтинге · {activeRow.note}
              </p>
              <p className="mt-1 text-sm text-slate-200">
                Закреплённые уровни городов:
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono tabular-nums">
              {activeRow.cities.map((lvl, idx) => (
                <span
                  key={`${lvl}-${idx}`}
                  className="inline-flex h-9 min-w-[2.25rem] items-center justify-center rounded-lg border border-amber-400/50 bg-[#0F172A] px-2.5 text-sm font-bold text-amber-300"
                >
                  {lvl} ур.
                </span>
              ))}
            </div>
          </div>

          {/* Full distribution table */}
          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-700/80">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-700/80 bg-[#0F172A]/80 text-xs font-semibold text-slate-400">
                  <th className="px-3 py-3 sm:px-4">Место</th>
                  <th className="px-3 py-3 sm:px-4">Закреплённые города</th>
                  <th className="px-3 py-3 sm:px-4 text-right">Всего</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {CITY_DISTRIBUTION_TABLE.map((row) => {
                  const isHighlighted = row.ranks.includes(selectedRank);
                  return (
                    <tr
                      key={row.rankLabel}
                      onClick={() => setSelectedRank(row.ranks[0])}
                      className={`transition-colors cursor-pointer ${
                        isHighlighted
                          ? 'bg-amber-500/15 text-white'
                          : 'bg-[#1E293B] text-slate-300 hover:bg-slate-800/70'
                      }`}
                    >
                      <td className="px-3 py-3 sm:px-4 font-mono font-semibold whitespace-nowrap tabular-nums">
                        {row.rankLabel}
                      </td>
                      <td className="px-3 py-3 sm:px-4 font-mono font-semibold text-amber-300 tabular-nums">
                        {row.cities.join(', ')}
                      </td>
                      <td className="px-3 py-3 sm:px-4 font-mono text-right text-slate-400 tabular-nums">
                        {row.cities.length}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
