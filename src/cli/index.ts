import { createArtifact } from "../artifacts/Artifact";
import { WorkflowEngine } from "../orchestrator/WorkflowEngine";
import { MockAgent } from "../execution/MockAgent";

const artifact = createArtifact({
  type: "TECH_SPEC",
  title: "JWT Authentication",
  intent: "Add JWT-based authentication to the existing Node.js API",
  scope: [
    "Login endpoint",
    "JWT token issuance",
    "Auth middleware"
  ],
  constraints: [
    "Do not modify existing user schema",
    "No breaking API changes"
  ],
  acceptanceCriteria: [
    "Users can login and receive a JWT",
    "Protected routes reject unauthenticated requests"
  ]
});

const engine = new WorkflowEngine(new MockAgent());

engine.run(artifact);
