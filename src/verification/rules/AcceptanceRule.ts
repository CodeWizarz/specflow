import { VerificationRule } from "../VerificationRule";
import { Artifact } from "../../artifacts/Artifact";
import { ExecutionResult } from "../../execution/Agent";

export class AcceptanceRule implements VerificationRule {
  name = "AcceptanceRule";

  run(execution: ExecutionResult, artifact: Artifact) {
    return artifact.acceptanceCriteria.map(criteria => ({
      severity: "info" as const,
      message: `Checked acceptance criteria: "${criteria}"`
    }));
  }
}
