import { z } from "zod";
import { v4 as uuid } from "uuid";

/**
 * ArtifactType represents the kind of intent being captured.
 * We keep this small on purpose.
 */
export const ArtifactTypeSchema = z.enum([
  "PRD",
  "TECH_SPEC"
]);

export type ArtifactType = z.infer<typeof ArtifactTypeSchema>;

/**
 * ArtifactSchema defines the shape of an Artifact.
 * This is the contract every planner, agent, and verifier relies on.
 */
export const ArtifactSchema = z.object({
  id: z.string().uuid(),
  type: ArtifactTypeSchema,

  title: z.string().min(3),
  intent: z.string().min(10),

  scope: z.array(z.string().min(3)).min(1),
  constraints: z.array(z.string()).default([]),
  acceptanceCriteria: z.array(z.string().min(5)).min(1),

  version: z.number().int().positive(),
  createdAt: z.date()
});

export type Artifact = z.infer<typeof ArtifactSchema>;

/**
 * Factory function to create a new Artifact.
 * Artifacts are immutable once created.
 */
export function createArtifact(input: Omit<Artifact, "id" | "version" | "createdAt">): Artifact {
  const artifact: Artifact = {
    ...input,
    id: uuid(),
    version: 1,
    createdAt: new Date()
  };

  return ArtifactSchema.parse(artifact);
}
