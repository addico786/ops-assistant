/**
 * @file generate-mvp-scope.ts
 * @description Tambo tool to generate an MVP feature scope from a business idea
 */

import { z } from "zod";

/**
 * Input schema for the tool
 */
export const generateMvpScopeInputSchema = z.object({
  idea: z.string().min(10).describe("Business or product idea description"),
});

/**
 * Output schema for the tool
 */
export const generateMvpScopeOutputSchema = z.object({
  features: z.array(
    z.object({
      name: z.string().describe("Short feature name"),
      description: z.string().describe("What the feature does"),
      priority: z.enum(["must", "should", "later"]).describe("MVP priority"),
    }),
  ),
});

/**
 * TypeScript types inferred from schemas
 */
export type GenerateMvpScopeInput = z.infer<
  typeof generateMvpScopeInputSchema
>;
export type GenerateMvpScopeOutput = z.infer<
  typeof generateMvpScopeOutputSchema
>;

/**
 * Tool implementation
 *
 * IMPORTANT:
 * - No UI logic
 * - No AI calls here
 * - Deterministic, predictable output
 */
export async function generateMvpScope(
  input: GenerateMvpScopeInput,
): Promise<GenerateMvpScopeOutput> {
  const { idea } = input;

  /**
   * NOTE:
   * For hackathon/demo purposes, this is intentionally simple.
   * The "intelligence" comes from WHEN the AI chooses to call this tool,
   * not from complex logic here.
   */
  return {
    features: [
      {
        name: "Core order capture",
        description:
          "Allow users to create and manage primary orders related to the business idea.",
        priority: "must",
      },
      {
        name: "Basic inventory tracking",
        description:
          "Track essential resources or items required to fulfill orders.",
        priority: "must",
      },
      {
        name: "Customer records",
        description:
          "Maintain basic customer information and interaction history.",
        priority: "should",
      },
      {
        name: "Operational reports",
        description:
          "Provide simple summaries and metrics for daily operations.",
        priority: "should",
      },
      {
        name: "Advanced automation",
        description:
          "Automate workflows and add predictive insights once the MVP is validated.",
        priority: "later",
      },
    ],
  };
}
