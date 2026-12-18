import { ArrowUpRight, FileDown, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  ALL_SEARCHABLE_RULES,
  FULL_RULES_PDF_FILENAME,
  FULL_RULES_PDF_URL,
  type RuleSearchItem,
} from '../data/rulesData';

interface StickyNavProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const NAV_LINKS = [
  { href: '#bans', label: 'Запреты' },
  { href: '#duels', label: 'Грабежи и Дуэли' },
  { href: '#cities', label: 'Города и Плитки' },
  { href: '#governance', label: 'Власть и Жалобы' },
  { href: '#penalties', label: 'Наказания' },
];

const ACCENT_DOT_TEXT: Record<RuleSearchItem['accent'], string> = {
  red: 'text-red-400',
  amber: 'text-amber-400',
  emerald: 'text-emerald-400',
  blue: 'text-blue-400',
};

export function StickyNav({ searchQuery, onSearchChange }: StickyNavProps) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  useEffect(() => {
    if (mobileSearchOpen) {
      mobileInputRef.current?.focus();
    }
  }, [mobileSearchOpen]);

  const matchingRules = normalizedQuery
    ? ALL_SEARCHABLE_RULES.filter((item) => {
        const haystack = [
          item.title,
          item.summary,
          item.clauses,
          item.sectionLabel,
          ...item.keywords,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(normalizedQuery);
      })
    : [];

  const handleCloseSearch = () => {
    onSearchChange('');
    setMobileSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/90 bg-[#0F172A]/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Main single-row bar */}
        <div className="flex h-14 items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-wide text-white whitespace-nowrap shrink-0 hover:text-amber-400 transition-colors py-2"
          >
            Сервер 304
          </a>

          {/* Zone 2: 5 anchor links on desktop */}
          <nav
            aria-label="Разделы правил"
            className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 text-slate-300 hover:text-amber-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Search + PDF download CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 justify-end min-w-0">
            {/* Desktop / Tablet inline search */}
            <div className="relative hidden sm:block sm:w-56">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Поиск по правилам..."
                aria-label="Поиск по ключевым словам в правилах"
                className="h-10 w-full rounded-lg border border-slate-700/80 bg-[#1E293B] pl-8 pr-8 text-sm text-slate-100 placeholder:text-slate-400 focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/25"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Очистить поиск"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-1.5 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Mobile 44x44 search trigger */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-expanded={mobileSearchOpen}
              aria-label={mobileSearchOpen ? 'Скрыть поиск' : 'Открыть поиск по правилам'}
              className={`sm:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors cursor-pointer shrink-0 ${
                mobileSearchOpen || searchQuery
                  ? 'border-amber-500/70 bg-amber-500/15 text-amber-300'
                  : 'border-slate-700/80 bg-[#1E293B] text-slate-200 hover:text-white'
              }`}
            >
              {mobileSearchOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Search className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={FULL_RULES_PDF_URL}
              download={FULL_RULES_PDF_FILENAME}
              className="inline-flex h-11 sm:h-10 items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Свод PDF</span>
              <span className="sm:hidden">PDF</span>
            </a>
          </div>
        </div>

        {/* Mobile expandable search row */}
        {mobileSearchOpen && (
          <div className="sm:hidden border-t border-slate-800/70 py-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                ref={mobileInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Поиск: караван, плитка, KOS, суббота..."
                aria-label="Поиск по ключевым словам в правилах"
                className="h-11 w-full rounded-lg border border-slate-700/80 bg-[#1E293B] pl-9 pr-11 text-base text-slate-100 placeholder:text-slate-400 focus:border-amber-500/70 focus:outline-none focus:ring-2 focus:ring-amber-500/25"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Очистить поиск"
                  className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile/tablet horizontal quick-jump strip with comfortable 40px tap height */}
        <nav
          aria-label="Быстрые разделы"
          className="flex lg:hidden items-center gap-2 overflow-x-auto border-t border-slate-800/70 py-1.5 text-xs font-medium text-slate-300 no-scrollbar"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[36px] items-center rounded-md px-2.5 whitespace-nowrap shrink-0 hover:bg-slate-800/70 hover:text-amber-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Live Search Results Panel */}
      {normalizedQuery && (
        <div className="border-t border-slate-800 bg-[#0F172A] shadow-2xl">
          <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-300">
                Найдено совпадений:{' '}
                <span className="font-mono font-semibold text-amber-400 tabular-nums">
                  {matchingRules.length}
                </span>{' '}
                по запросу «{searchQuery.trim()}»
              </p>
              <button
                type="button"
                onClick={handleCloseSearch}
                className="min-h-[36px] px-2 text-xs font-medium text-slate-400 hover:text-white cursor-pointer whitespace-nowrap"
              >
                Закрыть поиск
              </button>
            </div>

            {matchingRules.length > 0 ? (
              <div className="grid max-h-[55vh] gap-3 overflow-y-auto pr-1 md:grid-cols-2">
                {matchingRules.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-700/70 bg-[#1E293B] p-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className={`font-semibold ${ACCENT_DOT_TEXT[item.accent]}`}>
                          {item.sectionLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-300">{item.clauses}</span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.summary}</p>
                    </div>

                    <div className="flex items-center justify-end pt-1">
                      <a
                        href={`#${item.sectionId}`}
                        onClick={handleCloseSearch}
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 whitespace-nowrap"
                      >
                        <span>Перейти к разделу</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#1E293B]/70 p-4">
                <p className="text-sm text-slate-300">
                  По запросу «{searchQuery.trim()}» ничего не найдено. Попробуйте слова: «караван», «плитка», «суббота», «KOS», «24», «король» или «дипломат».
                </p>
                <button
                  type="button"
                  onClick={handleCloseSearch}
                  className="min-h-[40px] rounded-lg border border-slate-600 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Сбросить фильтр
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
