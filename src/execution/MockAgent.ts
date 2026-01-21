import { Agent, ExecutionResult } from "./Agent";

/**
 * MockAgent simulates an AI coding agent.
 * Deterministic and fast — perfect for testing the workflow.
 */
export class MockAgent implements Agent {
  name = "MockAgent";

  capabilities = [
    "code-generation",
    "refactoring",
    "documentation"
  ];

  async execute(taskDescription: string): Promise<ExecutionResult> {
    return {
      summary: `Executed task: ${taskDescription}`,
      filesChanged: this.simulateFileChanges(taskDescription),
      rawOutput: "OK"
    };
  }

  private simulateFileChanges(task: string): string[] {
    if (task.toLowerCase().includes("login")) return ["auth.controller.ts"];
    if (task.toLowerCase().includes("jwt")) return ["auth.service.ts"];
    if (task.toLowerCase().includes("middleware")) return ["auth.middleware.ts"];
    return ["misc.ts"];
  }
}
