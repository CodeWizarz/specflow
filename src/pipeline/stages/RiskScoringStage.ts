import { PipelineStage, PipelineContext } from "../PipelineStage";
import { ExecutionResult } from "../../execution/Agent";

/**
 * Inspired by ranking & risk scoring stages
 * in large-scale inference pipelines.
 */
export class RiskScoringStage implements PipelineStage<ExecutionResult> {
  name = "RiskScoringStage";

  async run(context: PipelineContext<ExecutionResult>) {
    const fileCount = (context.metadata.fileCount as number) ?? 0;

    let riskScore = 0;

    if (fileCount > 3) riskScore += 2;
    if (!context.metadata.hasTestChanges) riskScore += 1;

    context.metadata.riskScore = riskScore;

    if (riskScore >= 3) {
      context.metadata.flaggedHighRisk = true;
    }
  }
}
