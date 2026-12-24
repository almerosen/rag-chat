"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import type { ChatUIMessage } from "@/types/chat";
import { UserMessage } from "@/components/chat/user-message";
import { AssistantMessage } from "@/components/chat/assistant-message";
import { ChatInput } from "@/components/chat/chat-input";

const dayFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
});

export default function ChatPage() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat<ChatUIMessage>();
  const bottomRef = useRef<HTMLDivElement>(null);

  const isStreaming = status === "submitted" || status === "streaming";
  const firstTimestamp = messages[0]?.metadata?.createdAt;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages, status]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;
    sendMessage({ text: input, metadata: { createdAt: Date.now() } });
    setInput("");
  }

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <main className="flex-1 min-h-0 overflow-y-auto">
        <div className="max-w-xl mx-auto px-6 py-8 min-h-full flex flex-col gap-10">
          {messages.length === 0 && (
            <div className="my-auto">
              <h1 className="font-serif-custom text-3xl leading-tight">
                Ask your documents.
              </h1>
              <p className="font-serif-custom text-muted mt-3 max-w-sm leading-relaxed">
                Every answer comes with the passages it was drawn from. If
                nothing matches, you will be told so.
              </p>
            </div>
          )}

          {firstTimestamp && (
            <div className="flex items-center gap-3 font-mono-custom text-xs text-muted">
              <span>{dayFormat.format(firstTimestamp)}</span>
              <span className="h-px flex-1 bg-line" aria-hidden />
            </div>
          )}

          {messages.map((message) => {
            const text = message.parts
              .filter((p) => p.type === "text")
              .map((p) => p.text)
              .join("");

            if (message.role === "user") {
              return (
                <UserMessage
                  key={message.id}
                  text={text}
                  createdAt={message.metadata?.createdAt}
                />
              );
            }

            const sources =
              message.parts.find((p) => p.type === "data-sources")?.data ?? [];

            return (
              <AssistantMessage
                key={message.id}
                text={text}
                sources={sources}
              />
            );
          })}

          {status === "submitted" && (
            <div className="pl-4 border-l-2 border-line font-mono-custom text-xs text-muted">
              <span className="animate-pulse motion-reduce:animate-none">
                searching your documents
              </span>
            </div>
          )}

          {status === "error" && (
            <p className="font-mono-custom text-xs text-error">
              Something went wrong. Try asking again.
            </p>
          )}

          <div ref={bottomRef} />
        </div>
      </main>

      <ChatInput
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
        isStreaming={isStreaming}
      />
    </div>
  );
}
