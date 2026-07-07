import axios from "axios";

import { ApiError, NetworkTimeoutError } from "@/services/errors";
import type {
  ExtractionProgressEvent,
  ExtractionRequestFiles,
  ExtractionResult,
} from "@/types/extraction";

/**
 * Toggle between the mocked pipeline and a real backend by setting
 * VITE_USE_MOCK_API=false and VITE_API_BASE_URL once the backend exists.
 * extractReal() below is already wired to the expected multipart contract.
 */
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== "false";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60_000,
});

export interface ExtractOptions {
  onProgress?: (event: ExtractionProgressEvent) => void;
  signal?: AbortSignal;
}

function delay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("The operation was aborted.", "AbortError"));
    });
  });
}

const MOCK_STAGES: Array<{
  stage: ExtractionProgressEvent["stage"];
  progress: number;
  message: string;
}> = [
  { stage: "uploading", progress: 20, message: "Uploading files" },
  { stage: "reading", progress: 45, message: "Reading PDF documents" },
  {
    stage: "extracting",
    progress: 70,
    message: "AI agent extracting content",
  },
  { stage: "generating", progress: 90, message: "Generating structured JSON" },
  { stage: "completed", progress: 100, message: "JSON generated" },
];

function buildMockResult(files: ExtractionRequestFiles): ExtractionResult {
  return {
    document: {
      title: files.pdf1.name.replace(/\.pdf$/i, ""),
      pages: 25,
      language: "en",
      confidence: 0.96,
    },
    summary:
      "This document outlines the key findings, methodology, and conclusions extracted from the two submitted PDF files.",
    entities: [
      { type: "person", value: "John Doe", occurrences: 4 },
      { type: "organization", value: "Acme Corporation", occurrences: 7 },
      { type: "date", value: "2026-01-14", occurrences: 2 },
    ],
    sections: [
      { heading: "Introduction", page: 1 },
      { heading: "Methodology", page: 5 },
      { heading: "Results", page: 12 },
      { heading: "Conclusion", page: 23 },
    ],
    sourceFiles: [
      { name: files.pdf1.name, sizeBytes: files.pdf1.size },
      { name: files.pdf2.name, sizeBytes: files.pdf2.size },
    ],
    generatedAt: new Date().toISOString(),
  };
}

/**
 * Simulates the backend pipeline stage by stage. To exercise the error UI,
 * name an uploaded file with "error" (simulated AI failure) or "timeout"
 * (simulated network timeout) anywhere in its filename.
 */
async function extractMock(
  files: ExtractionRequestFiles,
  { onProgress, signal }: ExtractOptions = {},
): Promise<ExtractionResult> {
  const combinedName = `${files.pdf1.name} ${files.pdf2.name}`.toLowerCase();

  for (const step of MOCK_STAGES) {
    await delay(700, signal);

    if (step.stage === "reading" && combinedName.includes("timeout")) {
      throw new NetworkTimeoutError();
    }
    if (step.stage === "extracting" && combinedName.includes("error")) {
      throw new ApiError(
        "The AI agent failed to process the documents. Please try again.",
      );
    }

    onProgress?.({
      stage: step.stage,
      progress: step.progress,
      message: step.message,
      status: "success",
    });
  }

  return buildMockResult(files);
}

/** Real implementation — swap USE_MOCK_API to false once the backend is live. */
async function extractReal(
  files: ExtractionRequestFiles,
  { onProgress, signal }: ExtractOptions = {},
): Promise<ExtractionResult> {
  const formData = new FormData();
  formData.append("pdf1", files.pdf1);
  formData.append("pdf2", files.pdf2);

  onProgress?.({
    stage: "uploading",
    progress: 20,
    message: "Uploading files",
    status: "success",
  });

  try {
    const response = await apiClient.post<ExtractionResult>(
      "/extract",
      formData,
      { headers: { "Content-Type": "multipart/form-data" }, signal },
    );

    onProgress?.({
      stage: "completed",
      progress: 100,
      message: "JSON generated",
      status: "success",
    });
    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) throw error;
    if (axios.isAxiosError(error) && error.code === "ECONNABORTED") {
      throw new NetworkTimeoutError();
    }
    throw new ApiError(axios.isAxiosError(error) ? error.message : undefined);
  }
}

export function extract(
  files: ExtractionRequestFiles,
  options?: ExtractOptions,
): Promise<ExtractionResult> {
  return USE_MOCK_API ? extractMock(files, options) : extractReal(files, options);
}
