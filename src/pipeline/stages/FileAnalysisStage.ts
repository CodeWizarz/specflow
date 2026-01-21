import { PipelineStage, PipelineContext } from "../PipelineStage";
import { ExecutionResult } from "../../execution/Agent";

export class FileAnalysisStage implements PipelineStage<ExecutionResult> {
  name = "FileAnalysisStage";

  async run(context: PipelineContext<ExecutionResult>) {
    const files = context.input.filesChanged;

    context.metadata.fileCount = files.length;
    context.metadata.hasTestChanges = files.some(f =>
      f.toLowerCase().includes("test")
    );
  }
}
