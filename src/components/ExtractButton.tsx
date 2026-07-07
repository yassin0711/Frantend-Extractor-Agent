import { Loader2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ExtractButtonProps {
  disabled: boolean;
  isExtracting: boolean;
  onClick: () => void;
}

export function ExtractButton({
  disabled,
  isExtracting,
  onClick,
}: ExtractButtonProps) {
  return (
    <Button
      type="button"
      size="lg"
      disabled={disabled}
      onClick={onClick}
      className="w-full sm:w-auto"
    >
      {isExtracting ? (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          Extracting...
        </>
      ) : (
        <>
          <Sparkles className="size-4" aria-hidden="true" />
          Extract JSON
        </>
      )}
    </Button>
  );
}
