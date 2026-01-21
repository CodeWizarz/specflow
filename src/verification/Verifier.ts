import { Artifact } from "../artifacts/Artifact";
import { ExecutionResult } from "../execution/Agent";
import { VerificationRule, VerificationIssue } from "./VerificationRule";

export class Verifier {
  constructor(private rules: VerificationRule[]) {}

  verify(
    execution: ExecutionResult,
    artifact: Artifact
  ): VerificationIssue[] {
    return this.rules.flatMap(rule =>
      rule.run(execution, artifact)
    );
  }
}
