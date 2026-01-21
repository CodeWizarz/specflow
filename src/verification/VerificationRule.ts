import { Artifact } from "../artifacts/Artifact";
import { ExecutionResult } from "../execution/Agent";

export type Severity = "info" | "warning" | "error";

export interface VerificationIssue {
  severity: Severity;
  message: string;
}

export interface VerificationRule {
  name: string;
  run(
    execution: ExecutionResult,
    artifact: Artifact
  ): VerificationIssue[];
}
