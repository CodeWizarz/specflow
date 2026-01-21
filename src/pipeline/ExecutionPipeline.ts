import { PipelineStage, PipelineContext } from "./PipelineStage";
import { ExecutionResult } from "../execution/Agent";

/**
 * ExecutionPipeline processes agent output through
 * a sequence of deterministic stages.
 */
export class ExecutionPipeline {
  constructor(private stages: PipelineStage<ExecutionResult>[]) {}

  async run(result: ExecutionResult): Promise<PipelineContext<ExecutionResult>> {
    const context: PipelineContext<ExecutionResult> = {
      input: result,
      metadata: {},
      aborted: false
    };

    for (const stage of this.stages) {
      if (context.aborted) break;
      await stage.run(context);
    }

    return context;
  }
}
