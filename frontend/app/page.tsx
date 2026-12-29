"use client";

import { useRef, useState } from "react";
import { AnswerPanel } from "@/components/AnswerPanel";
import { Header } from "@/components/Header";
import { QuestionForm } from "@/components/QuestionForm";
import { SourceCards } from "@/components/SourceCards";
import { askQuestion } from "@/lib/ask";
import type { Source } from "@/lib/types";

interface Turn {
  readonly question: string;
  readonly answer: string;
  readonly sources: readonly Source[];
}

export default function Home() {
  const [turn, setTurn] = useState<Turn | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  async function handleAsk(question: string) {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setError(null);
    setStreaming(true);
    setTurn({ question, answer: "", sources: [] });

    await askQuestion(
      question,
      {
        onSources: (sources) => setTurn((t) => (t ? { ...t, sources } : t)),
        onText: (delta) => setTurn((t) => (t ? { ...t, answer: t.answer + delta } : t)),
        onDone: () => setStreaming(false),
        onError: (message) => {
          setError(message);
          setStreaming(false);
        },
      },
      controller.signal,
    );
    setStreaming(false);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-6 py-10">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            What would you like to know about our HR policies?
          </h1>
          <p className="mt-1 text-slate-600">
            Answers come only from Meridian Health policy documents, with sources.
          </p>
        </div>
        <QuestionForm disabled={streaming} onSubmit={handleAsk} />
        {error && (
          <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}
        {turn && (
          <>
            <AnswerPanel question={turn.question} answer={turn.answer} streaming={streaming} />
            <SourceCards sources={turn.sources} />
          </>
        )}
      </main>
      <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-400">
        © Meridian Health · Internal use only
      </footer>
    </div>
  );
}
