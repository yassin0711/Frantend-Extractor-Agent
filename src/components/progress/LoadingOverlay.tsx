import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";

interface LoadingOverlayProps {
  active: boolean;
  label?: string;
  children: ReactNode;
}

export function LoadingOverlay({
  active,
  label = "Processing...",
  children,
}: LoadingOverlayProps) {
  return (
    <div className="relative">
      {children}
      {active && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-xl bg-background/70 backdrop-blur-sm">
          <Loader2
            className="size-6 animate-spin text-primary"
            aria-hidden="true"
          />
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      )}
    </div>
  );
}
