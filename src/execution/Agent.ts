/**
 * ExecutionResult represents what an agent produces.
 * Traycer-style systems care about metadata, not just text.
 */
export interface ExecutionResult {
  summary: string;
  filesChanged: string[];
  rawOutput?: string;
}

/**
 * Agent defines a generic execution interface.
 * Agents are external and replaceable.
 */
export interface Agent {
  name: string;
  capabilities: string[];

  execute(taskDescription: string): Promise<ExecutionResult>;
}
