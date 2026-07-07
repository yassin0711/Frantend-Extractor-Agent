import { AlertTriangle } from "lucide-react";

import { ExtractButton } from "@/components/ExtractButton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { JsonViewer } from "@/components/json/JsonViewer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LogsPanel } from "@/components/logs/LogsPanel";
import { LoadingOverlay } from "@/components/progress/LoadingOverlay";
import { ProgressCard } from "@/components/progress/ProgressCard";
import { UploadSection } from "@/components/upload/UploadSection";
import { useExtractionAgent } from "@/hooks/useExtractionAgent";

export function HomePage() {
  const {
    files,
    fileErrors,
    logs,
    stage,
    progress,
    result,
    errorMessage,
    isExtracting,
    canExtract,
    setFileForSlot,
    removeFile,
    dismissFileError,
    runExtraction,
  } = useExtractionAgent();

  const hasStarted = stage !== "idle";
  const missingFiles = !files.pdf1 || !files.pdf2;

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-3xl flex-col gap-8 px-4 py-10 sm:py-14">
      <Header />

      <UploadSection
        files={files}
        fileErrors={fileErrors}
        disabled={isExtracting}
        onFileSelected={setFileForSlot}
        onRemove={removeFile}
        onDismissError={dismissFileError}
      />

      <div className="flex flex-col items-center gap-2">
        <ExtractButton
          disabled={!canExtract}
          isExtracting={isExtracting}
          onClick={runExtraction}
        />
        {missingFiles && (
          <p className="text-xs text-muted-foreground">
            Upload both PDF documents to continue.
          </p>
        )}
      </div>

      {hasStarted && <ProgressCard stage={stage} progress={progress} />}

      {hasStarted && <LogsPanel logs={logs} />}

      {errorMessage && (
        <Alert variant="destructive">
          <AlertTriangle aria-hidden="true" />
          <AlertTitle>Extraction failed</AlertTitle>
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}

      <LoadingOverlay active={isExtracting && !result}>
        <JsonViewer data={result} />
      </LoadingOverlay>

      <Footer />
    </div>
  );
}
