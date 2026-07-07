import { useRef } from "react";
import { FileText, RefreshCw, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { UploadedFile } from "@/types/upload";

interface FileCardProps {
  file: UploadedFile;
  disabled?: boolean;
  onRemove: () => void;
  onReplace: (file: File) => void;
}

export function FileCard({
  file,
  disabled,
  onRemove,
  onReplace,
}: FileCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary">
        <FileText
          className="size-5 text-muted-foreground"
          aria-hidden="true"
        />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium" title={file.name}>
          {file.name}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {file.sizeLabel}
          </span>
          <Badge variant="success">Uploaded</Badge>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(event) => {
            const selected = event.target.files?.[0];
            if (selected) onReplace(selected);
            event.target.value = "";
          }}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
          aria-label={`Replace ${file.name}`}
        >
          <RefreshCw className="size-4" aria-hidden="true" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          disabled={disabled}
          onClick={onRemove}
          aria-label={`Remove ${file.name}`}
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
