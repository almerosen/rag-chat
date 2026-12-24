import type { UIMessage } from "ai";

export interface Source {
  documentId: string;
  documentTitle: string;
  similarity: number;
  excerpt: string;
}

export type ChatUIMessage = UIMessage<
  { createdAt: number },
  {
    sources: Source[];
  }
>;
