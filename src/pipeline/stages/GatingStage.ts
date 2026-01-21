import { PipelineStage, PipelineContext } from "../PipelineStage";
import { ExecutionResult } from "../../execution/Agent";

export class GatingStage implements PipelineStage<ExecutionResult> {
  name = "GatingStage";

  async run(context: PipelineContext<ExecutionResult>) {
    if (context.metadata.flaggedHighRisk) {
      context.aborted = true;
    }
  }
}
