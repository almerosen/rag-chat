import type { Source } from "@/types/chat";

interface AssistantMessageProps {
  text: string;
  sources: Source[];
}

export function AssistantMessage({ text, sources }: AssistantMessageProps) {
  const grounded = sources.length > 0;

  return (
    <div
      className={`pl-4 border-l-2 ${grounded ? "border-grounded" : "border-line"}`}
    >
      <p className="font-mono-custom text-xs text-muted mb-2">
        {grounded
          ? `answer from ${sources.length} passage${sources.length === 1 ? "" : "s"}`
          : "no match in your documents"}
      </p>

      <p className="font-serif-custom text-[17px] leading-relaxed whitespace-pre-wrap">
        {text}
        {sources.map((_, i) => (
          <sup key={i} className="citation">
            {i + 1}
          </sup>
        ))}
      </p>

      {grounded && (
        <ol className="mt-5 pt-4 border-t border-line space-y-4">
          {sources.map((source, i) => (
            <li
              key={`${source.documentId}-${i}`}
              className="font-mono-custom text-xs text-muted"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <sup className="citation">{i + 1}</sup>
                <span className="text-ink">{source.documentTitle}</span>
                <span
                  className="h-0.5 bg-grounded"
                  style={{ width: `${Math.round(source.similarity * 48)}px` }}
                  aria-hidden
                />
                <span>{Math.round(source.similarity * 100)}%</span>
              </div>
              <p className="font-serif-custom italic text-[13px] leading-snug mt-1">
                {source.excerpt}
              </p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
