export interface Source {
  readonly id: number;
  readonly doc: string;
  readonly section: string;
  readonly page: number;
}

export interface AskCallbacks {
  onSources: (sources: readonly Source[]) => void;
  onText: (delta: string) => void;
  onDone: () => void;
  onError: (message: string) => void;
}
