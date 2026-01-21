import { VerificationRule } from "../VerificationRule";
import { Artifact } from "../../artifacts/Artifact";
import { ExecutionResult } from "../../execution/Agent";

export class ConstraintRule implements VerificationRule {
  name = "ConstraintRule";

  run(execution: ExecutionResult, artifact: Artifact) {
    const issues = [];

    for (const constraint of artifact.constraints) {
      if (
        constraint.toLowerCase().includes("do not modify") &&
        execution.filesChanged.length > 0
      ) {
        issues.push({
          severity: "error" as const,
          message: `Constraint violated: ${constraint}`
        });
      }
    }

    return issues;
  }
}
