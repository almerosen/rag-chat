// ej use client, server component

import { DeleteButton } from "./delete-button";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

interface DocumentListProps {
  documents: {
    id: string;
    title: string;
    createdAt: Date;
    _count: { chunks: number };
  }[];
}

export function DocumentList({ documents }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <p className="font-serif-custom text-muted leading-relaxed">
        Nothing uploaded yet. Paste a text above and it becomes searchable in
        chat.
      </p>
    );
  }

  return (
    <section>
      <p className="font-mono-custom text-xs text-muted pb-3 border-b border-line">
        {documents.length} {documents.length === 1 ? "document" : "documents"}
      </p>
      <ul>
        {documents.map((doc) => (
          <li
            key={doc.id}
            className="flex items-start justify-between gap-4 py-4 border-b border-line"
          >
            <div className="min-w-0">
              <p className="font-serif-custom text-lg leading-snug break-words">
                {doc.title}
              </p>
              <p className="font-mono-custom text-xs text-muted mt-1 flex gap-4">
                <span>{dateFormat.format(doc.createdAt)}</span>
                <span>
                  {doc._count.chunks}{" "}
                  {doc._count.chunks === 1 ? "passage" : "passages"}
                </span>
              </p>
            </div>
            <DeleteButton id={doc.id} />
          </li>
        ))}
      </ul>
    </section>
  );
}
