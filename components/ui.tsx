"use client";

import type { ElementType, ReactNode } from "react";
import { Search, FileText } from "lucide-react";

type PageHeadingProps = {
  title: string;
  subtitle: string;
  action?: ReactNode;
};

export function PageHeading({ title, subtitle, action }: PageHeadingProps) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">{subtitle}</p>
      </div>

      {action && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {action}
        </div>
      )}
    </div>
  );
}

type StatCardProps = {
  label: string;
  value: string;
  change: string;
  icon: ElementType;
  tint: string;
};

export function StatCard({
  label,
  value,
  change,
  icon: Icon,
  tint,
}: StatCardProps) {
  return (
    <div className="surface min-w-0 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{label}</p>

          <p className="mt-3 wrap-break-word text-2xl font-bold tracking-tight text-slate-800 sm:text-[27px]">
            {value}
          </p>
        </div>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tint}`}
        >
          <Icon size={19} aria-hidden="true" />
        </div>
      </div>

      <p className="mt-3 flex flex-wrap items-center gap-1 text-[11px] text-slate-400">
        <span className="font-semibold text-emerald-600">{change}</span>
        <span>vs. last 7 days</span>
      </p>
    </div>
  );
}

const statusStyles: Record<string, string> = {
  Published: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
  Processing: "bg-amber-50 text-amber-700 ring-amber-600/10",
  Draft: "bg-slate-100 text-slate-600 ring-slate-500/10",
  Resolved: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
  Open: "bg-blue-50 text-blue-700 ring-blue-600/10",
  "In progress": "bg-amber-50 text-amber-700 ring-amber-600/10",
  Escalated: "bg-rose-50 text-rose-700 ring-rose-600/10",
  "Needs review": "bg-violet-50 text-violet-700 ring-violet-600/10",
};

export function StatusBadge({ status }: { status: string }) {
  const style =
    statusStyles[status] ?? "bg-slate-100 text-slate-600 ring-slate-500/10";

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ${style}`}
    >
      {status}
    </span>
  );
}

type SearchFilterProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function SearchFilter({
  value,
  onChange,
  placeholder = "Search...",
}: SearchFilterProps) {
  return (
    <div className="relative min-w-0 flex-1">
      <Search
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="search"
        aria-label={placeholder}
        className="field pl-9"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

type EmptyStateProps = {
  title: string;
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="px-5 py-14 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <FileText size={21} aria-hidden="true" />
      </div>

      <p className="mt-4 text-sm font-semibold text-slate-700">{title}</p>

      <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-slate-400">
        {description}
      </p>
    </div>
  );
}

type SectionTitleProps = {
  title: string;
  detail?: string;
  action?: ReactNode;
};

export function SectionTitle({ title, detail, action }: SectionTitleProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="min-w-0">
        <h2 className="text-sm font-bold text-slate-800">{title}</h2>

        {detail && (
          <p className="mt-1 text-[11px] leading-5 text-slate-400">{detail}</p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
