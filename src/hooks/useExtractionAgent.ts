import { useCallback, useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { extract } from "@/services/api";
import { getFriendlyErrorMessage } from "@/services/errors";
import type {
  ExtractionProgressEvent,
  ExtractionResult,
  ExtractionStage,
  LogEntry,
  LogStatus,
} from "@/types/extraction";
import type { UploadedFile, UploadSlotId } from "@/types/upload";
import { formatBytes } from "@/utils/formatBytes";
import { validatePdfFile } from "@/utils/validateFile";

const SLOT_LABELS: Record<UploadSlotId, string> = {
  pdf1: "PDF 1",
  pdf2: "PDF 2",
};

export interface UseExtractionAgentResult {
  files: Record<UploadSlotId, UploadedFile | null>;
  fileErrors: Record<UploadSlotId, string | null>;
  logs: LogEntry[];
  stage: ExtractionStage;
  progress: number;
  result: ExtractionResult | null;
  errorMessage: string | null;
  isExtracting: boolean;
  canExtract: boolean;
  setFileForSlot: (slotId: UploadSlotId, file: File) => void;
  removeFile: (slotId: UploadSlotId) => void;
  dismissFileError: (slotId: UploadSlotId) => void;
  runExtraction: () => void;
  reset: () => void;
}

export function useExtractionAgent(): UseExtractionAgentResult {
  const [files, setFiles] = useState<
    Record<UploadSlotId, UploadedFile | null>
  >({ pdf1: null, pdf2: null });
  const [fileErrors, setFileErrors] = useState<
    Record<UploadSlotId, string | null>
  >({ pdf1: null, pdf2: null });
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [stage, setStage] = useState<ExtractionStage>("idle");
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const pushLog = useCallback((message: string, status: LogStatus) => {
    setLogs((prev) => [
      ...prev,
      { id: crypto.randomUUID(), message, status, timestamp: Date.now() },
    ]);
  }, []);

  const handleProgress = useCallback(
    (event: ExtractionProgressEvent) => {
      setStage(event.stage);
      setProgress(event.progress);
      pushLog(event.message, event.status);
    },
    [pushLog],
  );

  const mutation = useMutation({
    mutationFn: (payload: { pdf1: File; pdf2: File }) =>
      extract(payload, { onProgress: handleProgress }),
    onSuccess: (data) => {
      setResult(data);
    },
    onError: (error) => {
      setStage("error");
      setErrorMessage(getFriendlyErrorMessage(error));
      pushLog(getFriendlyErrorMessage(error), "error");
    },
  });

  const setFileForSlot = useCallback(
    (slotId: UploadSlotId, file: File) => {
      const validation = validatePdfFile(file);

      if (!validation.valid) {
        setFileErrors((prev) => ({
          ...prev,
          [slotId]: validation.errorMessage ?? "Invalid file.",
        }));
        return;
      }

      setFileErrors((prev) => ({ ...prev, [slotId]: null }));
      setFiles((prev) => ({
        ...prev,
        [slotId]: {
          id: crypto.randomUUID(),
          file,
          name: file.name,
          sizeLabel: formatBytes(file.size),
        },
      }));
      pushLog(`${SLOT_LABELS[slotId]} uploaded`, "success");
    },
    [pushLog],
  );

  const removeFile = useCallback((slotId: UploadSlotId) => {
    setFiles((prev) => ({ ...prev, [slotId]: null }));
    setFileErrors((prev) => ({ ...prev, [slotId]: null }));
  }, []);

  const dismissFileError = useCallback((slotId: UploadSlotId) => {
    setFileErrors((prev) => ({ ...prev, [slotId]: null }));
  }, []);

  const runExtraction = useCallback(() => {
    if (!files.pdf1 || !files.pdf2) return;

    setResult(null);
    setErrorMessage(null);
    setProgress(0);
    setStage("uploading");
    pushLog("Sending request to extraction service", "info");

    mutation.mutate({ pdf1: files.pdf1.file, pdf2: files.pdf2.file });
  }, [files, mutation, pushLog]);

  const reset = useCallback(() => {
    setStage("idle");
    setProgress(0);
    setLogs([]);
    setResult(null);
    setErrorMessage(null);
    mutation.reset();
  }, [mutation]);

  const canExtract = useMemo(
    () => Boolean(files.pdf1 && files.pdf2) && !mutation.isPending,
    [files, mutation.isPending],
  );

  return {
    files,
    fileErrors,
    logs,
    stage,
    progress,
    result,
    errorMessage,
    isExtracting: mutation.isPending,
    canExtract,
    setFileForSlot,
    removeFile,
    dismissFileError,
    runExtraction,
    reset,
  };
}
