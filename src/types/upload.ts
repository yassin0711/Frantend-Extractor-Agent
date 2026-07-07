export type UploadSlotId = "pdf1" | "pdf2";

export interface UploadedFile {
  id: string;
  file: File;
  name: string;
  sizeLabel: string;
}

export interface FileValidationError {
  slotId: UploadSlotId;
  message: string;
}
