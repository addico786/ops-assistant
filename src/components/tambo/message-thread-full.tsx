"use client";

import type { messageVariants } from "@/components/tambo/message";
import {
  MessageInput,
  MessageInputError,
  MessageInputFileButton,
  MessageInputMcpPromptButton,
  MessageInputMcpResourceButton,
  MessageInputSubmitButton,
  MessageInputTextarea,
  MessageInputToolbar,
} from "@/components/tambo/message-input";
import {
  MessageSuggestions,
  MessageSuggestionsList,
  MessageSuggestionsStatus,
} from "@/components/tambo/message-suggestions";
import { ScrollableMessageContainer } from "@/components/tambo/scrollable-message-container";
import { MessageInputMcpConfigButton } from "@/components/tambo/message-input";
import { ThreadContainer, useThreadContainerContext } from "./thread-container";
import {
  ThreadContent,
  ThreadContentMessages,
} from "@/components/tambo/thread-content";
import {
  ThreadHistory,
  ThreadHistoryClearAll,
  ThreadHistoryHeader,
  ThreadHistoryList,
  ThreadHistoryNewButton,
  ThreadHistorySearch,
} from "@/components/tambo/thread-history";
import { cn } from "@/lib/utils";
import { useMergeRefs } from "@/lib/thread-hooks";
import type { Suggestion } from "@tambo-ai/react";
import { useTambo } from "@tambo-ai/react";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";

/**
 * Props for the MessageThreadFull component
 */
export interface MessageThreadFullProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Controls the visual styling of messages in the thread.
   * Possible values include: "default", "compact", etc.
   * These values are defined in messageVariants from "@/components/tambo/message".
   * @example variant="compact"
   */
  variant?: VariantProps<typeof messageVariants>["variant"];
}

/**
 * A full-screen chat thread component with message history, input, and suggestions
 */
export const MessageThreadFull = React.forwardRef<
  HTMLDivElement,
  MessageThreadFullProps
>(({ className, variant, ...props }, ref) => {
  const { containerRef, historyPosition } = useThreadContainerContext();
  const mergedRef = useMergeRefs<HTMLDivElement | null>(ref, containerRef);

  const defaultSuggestions: Suggestion[] = [
    {
      id: "suggestion-1",
      title: "Share a product idea",
      detailedSuggestion: "Describe your product idea to get started.",
      messageId: "welcome-query",
    },
    {
      id: "suggestion-2",
      title: "Define MVP scope",
      detailedSuggestion: "Break down your idea into MVP features and priorities.",
      messageId: "capabilities-query",
    },
    {
      id: "suggestion-3",
      title: "See next steps",
      detailedSuggestion: "Get actionable next steps and a plan.",
      messageId: "examples-query",
    },
  ];

  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false);

  const sidebarPanel = (
    <>
      <ThreadHistoryHeader />
      <ThreadHistoryNewButton />
      <ThreadHistorySearch />
      <ThreadHistoryList />
      <ThreadHistoryClearAll />
    </>
  );

  return (
    <div className="flex h-full w-full min-h-dvh md:min-h-0">
      {/* Desktop: left sidebar in flow */}
      {historyPosition === "left" && (
        <div className="hidden md:block">
          <ThreadHistory position={historyPosition}>
            {sidebarPanel}
          </ThreadHistory>
        </div>
      )}

      {/* Mobile: sidebar overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden transition-opacity duration-200",
          mobileSidebarOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
        aria-hidden={!mobileSidebarOpen}
      >
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden
        />
        <div
          className={cn(
            "absolute top-0 bottom-0 left-0 w-[min(100vw-4rem,16rem)] bg-container border-r border-border shadow-xl transition-transform duration-200 flex flex-col",
            mobileSidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <ThreadHistory position="left">
            {sidebarPanel}
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="md:hidden mt-auto p-3 text-sm text-muted-foreground hover:text-foreground border-t border-border"
            >
              Close
            </button>
          </ThreadHistory>
        </div>
      </div>

      {/* Mobile: hamburger to open sidebar */}
      <button
        type="button"
        onClick={() => setMobileSidebarOpen(true)}
        className={cn(
          "md:hidden fixed top-4 left-4 z-40 w-11 h-11 min-h-[44px] rounded-lg border border-border bg-container flex items-center justify-center text-foreground hover:bg-backdrop transition-colors",
        )}
        aria-label="Open conversations"
      >
        <MenuIcon className="w-5 h-5" />
      </button>

      <ThreadContainer
        ref={mergedRef}
        disableSidebarSpacing
        className={cn(className, "pt-14 md:pt-0")}
        {...props}
      >
        <ScrollableMessageContainer className="p-4 min-h-0">
          <ThreadContent variant={variant}>
            <ThreadContentMessages />
          </ThreadContent>
        </ScrollableMessageContainer>

        {/* Message suggestions status */}
        <MessageSuggestions>
          <MessageSuggestionsStatus />
        </MessageSuggestions>

        {/* Message input - touch-friendly spacing */}
        <div className="px-4 pb-4 pt-2">
          <MessageInput>
            <MessageInputTextarea placeholder="Type your message or paste images..." />
            <MessageInputToolbar>
              <MessageInputFileButton />
              <MessageInputMcpPromptButton />
              <MessageInputMcpResourceButton />
              <MessageInputMcpConfigButton />
              <MessageInputSubmitButton />
            </MessageInputToolbar>
            <MessageInputError />
          </MessageInput>
        </div>

        {/* Welcome line + suggestion pills */}
        <div className="px-4 pb-4">
          <WelcomeAndSuggestions
            defaultSuggestions={defaultSuggestions}
          />
        </div>
      </ThreadContainer>

      {/* Desktop only: right sidebar */}
      {historyPosition === "right" && (
        <div className="hidden md:block">
          <ThreadHistory position={historyPosition}>
            {sidebarPanel}
          </ThreadHistory>
        </div>
      )}
    </div>
  );
});

/** Single-line welcome and suggestion pills; welcome only when thread is empty */
function WelcomeAndSuggestions({
  defaultSuggestions,
}: {
  defaultSuggestions: Suggestion[];
}) {
  const { thread } = useTambo();
  const hasMessages = thread?.messages?.length > 0;

  return (
    <>
      {!hasMessages && (
        <p className="text-sm text-muted-foreground mb-3">
          Describe a product idea and I&apos;ll break it into MVP scope, features, and next steps.
        </p>
      )}
      <MessageSuggestions initialSuggestions={defaultSuggestions}>
        <MessageSuggestionsList />
      </MessageSuggestions>
    </>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}
MessageThreadFull.displayName = "MessageThreadFull";
