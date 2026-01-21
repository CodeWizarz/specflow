import { Artifact } from "../artifacts/Artifact";
import { Decomposer } from "./Decomposer";

export interface Task {
  id: string;
  description: string;
  expectedOutcome: string;
}

export interface Phase {
  name: "DESIGN" | "IMPLEMENTATION" | "VERIFICATION";
  tasks: Task[];
}

export interface Plan {
  artifactId: string;
  phases: Phase[];
}

/**
 * Planner coordinates decomposition but does not
 * own the decomposition logic itself.
 */
export class Planner {
  private decomposer = new Decomposer();

  createPlan(artifact: Artifact): Plan {
    return {
      artifactId: artifact.id,
      phases: this.decomposer.decompose(artifact),
    };
  }
}
