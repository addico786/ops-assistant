"use client";

import { MessageThreadFull } from "@/components/tambo/message-thread-full";
import { useMcpServers } from "@/components/tambo/mcp-config-modal";
import { getOrCreateClientId } from "@/lib/client-id";
import { components, tools } from "@/lib/tambo";
import { TamboProvider } from "@tambo-ai/react";
import { useEffect, useState } from "react";

/**
 * Chat page: full Ops Assistant experience.
 * Shows a configuration message if NEXT_PUBLIC_TAMBO_API_KEY is missing.
 *
 * Phase 1 persistence: we pass a browser-scoped clientId as contextKey so
 * Tambo scopes thread list and new threads per browser. No auth/backend.
 */
export default function ChatPage() {
  const mcpServers = useMcpServers();
  const apiKey = process.env.NEXT_PUBLIC_TAMBO_API_KEY;

  // Client-only: get or create anonymous client id for thread scoping (avoids hydration mismatch)
  const [contextKey, setContextKey] = useState<string | null>(null);
  useEffect(() => {
    setContextKey(getOrCreateClientId());
  }, []);

  if (!apiKey) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center p-6 bg-background text-foreground">
        <div className="max-w-md w-full rounded-lg border border-border bg-card p-6 text-center space-y-4">
          <h1 className="text-xl font-semibold">Ops Assistant</h1>
          <p className="text-sm text-muted-foreground">
            To use the assistant, set your Tambo API key in the environment.
          </p>
          <p className="text-xs text-muted-foreground">
            Add <code className="bg-muted px-1.5 py-0.5 rounded">NEXT_PUBLIC_TAMBO_API_KEY</code> to{" "}
            <code className="bg-muted px-1.5 py-0.5 rounded">.env.local</code> and restart the dev server.
            Get your key at{" "}
            <a
              href="https://tambo.co/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:no-underline"
            >
              tambo.co/dashboard
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  // Wait for client id so we never render Tambo with an empty contextKey and show other users' threads
  if (contextKey === null) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading…</p>
      </div>
    );
  }

  return (
    <TamboProvider
      apiKey={apiKey}
      components={components}
      tools={tools}
      tamboUrl={process.env.NEXT_PUBLIC_TAMBO_URL}
      mcpServers={mcpServers}
      contextKey={contextKey}
    >
      <MessageThreadFull />
    </TamboProvider>
  );
}
