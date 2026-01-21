export interface PipelineContext<T> {
  input: T;
  metadata: Record<string, unknown>;
  aborted: boolean;
}

export interface PipelineStage<T> {
  name: string;
  run(context: PipelineContext<T>): Promise<void>;
}
