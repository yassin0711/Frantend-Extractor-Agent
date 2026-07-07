export const MAX_FILE_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB
export const ACCEPTED_MIME_TYPE = "application/pdf";

export interface FileValidationResult {
  valid: boolean;
  errorMessage?: string;
}

export function validatePdfFile(file: File): FileValidationResult {
  const isPdfMimeType = file.type === ACCEPTED_MIME_TYPE;
  const isPdfExtension = file.name.toLowerCase().endsWith(".pdf");

  if (!isPdfMimeType && !isPdfExtension) {
    return {
      valid: false,
      errorMessage: `"${file.name}" is not a PDF file. Only PDF documents are accepted.`,
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      errorMessage: `"${file.name}" exceeds the 100 MB size limit.`,
    };
  }

  if (file.size === 0) {
    return {
      valid: false,
      errorMessage: `"${file.name}" appears to be empty.`,
    };
  }

  return { valid: true };
}
