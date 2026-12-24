"use client";

import { useActionState } from "react";
import { uploadDocument, type UploadState } from "./actions";

const initialState: UploadState = null;

export default function DocumentsPage() {
  const [state, formAction, isPending] = useActionState(
    uploadDocument,
    initialState,
  );

  return (
    <div className="flex-1 min-h-0 overflow-y-auto">
      <main className="max-w-xl mx-auto px-6 py-10">
        <form action={formAction} className="flex flex-col gap-5">
          <input
            name="title"
            placeholder="Title"
            className="font-serif-custom text-lg bg-surface border border-line rounded-md px-4 py-3 outline-none placeholder:text-muted focus:border-grounded focus:ring-1 focus:ring-grounded"
            required
          />
          <textarea
            name="content"
            placeholder="Paste document text..."
            rows={12}
            className="font-serif-custom leading-relaxed bg-surface border border-line rounded-md px-4 py-3 outline-none resize-none placeholder:text-muted focus:border-grounded focus:ring-1 focus:ring-grounded"
            required
          />
          <button
            type="submit"
            disabled={isPending}
            className="self-start font-mono-custom text-xs px-4 py-2 rounded-sm bg-grounded text-paper disabled:bg-line disabled:text-muted"
          >
            {isPending ? "uploading..." : "upload"}
          </button>
        </form>

        {state?.success === true && (
          <p className="mt-6 font-mono-custom text-xs text-grounded">
            {state.message}
          </p>
        )}
        {state?.success === false && (
          <p className="mt-6 font-mono-custom text-xs text-error">
            {state.error}
          </p>
        )}
      </main>
    </div>
  );
}
