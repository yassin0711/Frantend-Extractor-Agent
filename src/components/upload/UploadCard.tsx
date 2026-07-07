import { AlertTriangle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileCard } from "@/components/upload/FileCard";
import { UploadZone } from "@/components/upload/UploadZone";
import type { UploadedFile, UploadSlotId } from "@/types/upload";

interface UploadCardProps {
  slotId: UploadSlotId;
  title: string;
  description: string;
  file: UploadedFile | null;
  error: string | null;
  disabled?: boolean;
  onFileSelected: (file: File) => void;
  onRemove: () => void;
  onDismissError: () => void;
}

export function UploadCard({
  slotId,
  title,
  description,
  file,
  error,
  disabled,
  onFileSelected,
  onRemove,
  onDismissError,
}: UploadCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {file ? (
          <FileCard
            file={file}
            disabled={disabled}
            onRemove={onRemove}
            onReplace={onFileSelected}
          />
        ) : (
          <UploadZone
            label={title}
            description="Drag & drop a PDF here, or click to browse (max 100 MB)"
            disabled={disabled}
            onFileSelected={onFileSelected}
          />
        )}

        {error && (
          <Alert variant="destructive" id={`${slotId}-error`}>
            <AlertTriangle aria-hidden="true" />
            <AlertTitle>Upload error</AlertTitle>
            <AlertDescription>
              <p>{error}</p>
              <button
                type="button"
                onClick={onDismissError}
                className="text-xs underline underline-offset-2 hover:text-foreground"
              >
                Dismiss
              </button>
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
