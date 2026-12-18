import { MessageCircle } from 'lucide-react';
import { LOLKA_CHAT_URL } from '../data/rulesData';

interface LolkaCouncilBlockProps {
  id?: string;
  compact?: boolean;
}

export function LolkaCouncilBlock({ id, compact = false }: LolkaCouncilBlockProps) {
  return (
    <section
      id={id}
      aria-label="Принятие правил и вступление в Совет сервера 304"
      className={`rounded-2xl border border-emerald-500/40 bg-[#1E293B] ${
        compact ? 'p-5 sm:p-7' : 'p-5 sm:p-9'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-emerald-400">
            Согласование и координация · Lolka
          </p>
          <h2 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
            Принятие правил и вступление в Совет сервера 304
          </h2>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-300">
            Данный свод правил направляется на рассмотрение и утверждение лидерам ТОП-альянсов сервера 304. Если ваш альянс согласен с предложенными правилами и готов соблюдать единый порядок игры, вступите в официальный чат Совета в приложении Lolka для подтверждения и дальнейшей координации.
          </p>
        </div>

        <div className="shrink-0 w-full lg:w-auto">
          <a
            href={LOLKA_CHAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 sm:px-6 py-3.5 text-sm sm:text-base font-bold text-slate-950 shadow-lg shadow-emerald-500/15 hover:bg-emerald-400 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Вступить в чат Совета в Lolka</span>
          </a>
        </div>
      </div>
    </section>
  );
}
