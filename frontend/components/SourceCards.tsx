import type { Source } from "@/lib/types";

export function SourceCards({ sources }: { readonly sources: readonly Source[] }) {
  if (sources.length === 0) return null;
  return (
    <section>
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Sources
      </h2>
      <ul className="grid gap-3 sm:grid-cols-3">
        {sources.map((s) => (
          <li key={s.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <span className="mb-2 inline-flex h-6 w-6 items-center justify-center rounded bg-teal-100 text-xs font-bold text-teal-800">
              {s.id}
            </span>
            <p className="text-sm font-semibold text-slate-900">{s.doc}</p>
            <p className="text-sm text-slate-600">{s.section}</p>
            <p className="mt-1 text-xs text-slate-400">Page {s.page}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
