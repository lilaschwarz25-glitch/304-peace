import { AlertTriangle, Flame, Scale, ShieldBan } from 'lucide-react';
import { KOS_MEMO, PENALTY_TABLE, type PenaltyRow } from '../data/rulesData';

function SeverityIndicator({
  severity,
  label,
}: {
  severity: PenaltyRow['severity'];
  label: string;
}) {
  if (severity === 'critical') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 whitespace-nowrap">
        <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (severity === 'high') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 whitespace-nowrap">
        <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 whitespace-nowrap">
      <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function PenaltiesSection() {
  return (
    <section id="penalties" className="py-10 sm:py-16 border-t border-slate-800/80">
      <div className="mb-6 sm:mb-8 max-w-3xl">
        <p className="font-mono text-xs font-medium tracking-wider text-red-400">
          Ответственность и высшая мера · Разделы 7 и 12
        </p>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
          Таблица наказаний и система KOS
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
          Единая шкала санкций независимо от альянса, плюс строгие гарантии обжалования перед исполнением KOS.
        </p>
      </div>

      {/* Mobile Card List (< md) — zero horizontal scrolling */}
      <div className="grid gap-3 md:hidden">
        {PENALTY_TABLE.map((row) => (
          <article
            key={row.id}
            className="rounded-xl border border-slate-700/70 bg-[#1E293B] p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                {row.clause}
              </span>
              <SeverityIndicator severity={row.severity} label={row.severityLabel} />
            </div>
            <h3 className="text-base font-bold text-white leading-snug">{row.violation}</h3>
            <p className="text-sm leading-relaxed text-slate-300">{row.punishment}</p>
          </article>
        ))}
      </div>

      {/* Desktop / Tablet Table (md+) */}
      <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-700/70 bg-[#1E293B]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700/80 bg-[#0F172A]/80 text-xs font-semibold text-slate-400">
              <th className="px-5 py-3.5">Пункт</th>
              <th className="px-5 py-3.5">Нарушение</th>
              <th className="px-5 py-3.5">Мера / Уровень</th>
              <th className="px-5 py-3.5">Наказание и порядок действий</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/90 text-sm">
            {PENALTY_TABLE.map((row) => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-300 whitespace-nowrap tabular-nums">
                  {row.clause}
                </td>
                <td className="px-5 py-4 font-semibold text-white min-w-[200px]">
                  {row.violation}
                </td>
                <td className="px-5 py-4 whitespace-nowrap">
                  <SeverityIndicator severity={row.severity} label={row.severityLabel} />
                </td>
                <td className="px-5 py-4 text-slate-300 leading-relaxed min-w-[260px]">
                  {row.punishment}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* KOS Memo & Appeal Guarantees */}
      <div className="mt-6 rounded-xl border border-red-500/35 bg-[#1E293B] p-5 sm:p-7">
        <div>
          <p className="font-mono text-xs text-red-400 font-semibold">
            Важная памятка по KOS-листу · {KOS_MEMO.clauses}
          </p>
          <h3 className="mt-1 text-lg sm:text-xl font-bold text-white">
            Порядок обжалования и запрет самосуда
          </h3>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-700/80 bg-[#0F172A]/70 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
              <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{KOS_MEMO.appealTitle}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {KOS_MEMO.appealBody}
            </p>
          </div>

          <div className="rounded-xl border border-slate-700/80 bg-[#0F172A]/70 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-red-300">
              <ShieldBan className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{KOS_MEMO.vigilanteTitle}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {KOS_MEMO.vigilanteBody}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
