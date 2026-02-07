"use client";

import * as React from "react";
import { z } from "zod";
import { cn } from "@/lib/utils";

/**
 * Zod schema for FeatureScopeCards props
 */
export const featureScopeCardsSchema = z.object({
  title: z.string().describe("Title for the feature scope section"),
  features: z.array(
    z.object({
      name: z.string().describe("Short feature name"),
      description: z.string().describe("Feature description"),
      priority: z.enum(["must", "should", "later"]).describe("MVP priority"),
    }),
  ),
});

/**
 * TypeScript props inferred from schema
 */
export type FeatureScopeCardsProps = z.infer<
  typeof featureScopeCardsSchema
>;

/**
 * Priority styles
 */
const priorityStyles: Record<
  FeatureScopeCardsProps["features"][number]["priority"],
  { label: string; className: string }
> = {
  must: {
    label: "Must Have",
    className:
      "bg-red-50 border-red-200 text-red-800 dark:bg-red-950 dark:border-red-800",
  },
  should: {
    label: "Should Have",
    className:
      "bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-950 dark:border-yellow-800",
  },
  later: {
    label: "Later",
    className:
      "bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-950 dark:border-blue-800",
  },
};

/**
 * FeatureScopeCards
 *
 * Renders a list of MVP features as cards grouped by priority.
 * Designed to be fully controlled by Tambo.
 */
export const FeatureScopeCards = React.forwardRef<
  HTMLDivElement,
  FeatureScopeCardsProps
>(({ title, features }, ref) => {
  if (!features || features.length === 0) {
    return (
      <div ref={ref} className="p-4 rounded-lg border border-border">
        <p className="text-sm text-muted-foreground">
          No features generated yet.
        </p>
      </div>
    );
  }

  return (
    <div ref={ref} className="rounded-lg border border-border p-4">
      <h3 className="text-lg font-medium mb-4">{title}</h3>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => {
          // In practice, the AI or other callers might send
          // unexpected or missing priority values. To avoid
          // runtime crashes, we defensively fall back to a
          // neutral style when the priority is unknown.
          const priority =
            priorityStyles[
              feature.priority as FeatureScopeCardsProps["features"][number]["priority"]
            ] ??
            ({
              label: feature.priority || "Uncategorized",
              className: "bg-card border-border text-foreground",
            } as const);

          return (
            <div
              key={`${feature.name}-${index}`}
              className={cn(
                "rounded-lg border p-4 transition-shadow hover:shadow-sm",
                priority.className,
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wide">
                  {priority.label}
                </span>
              </div>

              <h4 className="font-medium mb-1">{feature.name}</h4>
              <p className="text-sm opacity-90">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
});

FeatureScopeCards.displayName = "FeatureScopeCards";
