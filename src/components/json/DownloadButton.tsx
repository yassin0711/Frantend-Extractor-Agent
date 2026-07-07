import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { downloadJson } from "@/utils/downloadJson";
import type { ExtractionResult } from "@/types/extraction";

interface DownloadButtonProps {
  data: ExtractionResult;
  filename?: string;
}

export function DownloadButton({
  data,
  filename = "extraction-result.json",
}: DownloadButtonProps) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => downloadJson(data, filename)}
    >
      <Download className="size-4" aria-hidden="true" />
      Download JSON
    </Button>
  );
}
