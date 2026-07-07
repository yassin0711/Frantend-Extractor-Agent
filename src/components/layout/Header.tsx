import { Sparkles } from "lucide-react";

export function Header() {
  return (
    <header className="flex flex-col items-center gap-3 text-center">
      <div className="flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground">
        <Sparkles className="size-3.5" aria-hidden="true" />
        AI-Powered Document Intelligence
      </div>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        PDF Extractor Agent
      </h1>
      <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
        Upload two PDF documents and generate structured JSON using AI.
      </p>
    </header>
  );
}
