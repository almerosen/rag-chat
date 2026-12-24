const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
});

interface UserMessageProps {
  text: string;
  createdAt?: number;
}

export function UserMessage({ text, createdAt }: UserMessageProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between font-mono-custom text-xs text-muted mb-1">
        <span>you</span>
        {createdAt && <span>{timeFormat.format(createdAt)}</span>}
      </div>
      <p className="font-serif-custom text-xl leading-snug">{text}</p>
    </div>
  );
}
