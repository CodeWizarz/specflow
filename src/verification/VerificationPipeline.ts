import { Artifact } from "../artifacts/Artifact";
import { ExecutionResult } from "../execution/Agent";
import { VerificationRule, VerificationIssue } from "./VerificationRule";

/**
 * VerificationPipeline applies a deterministic sequence
 * of validation rules to agent output.
 *
 * Inspired by large-scale inference pipelines where
 * probabilistic outputs are gated by hard constraints.
 */
export class VerificationPipeline {
  constructor(private rules: VerificationRule[]) {}

  run(
    execution: ExecutionResult,
    artifact: Artifact
  ): VerificationIssue[] {
    return this.rules.flatMap(rule =>
      rule.run(execution, artifact)
    );
  }
}
