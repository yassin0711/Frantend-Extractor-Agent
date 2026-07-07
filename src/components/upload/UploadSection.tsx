import { UploadCard } from "@/components/upload/UploadCard";
import type { UploadedFile, UploadSlotId } from "@/types/upload";

interface UploadSlotConfig {
  id: UploadSlotId;
  title: string;
  description: string;
}

const SLOTS: UploadSlotConfig[] = [
  {
    id: "pdf1",
    title: "PDF Document #1",
    description: "The first source document for extraction.",
  },
  {
    id: "pdf2",
    title: "PDF Document #2",
    description: "The second source document for extraction.",
  },
];

interface UploadSectionProps {
  files: Record<UploadSlotId, UploadedFile | null>;
  fileErrors: Record<UploadSlotId, string | null>;
  disabled: boolean;
  onFileSelected: (slotId: UploadSlotId, file: File) => void;
  onRemove: (slotId: UploadSlotId) => void;
  onDismissError: (slotId: UploadSlotId) => void;
}

export function UploadSection({
  files,
  fileErrors,
  disabled,
  onFileSelected,
  onRemove,
  onDismissError,
}: UploadSectionProps) {
  return (
    <section
      aria-labelledby="upload-section-heading"
      className="grid gap-4 sm:grid-cols-2"
    >
      <h2 id="upload-section-heading" className="sr-only">
        Upload PDF documents
      </h2>
      {SLOTS.map((slot) => (
        <UploadCard
          key={slot.id}
          slotId={slot.id}
          title={slot.title}
          description={slot.description}
          file={files[slot.id]}
          error={fileErrors[slot.id]}
          disabled={disabled}
          onFileSelected={(file) => onFileSelected(slot.id, file)}
          onRemove={() => onRemove(slot.id)}
          onDismissError={() => onDismissError(slot.id)}
        />
      ))}
    </section>
  );
}
