import type { JsonObject } from "@/types/json";

export type ExtractionStage =
  | "idle"
  | "uploading"
  | "reading"
  | "extracting"
  | "generating"
  | "completed"
  | "error";

export type LogStatus = "info" | "success" | "error";

export interface LogEntry {
  id: string;
  message: string;
  status: LogStatus;
  timestamp: number;
}

export interface ExtractionRequestFiles {
  pdf1: File;
  pdf2: File;
}

export interface ExtractionProgressEvent {
  stage: ExtractionStage;
  progress: number;
  message: string;
  status: LogStatus;
}

export type ExtractionResult = JsonObject;
