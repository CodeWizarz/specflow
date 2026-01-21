import { Artifact } from "../artifacts/Artifact";
import { Planner } from "../planning/Planner";
import { AgentAdapter } from "../execution/AgentAdapter";
import { Agent } from "../execution/Agent";

import { VerificationPipeline } from "../verification/VerificationPipeline";
import { ScopeRule } from "../verification/rules/ScopeRule";
import { ConstraintRule } from "../verification/rules/ConstraintRule";
import { AcceptanceRule } from "../verification/rules/AcceptanceRule";

import { logger } from "../utils/logger";

/* 🔹 Execution pipeline */
import { ExecutionPipeline } from "../pipeline/ExecutionPipeline";
import { FileAnalysisStage } from "../pipeline/stages/FileAnalysisStage";
import { RiskScoringStage } from "../pipeline/stages/RiskScoringStage";
import { GatingStage } from "../pipeline/stages/GatingStage";

export class WorkflowEngine {
  private planner = new Planner();

  private verificationPipeline = new VerificationPipeline([
    new ScopeRule(),
    new ConstraintRule(),
    new AcceptanceRule()
  ]);

  private executionPipeline = new ExecutionPipeline([
    new FileAnalysisStage(),
    new RiskScoringStage(),
    new GatingStage()
  ]);

  constructor(private agent: Agent) {}

  async run(artifact: Artifact): Promise<void> {
    const plan = this.planner.createPlan(artifact);
    const adapter = new AgentAdapter(this.agent);

    /* 🔹 Structured log */
    logger.info("PLAN CREATED", {
      artifactId: artifact.id,
      phases: plan.phases.map(p => ({
        name: p.name,
        taskCount: p.tasks.length
      }))
    });

    console.log("\nPLAN CREATED\n");
    console.dir(plan, { depth: null });

    for (const phase of plan.phases) {
      console.log(`\n=== PHASE: ${phase.name} ===`);

      for (const task of phase.tasks) {
        console.log(`\n→ Executing task: ${task.description}`);

        const result = await adapter.run(task.description);

        console.log("Result:", result.summary);
        console.log("Files changed:", result.filesChanged.join(", "));

        /* ===============================
           EXECUTION PIPELINE (x.com-style)
           =============================== */
        const pipelineContext = await this.executionPipeline.run(result);

        if (pipelineContext.aborted) {
          logger.error("Execution aborted by pipeline gating", {
            artifactId: artifact.id,
            task: task.description,
            metadata: pipelineContext.metadata
          });

          console.log("\n⛔ Execution gated due to high risk\n");
          return;
        }

        /* ===============================
           VERIFICATION PIPELINE (Traycer-style)
           =============================== */
        const issues = this.verificationPipeline.run(result, artifact);

        for (const issue of issues) {
          const prefix =
            issue.severity === "error" ? "❌" :
            issue.severity === "warning" ? "⚠️" : "ℹ️";

          console.log(`${prefix} [${issue.severity}] ${issue.message}`);

          if (issue.severity === "warning") {
            logger.warn(issue.message);
          }

          if (issue.severity === "error") {
            logger.error("Workflow stopped due to verification error", {
              artifactId: artifact.id,
              task: task.description,
              issue: issue.message
            });

            console.log("\n⛔ Workflow stopped due to verification error\n");
            return;
          }
        }
      }
    }

    logger.info("WORKFLOW COMPLETED WITH VERIFICATION", {
      artifactId: artifact.id
    });

    console.log("\n✅ WORKFLOW COMPLETED WITH VERIFICATION\n");
  }
}
