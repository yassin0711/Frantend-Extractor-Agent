import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "@/components/progress/StatusBadge";
import type { ExtractionStage } from "@/types/extraction";

const STAGE_LABELS: Record<ExtractionStage, string> = {
  idle: "Waiting to start",
  uploading: "Uploading files",
  reading: "Reading PDF",
  extracting: "Extracting content",
  generating: "Generating JSON",
  completed: "Completed",
  error: "Extraction failed",
};

interface ProgressCardProps {
  stage: ExtractionStage;
  progress: number;
}

export function ProgressCard({ stage, progress }: ProgressCardProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Progress</CardTitle>
        <StatusBadge stage={stage} />
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <Progress value={progress} aria-label="Extraction progress" />
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{STAGE_LABELS[stage]}</span>
          <span>{progress}%</span>
        </div>
      </CardContent>
    </Card>
  );
}
