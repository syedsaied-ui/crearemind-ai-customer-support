"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, Ticket as TicketIcon, X } from "lucide-react";
import { tickets as initialTickets } from "@/lib/mock-data";
import {
  EmptyState,
  PageHeading,
  SearchFilter,
  StatusBadge,
} from "@/components/ui";

type Ticket = (typeof initialTickets)[number];

export default function TicketsPage() {
  const [items, setItems] = useState<Ticket[]>(initialTickets);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [priority, setPriority] = useState("All priorities");
  const [selected, setSelected] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

  const rows = useMemo(() => {
    const search = query.toLowerCase().trim();

    return items.filter(
      (ticket) =>
        (ticket.id.toLowerCase().includes(search) ||
          ticket.subject.toLowerCase().includes(search) ||
          ticket.customer.toLowerCase().includes(search)) &&
        (status === "All statuses" || ticket.status === status) &&
        (priority === "All priorities" || ticket.priority === priority),
    );
  }, [items, query, status, priority]);

  const active = items.find((ticket) => ticket.id === selected);

  const hasFilters =
    query !== "" || status !== "All statuses" || priority !== "All priorities";

  function clearFilters() {
    setQuery("");
    setStatus("All statuses");
    setPriority("All priorities");
  }

  function updateStatus(id: string, next: Ticket["status"]) {
    setItems((previous) =>
      previous.map((ticket) =>
        ticket.id === id ? { ...ticket, status: next } : ticket,
      ),
    );

    setNotice(`${id} updated to ${next} in this local preview.`);
  }

  return (
    <>
      <PageHeading
        title="Ticket Management"
        subtitle="Track escalations, assign ownership and manage customer support requests."
        action={
          <button
            type="button"
            onClick={() =>
              setNotice(
                "Ticket creation will be enabled when the ticket API is connected.",
              )
            }
            className="primary-btn"
          >
            <TicketIcon size={15} />
            Create ticket
          </button>
        }
      />

      {/* Ticket statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Open tickets",
            value: items.filter((ticket) => ticket.status === "Open").length,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "In progress",
            value: items.filter((ticket) => ticket.status === "In progress")
              .length,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "High priority",
            value: items.filter(
              (ticket) =>
                ticket.priority === "High" && ticket.status !== "Resolved",
            ).length,
            color: "bg-rose-50 text-rose-600",
          },
        ].map((stat) => (
          <div key={stat.label} className="surface flex items-center gap-3 p-4">
            <div className={`rounded-xl p-3 ${stat.color}`}>
              <TicketIcon size={18} />
            </div>

            <div>
              <p className="text-xs text-slate-400">{stat.label}</p>
              <p className="mt-1 text-xl font-bold text-slate-800">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Notification */}
      {notice && (
        <div
          role="status"
          className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-xs text-indigo-800"
        >
          <p>{notice}</p>

          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
            className="shrink-0 font-semibold hover:text-indigo-950"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main content */}
      <div
        className={`mt-5 grid gap-5 ${
          active ? "xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,.8fr)]" : ""
        }`}
      >
        {/* Ticket list */}
        <section
          className={`surface overflow-hidden ${
            active ? "hidden xl:block" : ""
          }`}
        >
          <div className="flex flex-col gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="text-sm font-bold text-slate-800">All tickets</h2>
              <p className="mt-1 text-[11px] text-slate-400">
                Review and update customer support requests.
              </p>
            </div>

            <div className="flex flex-col gap-2 lg:flex-row">
              <SearchFilter
                value={query}
                onChange={setQuery}
                placeholder="Search tickets..."
              />

              <select
                aria-label="Filter tickets by status"
                className="field lg:w-37.5"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                {["All statuses", "Open", "In progress", "Resolved"].map(
                  (option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ),
                )}
              </select>

              <select
                aria-label="Filter tickets by priority"
                className="field lg:w-37.5"
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
              >
                {["All priorities", "High", "Medium", "Low"].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {hasFilters && (
              <div className="flex justify-end">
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

          {rows.length === 0 ? (
            <EmptyState
              title="No tickets found"
              description="Adjust the search term or filters to see more tickets."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-175 text-left">
                <thead>
                  <tr className="table-head bg-slate-50/70">
                    <th className="px-5 py-3">Ticket</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Priority</th>
                    <th className="px-4 py-3">Assignee</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {rows.map((ticket) => (
                    <tr
                      key={ticket.id}
                      className={`${
                        selected === ticket.id ? "bg-indigo-50/50" : ""
                      }`}
                    >
                      <td className="table-cell">
                        <button
                          type="button"
                          onClick={() => setSelected(ticket.id)}
                          aria-pressed={selected === ticket.id}
                          className="text-left"
                        >
                          <span className="font-semibold text-indigo-700 hover:text-indigo-900">
                            {ticket.id}
                          </span>
                          <span className="mt-1 block max-w-52.5 truncate text-[11px] text-slate-500">
                            {ticket.subject}
                          </span>
                        </button>
                      </td>

                      <td className="table-cell whitespace-nowrap text-slate-600">
                        {ticket.customer}
                      </td>

                      <td className="table-cell">
                        <span
                          className={`text-[11px] font-semibold ${
                            ticket.priority === "High"
                              ? "text-rose-600"
                              : ticket.priority === "Medium"
                                ? "text-amber-600"
                                : "text-slate-500"
                          }`}
                        >
                          {ticket.priority}
                        </span>
                      </td>

                      <td className="table-cell whitespace-nowrap text-slate-500">
                        {ticket.assignee}
                      </td>

                      <td className="table-cell">
                        <StatusBadge status={ticket.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400">
            Showing {rows.length} of {items.length} sample tickets
          </div>
        </section>

        {/* Ticket details */}
        {active && (
          <section className="surface h-fit p-5">
            <div className="mb-4 xl:hidden">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                <ArrowLeft size={15} />
                Back to tickets
              </button>
            </div>

            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-indigo-600">
                  {active.id}
                </p>

                <h2 className="mt-2 text-base font-bold leading-6 text-slate-800">
                  {active.subject}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close ticket details"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 space-y-4 border-y border-slate-100 py-4 text-xs">
              <div className="flex justify-between gap-3">
                <span className="text-slate-400">Customer</span>
                <span className="text-right font-semibold text-slate-700">
                  {active.customer}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-slate-400">Category</span>
                <span className="text-right font-semibold text-slate-700">
                  {active.category}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-slate-400">Priority</span>
                <span className="text-right font-semibold text-slate-700">
                  {active.priority}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-slate-400">Assignee</span>
                <span className="text-right font-semibold text-slate-700">
                  {active.assignee}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-slate-400">Created</span>
                <span className="text-right font-semibold text-slate-700">
                  {active.created}
                </span>
              </div>
            </div>

            <label
              htmlFor="ticket-status"
              className="mb-2 mt-4 block text-xs font-semibold text-slate-700"
            >
              Update ticket status
            </label>

            <select
              id="ticket-status"
              className="field"
              value={active.status}
              onChange={(event) =>
                updateStatus(active.id, event.target.value as Ticket["status"])
              }
            >
              {["Open", "In progress", "Resolved"].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            <p className="mt-3 text-[11px] leading-5 text-slate-400">
              Changes are local to this preview and are not persisted to a
              database.
            </p>
          </section>
        )}
      </div>
    </>
  );
}
