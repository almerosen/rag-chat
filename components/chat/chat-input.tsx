interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isStreaming: boolean;
}

export function ChatInput({
  value,
  onChange,
  onSubmit,
  isStreaming,
}: ChatInputProps) {
  return (
    <div className="border-t border-line shrink-0">
      <form onSubmit={onSubmit} className="max-w-xl mx-auto px-6 py-4">
        <div className="flex items-center gap-3 bg-surface border border-line rounded-full pl-5 pr-2 py-2 transition-colors focus-within:border-grounded focus-within:ring-1 focus-within:ring-grounded">
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Ask about your documents"
            className="flex-1 bg-transparent font-serif-custom text-lg outline-none placeholder:text-muted"
            disabled={isStreaming}
          />
          <button
            type="submit"
            disabled={isStreaming || !value.trim}
            aria-label={isStreaming ? "Waiting for answer" : "Send question"}
            className="shrink-0 size-10 rounded-full bg-grounded text-paper flex items-center justify-center transition-colors disabled:bg-line disabled:text-muted disabled:cursor-not-allowed"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
