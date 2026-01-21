import { Agent, ExecutionResult } from "./Agent";

/**
 * AgentAdapter abstracts how we talk to agents.
 * Today: MockAgent
 * Tomorrow: Cursor, Claude Code, CLI agents
 */
export class AgentAdapter {
  constructor(private agent: Agent) {}

  async run(taskDescription: string): Promise<ExecutionResult> {
    return this.agent.execute(taskDescription);
  }
}
