import { VerificationRule } from "../VerificationRule";
import { Artifact } from "../../artifacts/Artifact";
import { ExecutionResult } from "../../execution/Agent";

export class ScopeRule implements VerificationRule {
  name = "ScopeRule";

  run(execution: ExecutionResult, artifact: Artifact) {
    const allowedKeywords = artifact.scope.map(s =>
      s.toLowerCase().split(" ")[0]
    );

    const violations = execution.filesChanged.filter(file =>
      !allowedKeywords.some(k => file.toLowerCase().includes(k))
    );

    return violations.map(file => ({
      severity: "warning" as const,
      message: `File "${file}" may be outside declared scope`
    }));
  }
}
