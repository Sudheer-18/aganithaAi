"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { getPaste } from "@/src/services/api";
import type { PasteView } from "@/src/types/paste";
import CopyButton from "./CopyButton";
import LoadingSpinner from "./LoadingSpinner";

export default function PasteViewer({ id }: { id: string }) {
  const [paste, setPaste] = useState<PasteView | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getPaste(id)
      .then((data) => active && setPaste(data))
      .catch((caught) => {
        if (!active) return;
        if (axios.isAxiosError(caught)) {
          if (!caught.response) setError("Network error: the server is unavailable");
          else setError(caught.response.data?.message || "Paste is unavailable");
        } else {
          setError("Paste is unavailable");
        }
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [id]);

  if (loading) {
    return (
      <div className="grid min-h-64 place-items-center rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center gap-3 text-slate-600"><LoadingSpinner /><span className="[&>span]:border-slate-300 [&>span]:border-t-indigo-600">Loading paste...</span></div>
      </div>
    );
  }

  if (error || !paste) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <h1 className="text-xl font-semibold text-red-900">{error}</h1>
        <p className="mt-2 text-sm text-red-700">The paste may not exist or may no longer be available.</p>
        <Link href="/" className="mt-5 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Back to Home</Link>
      </div>
    );
  }

  const expiresLabel = paste.expiresAt
    ? new Date(paste.expiresAt).toLocaleString()
    : "Never";

  return (
    <div className="space-y-5">
      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-600 sm:grid-cols-2 lg:grid-cols-4">
          <p><span className="block text-xs font-semibold uppercase text-slate-400">Created</span>{new Date(paste.createdAt).toLocaleString()}</p>
          <p><span className="block text-xs font-semibold uppercase text-slate-400">Views</span>{paste.viewCount}{paste.maxViews ? ` / ${paste.maxViews}` : " (Unlimited)"}</p>
          <p><span className="block text-xs font-semibold uppercase text-slate-400">Remaining</span>{paste.remainingViews === null ? "Unlimited" : paste.remainingViews}</p>
          <p><span className="block text-xs font-semibold uppercase text-slate-400">Expires</span>{expiresLabel}</p>
        </div>
        <pre className="min-h-80 whitespace-pre-wrap break-words p-5 font-mono text-sm leading-6 text-slate-900">{paste.content}</pre>
      </article>
      <div className="flex flex-wrap gap-3">
        <CopyButton text={paste.content} label="Copy Content" />
        <Link href="/" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Back to Home</Link>
      </div>
    </div>
  );
}
