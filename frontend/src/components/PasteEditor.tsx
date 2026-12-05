"use client";

import { useState } from "react";
import { toast, Toaster } from "sonner";
import { createPaste } from "@/src/services/api";
import ExpirationSelector from "./ExpirationSelector";
import ViewLimitSelector from "./ViewLimitSelector";
import LoadingSpinner from "./LoadingSpinner";
import CopyButton from "./CopyButton";

export default function PasteEditor() {
  const [content, setContent] = useState("");
  const [expiresIn, setExpiresIn] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [loading, setLoading] = useState(false);
  const [createdUrl, setCreatedUrl] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!content.trim()) {
      toast.error("Paste content cannot be empty");
      return;
    }
    setLoading(true);
    try {
      const result = await createPaste({
        content,
        ...(expiresIn ? { expiresIn: Number(expiresIn) } : {}),
        ...(maxViews ? { maxViews: Number(maxViews) } : {}),
      });
      setCreatedUrl(result.url);
      toast.success("Paste created");
    } catch (error) {
      const message = error && typeof error === "object" && "response" in error
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
        : undefined;
      toast.error(message || "Unable to create paste");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setContent("");
    setExpiresIn("");
    setMaxViews("");
    setCreatedUrl("");
  }

  if (createdUrl) {
    return (
      <div className="space-y-6">
        <Toaster richColors position="top-right" />
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <p className="mb-2 text-sm font-medium text-emerald-700">Your paste is ready</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input readOnly value={createdUrl} className="h-11 min-w-0 flex-1 rounded-lg border border-emerald-200 bg-white px-3 text-sm text-slate-700" />
            <CopyButton text={createdUrl} label="Copy Link" />
          </div>
        </div>
        <button type="button" onClick={reset} className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          Create Another Paste
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Toaster richColors position="top-right" />
      <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        maxLength={102400}
        placeholder="Paste or type your text here..."
        className="min-h-72 w-full resize-y rounded-xl border border-slate-300 bg-white p-4 font-mono text-sm leading-6 text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <ExpirationSelector value={expiresIn} onChange={setExpiresIn} />
        <ViewLimitSelector value={maxViews} onChange={setMaxViews} />
      </div>
      <button disabled={loading} type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
        {loading && <LoadingSpinner />}
        {loading ? "Creating..." : "Create Paste"}
      </button>
    </form>
  );
}
