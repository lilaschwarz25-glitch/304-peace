import {
  Ban,
  Crown,
  EyeOff,
  FileDown,
  FileText,
  Landmark,
  MapPinOff,
  MessageSquareOff,
  PackageX,
  Scale,
  Shield,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { CityDistributionSection } from './components/CityDistributionSection';
import { ConflictAlgorithmsSection } from './components/ConflictAlgorithmsSection';
import { LolkaCouncilBlock } from './components/LolkaCouncilBlock';
import { PenaltiesSection } from './components/PenaltiesSection';
import { StickyNav } from './components/StickyNav';
import {
  FULL_RULES_PDF_FILENAME,
  FULL_RULES_PDF_URL,
  GOVERNANCE_CARDS,
  HERO_PILLARS,
  RED_ZONE_BANS,
} from './data/rulesData';

const BAN_ICONS = [Shield, PackageX, MapPinOff, EyeOff, MessageSquareOff];

const GOVERNANCE_ICONS = [Users, Crown, Landmark];

const GOVERNANCE_ACCENT_STYLES = {
  amber: {
    label: 'text-amber-400',
    statBorder: 'border-amber-500/30 bg-amber-500/10',
    statValue: 'text-amber-300',
    bullet: 'bg-amber-400',
  },
  blue: {
    label: 'text-blue-400',
    statBorder: 'border-blue-500/30 bg-blue-500/10',
    statValue: 'text-blue-300',
    bullet: 'bg-blue-400',
  },
  emerald: {
    label: 'text-emerald-400',
    statBorder: 'border-emerald-500/30 bg-emerald-500/10',
    statValue: 'text-emerald-300',
    bullet: 'bg-emerald-400',
  },
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#0F172A] text-slate-100">
      <StickyNav searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Block 1: Hero + Core Principle + Lolka Council CTA + 3 Key Pillars */}
        <section className="relative py-8 sm:py-16 lg:py-20">
          <div className="tactical-grid pointer-events-none absolute inset-x-0 top-0 h-80 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

          <div className="relative grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs sm:text-sm font-medium tracking-wider text-amber-400">
                Единый свод · 14 разделов · Для всех альянсов
              </p>

              <h1 className="mt-2.5 sm:mt-3 font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
                ПРАВИЛА СЕРВЕРА 304
              </h1>

              <p className="mt-3 sm:mt-4 max-w-2xl text-sm sm:text-lg text-slate-300 leading-relaxed">
                Проект единого соглашения для рассмотрения и утверждения лидерами ТОП-альянсов сервера 304.
              </p>

              {/* Primary Download CTA */}
              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
                <a
                  href={FULL_RULES_PDF_URL}
                  download={FULL_RULES_PDF_FILENAME}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 sm:px-6 py-3 text-sm sm:text-base font-bold text-slate-950 shadow-lg shadow-amber-500/15 hover:bg-amber-400 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <FileDown className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="sm:hidden">Скачать свод правил (PDF, 14 разд.)</span>
                  <span className="hidden sm:inline">Скачать полный свод правил (PDF, 14 разделов)</span>
                </a>
                <a
                  href="#bans"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-xl border border-slate-700 bg-[#1E293B] px-5 py-3 text-sm font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition-colors whitespace-nowrap"
                >
                  Перейти к запретам
                </a>
              </div>
            </div>

            {/* Main Principle Callout */}
            <aside className="lg:col-span-5 rounded-xl border border-amber-500/40 bg-[#1E293B] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <Scale className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Главный принцип</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-300">п. 1.1, 1.3, 14.5</span>
              </div>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-100">
                Все игроки и альянсы сервера 304 равны. Сила, ранг или место в рейтинге не дают права нарушать правила. Незнание правил не освобождает от ответственности.
              </p>
            </aside>
          </div>

          {/* Lolka Council Adoption & Chat Block (Top — directly under Hero title & PDF CTA) */}
          <div className="relative mt-8">
            <LolkaCouncilBlock id="council-top" compact />
          </div>

          {/* Compact Key Timers Bar */}
          <div className="relative mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="rounded-xl border border-slate-800 bg-[#1E293B]/70 px-4 py-3">
              <p className="text-[11px] text-slate-400">Ответ по грабежу</p>
              <p className="mt-1 font-mono text-sm font-bold text-blue-400 tabular-nums">24 часа</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#1E293B]/70 px-4 py-3">
              <p className="text-[11px] text-slate-400">Анонс дуэли за город</p>
              <p className="mt-1 font-mono text-sm font-bold text-amber-400 tabular-nums">за 2 часа</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#1E293B]/70 px-4 py-3">
              <p className="text-[11px] text-slate-400">Фиксация городов</p>
              <p className="mt-1 font-mono text-sm font-bold text-amber-400 tabular-nums">Пт 21:00</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#1E293B]/70 px-4 py-3">
              <p className="text-[11px] text-slate-400">Лимит разведки в день</p>
              <p className="mt-1 font-mono text-sm font-bold text-red-400 tabular-nums">до 3 раз</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#1E293B]/70 px-4 py-3">
              <p className="text-[11px] text-slate-400">Голосование и апелляция</p>
              <p className="mt-1 font-mono text-sm font-bold text-emerald-400 tabular-nums">24 часа</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#1E293B]/70 px-4 py-3">
              <p className="text-[11px] text-slate-400">Кворум Совета НАП-10</p>
              <p className="mt-1 font-mono text-sm font-bold text-white tabular-nums">6 из 10</p>
            </div>
          </div>

          {/* «Суть в 3 тезисах» */}
          <div className="relative mt-8 grid gap-4 md:grid-cols-3">
            {HERO_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-xl border border-slate-700/70 bg-[#1E293B]/90 p-5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-amber-400 tabular-nums">
                    {pillar.number}.
                  </span>
                  <span className="font-mono text-slate-400">{pillar.clauses}</span>
                </div>
                <h2 className="mt-2 font-sans text-base font-bold text-white">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Block 2: Red Zone — 5 Main Server Bans */}
        <section id="bans" className="py-10 sm:py-16 border-t border-slate-800/80">
          <div className="mb-6 sm:mb-8 max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-red-400">
              <Ban className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Красная зона · Строгие запреты</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              5 главных запретов сервера 304
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
              Базовые ограничения, которые действуют круглосуточно для всех игроков независимо от боевой мощи и членства в НАП-10.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-6">
            {RED_ZONE_BANS.map((ban, index) => {
              const Icon = BAN_ICONS[index] ?? Ban;
              const spanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <article
                  key={ban.id}
                  className={`${spanClass} flex flex-col justify-between rounded-xl border border-red-500/30 bg-[#1E293B] p-5 sm:p-6 hover:border-red-500/50 transition-colors`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/15 text-red-400 shrink-0">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-red-400 tabular-nums">
                        Запрет №{index + 1} · {ban.clauses}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white leading-snug">
                      {ban.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {ban.description}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      {ban.note}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Block 3: Conflict Algorithms (Robbery & 1v1 Duels) */}
        <ConflictAlgorithmsSection />

        {/* Block 4: Territories, City Grid & Level-1 City Duels */}
        <CityDistributionSection />

        {/* Block 5: Server Governance & Complaint Cabinet */}
        <section id="governance" className="py-10 sm:py-16 border-t border-slate-800/80">
          <div className="mb-6 sm:mb-8 max-w-3xl">
            <p className="font-mono text-xs font-medium tracking-wider text-amber-400">
              Управление и дипломатия · Разделы 2, 10, 11
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              Власть на сервере и подача жалоб
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
              Как принимаются общесерверные решения, какие полномочия есть у Короля и куда нести скриншоты при нарушении правил.
            </p>
          </div>

          <div className="grid gap-5 sm:gap-6 lg:grid-cols-3 items-stretch">
            {GOVERNANCE_CARDS.map((card, index) => {
              const Icon = GOVERNANCE_ICONS[index] ?? Users;
              const style = GOVERNANCE_ACCENT_STYLES[card.accent];

              return (
                <article
                  key={card.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-700/70 bg-[#1E293B] p-5 sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className={`flex items-center gap-2 text-xs font-semibold ${style.label}`}>
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{card.clauses}</span>
                      </div>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-white">{card.title}</h3>

                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      {card.highlights.map((stat) => (
                        <div
                          key={stat.label}
                          className={`rounded-lg border p-3 ${style.statBorder}`}
                        >
                          <p className="text-[11px] text-slate-400 leading-tight">{stat.label}</p>
                          <p className={`mt-1 font-mono text-xs sm:text-sm font-bold tabular-nums ${style.statValue}`}>
                            {stat.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300">
                      {card.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${style.bullet}`}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Block 6: Penalties Table & KOS System */}
        <PenaltiesSection />

        {/* Block 7: Footer, Full Document Download & Lolka Council Block (Bottom) */}
        <footer className="py-10 sm:py-16 border-t border-slate-800/80 space-y-5 sm:space-y-6">
          <div className="rounded-2xl border border-amber-500/40 bg-[#1E293B] p-5 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                  <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Официальный документ · 19 страниц</span>
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
                  Полная юридическая версия соглашения
                </h2>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-300">
                  Содержит все 14 разделов, подробный регламент голосований НАП, правила межсерверных событий (КВК), порядок работы Дипломатов и полный глоссарий терминов.
                </p>
              </div>

              <div className="shrink-0 w-full lg:w-auto">
                <a
                  href={FULL_RULES_PDF_URL}
                  download={FULL_RULES_PDF_FILENAME}
                  className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-amber-500 px-5 sm:px-6 py-3.5 text-sm sm:text-base font-bold text-slate-950 shadow-lg shadow-amber-500/15 hover:bg-amber-400 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <FileDown className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="sm:hidden">Скачать полный свод (PDF)</span>
                  <span className="hidden sm:inline">Скачать полный Единый свод правил сервера 304 (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          <LolkaCouncilBlock id="council-bottom" />

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-left">
            <p>Сервер 304 · Единый свод правил взаимодействия игроков и альянсов</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#bans" className="hover:text-slate-200 transition-colors">
                Запреты
              </a>
              <a href="#duels" className="hover:text-slate-200 transition-colors">
                Грабежи и Дуэли
              </a>
              <a href="#cities" className="hover:text-slate-200 transition-colors">
                Города
              </a>
              <a href="#governance" className="hover:text-slate-200 transition-colors">
                Власть и Жалобы
              </a>
              <a href="#penalties" className="hover:text-slate-200 transition-colors">
                Наказания
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
