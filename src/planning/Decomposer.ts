import { Artifact } from "../artifacts/Artifact";
import { Phase, Task } from "./Planner";
import { v4 as uuid } from "uuid";

/**
 * Decomposer is responsible for breaking an Artifact
 * into executable Phases and Tasks.
 *
 * This is intentionally separated from Planner so
 * different decomposition strategies can be plugged in later.
 */
export class Decomposer {
  decompose(artifact: Artifact): Phase[] {
    return [
      this.designPhase(artifact),
      this.implementationPhase(artifact),
      this.verificationPhase(artifact),
    ];
  }

  private designPhase(artifact: Artifact): Phase {
    return {
      name: "DESIGN",
      tasks: [
        {
          id: uuid(),
          description: `Design technical approach for: ${artifact.title}`,
          expectedOutcome: "Clear technical design aligned with constraints",
        },
      ],
    };
  }

  private implementationPhase(artifact: Artifact): Phase {
    return {
      name: "IMPLEMENTATION",
      tasks: artifact.scope.map(
        (scopeItem): Task => ({
          id: uuid(),
          description: `Implement: ${scopeItem}`,
          expectedOutcome: `Implementation for ${scopeItem} completed`,
        })
      ),
    };
  }

  private verificationPhase(artifact: Artifact): Phase {
    return {
      name: "VERIFICATION",
      tasks: artifact.acceptanceCriteria.map(
        (criteria): Task => ({
          id: uuid(),
          description: `Verify: ${criteria}`,
          expectedOutcome: "Acceptance criteria satisfied",
        })
      ),
    };
  }
}
