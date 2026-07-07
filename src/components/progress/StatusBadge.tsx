import { Badge } from "@/components/ui/badge";
import type { ExtractionStage } from "@/types/extraction";

type BadgeVariant = "default" | "success" | "destructive" | "outline";

const STAGE_VARIANT: Record<ExtractionStage, BadgeVariant> = {
  idle: "outline",
  uploading: "default",
  reading: "default",
  extracting: "default",
  generating: "default",
  completed: "success",
  error: "destructive",
};

const STAGE_TEXT: Record<ExtractionStage, string> = {
  idle: "Idle",
  uploading: "Uploading",
  reading: "Reading",
  extracting: "Extracting",
  generating: "Generating",
  completed: "Completed",
  error: "Error",
};

interface StatusBadgeProps {
  stage: ExtractionStage;
}

export function StatusBadge({ stage }: StatusBadgeProps) {
  return <Badge variant={STAGE_VARIANT[stage]}>{STAGE_TEXT[stage]}</Badge>;
}
