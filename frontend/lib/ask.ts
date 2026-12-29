import { fetchEventSource } from "@microsoft/fetch-event-source";
import type { AskCallbacks, Source } from "./types";

const ASK_URL = "/api/ask";

class FatalError extends Error {}

/** POST the question and dispatch the SSE events defined in API_CONTRACT.md. */
export async function askQuestion(
  question: string,
  callbacks: AskCallbacks,
  signal: AbortSignal,
): Promise<void> {
  try {
    await fetchEventSource(ASK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
      signal,
      openWhenHidden: true,
      async onopen(res) {
        if (!res.ok) throw new FatalError(`Request failed (${res.status})`);
      },
      onmessage(ev) {
        const data = ev.data ? JSON.parse(ev.data) : {};
        if (ev.event === "sources") callbacks.onSources(data.sources as Source[]);
        else if (ev.event === "text") callbacks.onText(data.delta as string);
        else if (ev.event === "done") callbacks.onDone();
      },
      onerror(err) {
        throw err; // do not auto-retry a failed question
      },
    });
  } catch (err) {
    if (signal.aborted) return;
    callbacks.onError(
      err instanceof FatalError
        ? err.message
        : "Could not reach the HR policy service. Please try again.",
    );
  }
}
