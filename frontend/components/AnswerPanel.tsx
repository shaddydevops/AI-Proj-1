import { Fragment } from "react";

interface Props {
  readonly question: string;
  readonly answer: string;
  readonly streaming: boolean;
}

/** Renders **bold** and [n] citation markers; keeps paragraphs. */
function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\[\d+\])/g).map((part, i) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^\[\d+\]$/.test(part))
      return (
        <sup key={i} className="mx-0.5 rounded bg-teal-100 px-1 text-xs font-semibold text-teal-800">
          {part.slice(1, -1)}
        </sup>
      );
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function AnswerPanel({ question, answer, streaming }: Props) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">You asked</p>
      <p className="mb-4 text-lg font-semibold text-slate-900">{question}</p>
      <div className="space-y-3 leading-relaxed text-slate-800" aria-live="polite">
        {answer
          ? answer.split("\n\n").map((p, i) => <p key={i}>{renderInline(p)}</p>)
          : streaming && <p className="text-slate-400">Searching the policies…</p>}
        {streaming && answer && (
          <span className="inline-block h-4 w-1.5 animate-pulse bg-teal-600 align-middle" />
        )}
      </div>
    </section>
  );
}
