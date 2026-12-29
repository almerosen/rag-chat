"use client";

import { useActionState } from "react";
import { uploadDocument, type UploadState } from "@/app/documents/actions";

const initialState: UploadState = null;

export function UploadForm() {
  const [state, formAction, isPending] = useActionState(
    uploadDocument,
    initialState,
  );

  return (
    <section>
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
          rows={10}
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
    </section>
  );
}
