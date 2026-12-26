"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Bot,
  BookOpen,
  ExternalLink,
  MessageSquare,
  UserRound,
} from "lucide-react";

import { conversations } from "@/lib/mock-data";
import {
  EmptyState,
  PageHeading,
  SearchFilter,
  StatusBadge,
} from "@/components/ui";

export default function ConversationsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All statuses");
  const [selected, setSelected] = useState<string | null>(null);

  const rows = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    return conversations.filter((conversation) => {
      const matchesSearch =
        conversation.customer.toLowerCase().includes(searchTerm) ||
        conversation.topic.toLowerCase().includes(searchTerm) ||
        conversation.id.toLowerCase().includes(searchTerm);

      const matchesStatus =
        filter === "All statuses" || conversation.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [query, filter]);

  // Only show details if the selected conversation matches the current filters.
  const active = rows.find((conversation) => conversation.id === selected);

  function clearFilters() {
    setQuery("");
    setFilter("All statuses");
  }

  return (
    <>
      <PageHeading
        title="Conversation Review"
        subtitle="Inspect customer conversations, AI responses, citations and escalations."
      />

      <div
        className={`grid gap-5 ${
          active
            ? "xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            : "grid-cols-1"
        }`}
      >
        {/* Conversation list */}
        <section
          className={`surface min-w-0 overflow-hidden ${
            active ? "hidden xl:block" : ""
          }`}
        >
          <div className="border-b border-slate-100 p-4 sm:p-5">
            <div className="mb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-slate-800">
                  All conversations
                </h2>

                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold text-indigo-600">
                  {rows.length} results
                </span>
              </div>

              <p className="mt-1 text-xs text-slate-400">
                Review and inspect customer interactions.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <SearchFilter
                value={query}
                onChange={setQuery}
                placeholder="Search customer or topic..."
              />

              <select
                aria-label="Filter conversations by status"
                className="field 4"
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                {[
                  "All statuses",
                  "Open",
                  "Escalated",
                  "Resolved",
                  "Needs review",
                ].map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {rows.length === 0 ? (
            <div>
              <EmptyState
                title="No conversations found"
                description="Try another customer name, topic or status."
              />

              {(query || filter !== "All statuses") && (
                <div className="pb-8 text-center">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {rows.map((conversation) => {
                const isSelected = selected === conversation.id;

                return (
                  <button
                    key={conversation.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelected(conversation.id)}
                    className={`w-full p-4 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 ${
                      isSelected ? "bg-indigo-50/70" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                        {conversation.initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="truncate text-xs font-semibold text-slate-800">
                            {conversation.customer}
                          </p>

                          <span className="whitespace-nowrap text-[10px] text-slate-400">
                            {conversation.time}
                          </span>
                        </div>

                        <p className="mt-1 truncate text-xs text-slate-500">
                          {conversation.topic}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <StatusBadge status={conversation.status} />

                          <span className="text-[10px] text-slate-400">
                            {conversation.id} · {conversation.messages} messages
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          <div className="border-t border-slate-100 px-4 py-3 sm:px-5">
            <p className="text-[11px] text-slate-400">
              Showing {rows.length} of {conversations.length} conversations
            </p>
          </div>
        </section>

        {/* Conversation details */}
        {active && (
          <section className="surface min-w-0 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 sm:p-5">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 xl:hidden"
                >
                  <ArrowLeft size={14} />
                  Back to conversations
                </button>

                <h2 className="truncate text-sm font-bold text-slate-800">
                  {active.customer}
                </h2>

                <p className="mt-1 text-[11px] text-slate-400">
                  {active.id} · {active.channel}
                </p>
              </div>

              <StatusBadge status={active.status} />
            </div>

            <div className="space-y-5 bg-slate-50/60 p-4 sm:p-5">
              {/* Customer message */}
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm">
                  <UserRound size={16} />
                </div>

                <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-100 bg-white p-3 sm:max-w-[80%]">
                  <p className="mb-1.5 text-[10px] font-bold text-slate-500">
                    {active.customer}
                  </p>

                  <p className="text-xs leading-6 text-slate-700">
                    {active.topic}
                  </p>

                  <p className="mt-2 text-[10px] text-slate-400">
                    Customer message · {active.time}
                  </p>
                </div>
              </div>

              {/* AI response */}
              <div className="flex items-start justify-end gap-3">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-indigo-600 p-3 text-white sm:max-w-[80%]">
                  <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold text-indigo-100">
                    <Bot size={13} />
                    CREAREMIND AI
                  </div>

                  <p className="text-xs leading-6">
                    I can help with that. Based on the information available in
                    our knowledge base, here are the relevant details. If you
                    need further assistance, I can connect you with our support
                    team.
                  </p>

                  <p className="mt-3 text-[10px] text-indigo-200">
                    AI response · Sample content
                  </p>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <Bot size={16} />
                </div>
              </div>

              {/* Retrieved knowledge source */}
              <div className="rounded-xl border border-indigo-100 bg-white p-4">
                <div className="flex items-center gap-2">
                  <BookOpen size={15} className="text-indigo-500" />

                  <h3 className="text-xs font-bold text-slate-700">
                    Retrieved knowledge source
                  </h3>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-indigo-700">
                      Returns & Refund Policy
                    </p>

                    <p className="mt-1 text-[10px] text-slate-400">
                      DOC-1047 · Relevant passage
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled
                    title="Source navigation will be connected to the backend"
                    aria-label="Source navigation not available in preview"
                    className="shrink-0 rounded-lg p-2 text-slate-300"
                  >
                    <ExternalLink size={15} />
                  </button>
                </div>

                <p className="mt-3 text-[11px] leading-5 text-slate-500">
                  Source preview is sample content. Connect the citations API to
                  display verified source passages.
                </p>
              </div>

              {/* Review notice */}
              <div className="rounded-xl border border-amber-100 bg-amber-50 p-3">
                <div className="flex items-start gap-2">
                  <MessageSquare
                    size={14}
                    className="mt-0.5 shrink-0 text-amber-600"
                  />

                  <div>
                    <p className="text-[11px] font-semibold text-amber-800">
                      Demo conversation
                    </p>

                    <p className="mt-1 text-[11px] leading-5 text-amber-700">
                      This is a demonstration record. Actual message history and
                      source citations will come from the backend API.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>

      {!active && (
        <div className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] text-slate-400">
          <MessageSquare size={13} />
          Select a conversation to review its message details.
        </div>
      )}
    </>
  );
}
