"use client";

import { useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  FileText,
  Plus,
  RefreshCw,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";

import { documents as initialDocuments } from "@/lib/mock-data";
import {
  EmptyState,
  PageHeading,
  SearchFilter,
  StatusBadge,
} from "@/components/ui";

type Document = (typeof initialDocuments)[number];

const ALLOWED_EXTENSIONS = ["pdf", "doc", "docx", "txt", "md"];
const MAX_FILE_SIZE = 10 * 1024 * 1024;

export default function KnowledgePage() {
  const [items, setItems] = useState<Document[]>(initialDocuments);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [notice, setNotice] = useState("");
  const [noticeType, setNoticeType] = useState<"success" | "error">("success");

  const fileRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    return items.filter((document) => {
      const matchesSearch =
        document.name.toLowerCase().includes(searchTerm) ||
        document.id.toLowerCase().includes(searchTerm);

      const matchesStatus =
        status === "All statuses" || document.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [items, query, status]);

  const publishedCount = items.filter(
    (document) => document.status === "Published",
  ).length;

  const processingCount = items.filter(
    (document) => document.status === "Processing",
  ).length;

  function showNotice(message: string, type: "success" | "error" = "success") {
    setNotice(message);
    setNoticeType(type);
  }

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;

    const added: Document[] = [];
    const rejected: string[] = [];

    Array.from(files).forEach((file, index) => {
      const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

      if (!ALLOWED_EXTENSIONS.includes(extension)) {
        rejected.push(`${file.name}: unsupported file type`);
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        rejected.push(`${file.name}: exceeds the 10 MB limit`);
        return;
      }

      if (file.size === 0) {
        rejected.push(`${file.name}: file is empty`);
        return;
      }

      added.push({
        id: `DOC-${Date.now()}-${index}`,
        name: file.name,
        type: extension.toUpperCase(),
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        updated: "Just now",
        status: "Processing",
        chunks: 0,
      });
    });

    if (added.length > 0) {
      setItems((previous) => [...added, ...previous]);
    }

    if (added.length > 0 && rejected.length === 0) {
      showNotice(
        `${added.length} document(s) added to the local preview. Backend processing is not connected yet.`,
      );
    } else if (added.length > 0 && rejected.length > 0) {
      showNotice(
        `${added.length} file(s) added. ${rejected.length} file(s) were rejected: ${rejected.join("; ")}`,
        "error",
      );
    } else {
      showNotice(`No files were added. ${rejected.join("; ")}`, "error");
    }

    if (fileRef.current) {
      fileRef.current.value = "";
    }
  }

  function handleDelete(document: Document) {
    setItems((previous) => previous.filter((item) => item.id !== document.id));

    showNotice(`"${document.name}" removed from this local preview.`);
  }

  function clearFilters() {
    setQuery("");
    setStatus("All statuses");
  }

  return (
    <>
      <PageHeading
        title="Knowledge Base"
        subtitle="Manage the content your AI assistant uses to answer customer questions."
        action={
          <button
            type="button"
            className="primary-btn"
            onClick={() => fileRef.current?.click()}
          >
            <Plus size={16} />
            Upload documents
          </button>
        }
      />

      <input
        ref={fileRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.txt,.md"
        className="hidden"
        onChange={(event) => handleFiles(event.target.files)}
      />

      {notice && (
        <div
          role="status"
          className={`mb-5 flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
            noticeType === "success"
              ? "border-emerald-100 bg-emerald-50 text-emerald-800"
              : "border-rose-100 bg-rose-50 text-rose-800"
          }`}
        >
          <div className="flex items-start gap-2">
            {noticeType === "success" ? (
              <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
            ) : (
              <X size={16} className="mt-0.5 shrink-0" />
            )}

            <p className="leading-5">{notice}</p>
          </div>

          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss notification"
            className="shrink-0 rounded-md p-1 hover:bg-black/5"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="surface flex items-center gap-4 p-4 sm:p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <FileText size={20} />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">
              Total documents
            </p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-slate-800">
              {items.length}
            </p>
          </div>
        </div>

        <div className="surface flex items-center gap-4 p-4 sm:p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <BookOpen size={20} />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Published</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-slate-800">
              {publishedCount}
            </p>
          </div>
        </div>

        <div className="surface flex items-center gap-4 p-4 sm:p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <RefreshCw size={20} />
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Processing</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-slate-800">
              {processingCount}
            </p>
          </div>
        </div>
      </div>

      {/* Documents table */}
      <section className="surface mt-5 overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-800">All documents</h2>
            <p className="mt-1 text-xs text-slate-400">
              Upload and maintain approved knowledge sources.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
            <SearchFilter
              value={query}
              onChange={setQuery}
              placeholder="Search documents..."
            />

            <select
              aria-label="Filter documents by status"
              className="field sm:w-41.25"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              {["All statuses", "Published", "Processing", "Draft"].map(
                (option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ),
              )}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div>
            <EmptyState
              title="No documents found"
              description="Try changing your search or status filter, or upload a new document."
            />

            {(query || status !== "All statuses") && (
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
          <div className="overflow-x-auto">
            <table className="w-full min-w-190 text-left">
              <thead>
                <tr className="table-head bg-slate-50/70">
                  <th className="px-5 py-3">Document</th>
                  <th className="px-4 py-3">Document ID</th>
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Last updated</th>
                  <th className="px-4 py-3">Chunks</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((document) => (
                  <tr key={document.id}>
                    <td className="table-cell">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-500">
                          <FileText size={17} />
                        </div>

                        <div className="min-w-0">
                          <p className="max-w-55 truncate font-semibold text-slate-700">
                            {document.name}
                          </p>
                          <p className="mt-0.5 text-[10px] text-slate-400">
                            {document.type} file
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="table-cell font-mono text-[11px] text-slate-500">
                      {document.id}
                    </td>

                    <td className="table-cell whitespace-nowrap text-slate-500">
                      {document.size}
                    </td>

                    <td className="table-cell whitespace-nowrap text-slate-500">
                      {document.updated}
                    </td>

                    <td className="table-cell text-slate-500">
                      {document.chunks}
                    </td>

                    <td className="table-cell">
                      <StatusBadge status={document.status} />
                    </td>

                    <td className="table-cell">
                      <button
                        type="button"
                        title={`Remove ${document.name}`}
                        aria-label={`Remove ${document.name}`}
                        onClick={() => handleDelete(document)}
                        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-3 sm:px-5">
          <p className="text-[11px] text-slate-400">
            Showing {filtered.length} of {items.length} documents
          </p>

          <p className="text-[11px] text-slate-400">Local preview data</p>
        </div>
      </section>

      {/* Upload area */}
      <section className="mt-5 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/40 px-5 py-8 text-center sm:py-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
          <UploadCloud size={23} />
        </div>

        <h3 className="mt-4 text-sm font-bold text-slate-800">
          Add knowledge to your assistant
        </h3>

        <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-slate-500">
          Select documents to add to your knowledge base. Supported formats:
          PDF, DOC, DOCX, TXT and Markdown.
        </p>

        <p className="mt-2 text-[11px] text-slate-400">
          Maximum file size: 10 MB per file
        </p>

        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="secondary-btn mt-5"
        >
          <Plus size={15} />
          Choose files
        </button>
      </section>
    </>
  );
}
