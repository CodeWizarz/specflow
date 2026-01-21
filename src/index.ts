import { createArtifact } from "./artifacts/Artifact";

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

console.log(artifact);
