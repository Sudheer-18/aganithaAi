import Header from "@/src/components/Header";
import PasteEditor from "@/src/components/PasteEditor";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-4xl px-5 py-12">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Share text instantly</h1>
          <p className="mt-3 text-slate-600">Create a private share link with optional expiration controls.</p>
        </div>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <PasteEditor />
        </section>
      </main>
    </div>
  );
}
