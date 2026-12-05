import Header from "@/src/components/Header";
import PasteViewer from "@/src/components/PasteViewer";


export default async function PastePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-5xl px-5 py-10">
        <PasteViewer id={id} />
      </main>
    </div>
  );
}
