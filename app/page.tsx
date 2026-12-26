"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  BookOpen,
  Clock3,
  MessageSquare,
  Plus,
  Ticket,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  PageHeading,
  SectionTitle,
  StatCard,
  StatusBadge,
} from "@/components/ui";
import { conversations, tickets } from "@/lib/mock-data";

export default function OverviewPage() {
  return (
    <>
      <PageHeading
        title="Good afternoon, Admin"
        subtitle="Here's what's happening across your customer support workspace today."
        action={
          <Link
            href="/knowledge"
            className="primary-btn w-full justify-center sm:w-auto"
          >
            <Plus size={16} />
            New document
          </Link>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total conversations"
          value="1,284"
          change="+12.8%"
          icon={MessageSquare}
          tint="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          label="AI resolution rate"
          value="78.4%"
          change="+4.2%"
          icon={Bot}
          tint="bg-violet-50 text-violet-600"
        />
        <StatCard
          label="Open tickets"
          value="24"
          change="-8.1%"
          icon={Ticket}
          tint="bg-amber-50 text-amber-600"
        />
        <StatCard
          label="Knowledge documents"
          value="86"
          change="+6.5%"
          icon={BookOpen}
          tint="bg-emerald-50 text-emerald-600"
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <section className="surface p-5">
          <SectionTitle
            title="Conversation activity"
            detail="Support conversations over the last 7 days"
            action={<button className="secondary-btn">Last 7 days</button>}
          />
          <div className="mt-6 flex h-52.5 items-end gap-3 border-b border-slate-100 px-1 pb-2">
            {[48, 66, 55, 82, 62, 92, 74].map((height, i) => (
              <div
                key={i}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <div
                  className="flex w-full max-w-8.5 items-end rounded-t-md bg-indigo-100"
                  style={{ height: `${height}%` }}
                >
                  <div
                    className="w-full rounded-t-md bg-indigo-500"
                    style={{ height: `${Math.max(28, height - 20)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-5 text-[11px] text-slate-500">
            <span className="flex items-center gap-2">
              <i className="h-2 w-2 rounded-full bg-indigo-500" /> Conversations
            </span>
            <span className="flex items-center gap-2">
              <i className="h-2 w-2 rounded-full bg-indigo-100" /> Previous
              period
            </span>
          </div>
        </section>
        <section className="surface p-5">
          <SectionTitle
            title="AI performance"
            detail="Automated support overview"
          />
          <div className="mt-6 flex items-center gap-5">
            <div
              className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full"
              style={{
                background:
                  "conic-gradient(#4f46e5 0 78.4%, #e9eaf4 78.4% 100%)",
              }}
            >
              <div className="flex h-23.5 w-23.5 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-2xl font-bold text-slate-800">78.4%</span>
                <span className="text-[10px] text-slate-400">
                  Resolved by AI
                </span>
              </div>
            </div>
            <div className="space-y-4 text-xs">
              <div>
                <p className="font-semibold text-slate-700">1,008</p>
                <p className="mt-0.5 text-slate-400">Resolved automatically</p>
              </div>
              <div>
                <p className="font-semibold text-slate-700">276</p>
                <p className="mt-0.5 text-slate-400">Needed human support</p>
              </div>
            </div>
          </div>
          <div className="mt-6 rounded-xl bg-indigo-50 p-3 text-xs leading-5 text-indigo-800">
            <TrendingUp size={15} className="mb-1 inline mr-2" />
            AI resolution improved by 4.2% compared with the previous period.
          </div>
        </section>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_1fr]">
        <section className="surface overflow-hidden">
          <div className="p-5">
            <SectionTitle
              title="Recent conversations"
              detail="Latest customer interactions"
              action={
                <Link
                  href="/conversations"
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  View all <ArrowUpRight size={13} className="inline" />
                </Link>
              }
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-142.5 text-left">
              <thead>
                <tr className="table-head bg-slate-50/70">
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-4 py-3">Topic</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Time</th>
                </tr>
              </thead>
              <tbody>
                {conversations.slice(0, 4).map((c) => (
                  <tr key={c.id}>
                    <td className="table-cell">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-[10px] font-bold text-indigo-700">
                          {c.initials}
                        </div>
                        <span className="whitespace-nowrap font-semibold text-slate-700">
                          {c.customer}
                        </span>
                      </div>
                    </td>
                    <td className="table-cell max-w-47.5 truncate text-slate-500">
                      {c.topic}
                    </td>
                    <td className="table-cell">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="table-cell whitespace-nowrap text-slate-400">
                      {c.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="surface p-5">
          <SectionTitle
            title="Priority tickets"
            detail="Tickets that may need attention"
            action={
              <Link
                href="/tickets"
                className="text-xs font-semibold text-indigo-600"
              >
                View all
              </Link>
            }
          />
          <div className="mt-4 space-y-4">
            {tickets.slice(0, 4).map((t) => (
              <div
                key={t.id}
                className="flex items-start gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0"
              >
                <div className="mt-0.5 rounded-lg bg-amber-50 p-2 text-amber-600">
                  <Ticket size={15} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-700">
                      {t.id}
                    </p>
                    <span
                      className={`text-[10px] font-semibold ${t.priority === "High" ? "text-rose-600" : "text-amber-600"}`}
                    >
                      {t.priority} priority
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {t.subject}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Knowledge coverage",
            value: "86 documents",
            desc: "Across 8 categories",
            icon: BookOpen,
          },
          {
            label: "Average response time",
            value: "1.8 seconds",
            desc: "AI assistant response",
            icon: Clock3,
          },
          {
            label: "Customer satisfaction",
            value: "94.6%",
            desc: "Positive conversation feedback",
            icon: Users,
          },
        ].map((item) => (
          <div key={item.label} className="surface flex items-center gap-3 p-4">
            <div className="rounded-xl bg-slate-100 p-3 text-slate-600">
              <item.icon size={18} />
            </div>
            <div>
              <p className="text-[11px] text-slate-400">{item.label}</p>
              <p className="mt-1 text-sm font-bold text-slate-800">
                {item.value}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
