"use client";

import { useState, type FormEvent } from "react";

const SUGGESTIONS = [
  "How many sick days do I get?",
  "What is the parental leave policy?",
  "Can I carry over unused vacation days?",
];

interface Props {
  readonly disabled: boolean;
  readonly onSubmit: (question: string) => void;
}

export function QuestionForm({ disabled, onSubmit }: Props) {
  const [value, setValue] = useState("");

  function submit(question: string) {
    const trimmed = question.trim();
    if (!trimmed || disabled) return;
    onSubmit(trimmed);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    submit(value);
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          maxLength={1000}
          placeholder="Ask a question about HR policies…"
          aria-label="Your question"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="rounded-lg bg-teal-700 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {disabled ? "Asking…" : "Ask"}
        </button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            disabled={disabled}
            onClick={() => {
              setValue(s);
              submit(s);
            }}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600 transition hover:border-teal-600 hover:text-teal-700 disabled:opacity-50"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
