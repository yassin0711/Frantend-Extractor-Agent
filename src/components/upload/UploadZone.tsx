import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import type { FileRejection } from "react-dropzone";
import { UploadCloud } from "lucide-react";

import { cn } from "@/lib/utils";

interface UploadZoneProps {
  label: string;
  description: string;
  disabled?: boolean;
  onFileSelected: (file: File) => void;
}

export function UploadZone({
  label,
  description,
  disabled,
  onFileSelected,
}: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[], fileRejections: FileRejection[]) => {
      const file = acceptedFiles[0] ?? fileRejections[0]?.file;
      if (file) onFileSelected(file);
    },
    [onFileSelected],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    disabled,
    multiple: false,
    accept: { "application/pdf": [".pdf"] },
  });

  return (
    <div
      {...getRootProps()}
      role="button"
      tabIndex={0}
      aria-label={`Upload ${label}`}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border px-6 py-10 text-center transition-colors duration-200 hover:border-primary/50 hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isDragActive && "border-primary bg-accent/60",
        disabled && "pointer-events-none opacity-50",
      )}
    >
      <input {...getInputProps()} aria-label={`${label} file input`} />
      <div className="flex size-12 items-center justify-center rounded-full bg-secondary">
        <UploadCloud
          className="size-6 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
