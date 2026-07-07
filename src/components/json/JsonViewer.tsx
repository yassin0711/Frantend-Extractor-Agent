import { useMemo } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CopyButton } from "@/components/json/CopyButton";
import { DownloadButton } from "@/components/json/DownloadButton";
import { highlightJson } from "@/utils/highlightJson";
import type { ExtractionResult } from "@/types/extraction";

interface JsonViewerProps {
  data: ExtractionResult | null;
}

export function JsonViewer({ data }: JsonViewerProps) {
  const formatted = useMemo(
    () => (data ? JSON.stringify(data, null, 2) : ""),
    [data],
  );

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>JSON Preview</CardTitle>
        {data && (
          <div className="flex items-center gap-2">
            <CopyButton value={formatted} />
            <DownloadButton data={data} />
          </div>
        )}
      </CardHeader>
      <CardContent>
        {data ? (
          <pre className="scrollbar-thin max-h-96 overflow-auto rounded-lg bg-[#0d0d10] p-4 text-xs leading-relaxed text-neutral-100">
            <code>{highlightJson(formatted)}</code>
          </pre>
        ) : (
          <p className="text-sm text-muted-foreground">
            Run an extraction to see the generated JSON here.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
