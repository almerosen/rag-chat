"use client";

import { useState, useTransition } from "react";
import { deleteDocument } from "@/app/documents/actions";

export function DeleteButton({ id }: { id: string }) {
  const [confirming, setConfirming] = useState(false);
  const [failed, setFailed] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteDocument(id);
      if (!result.success) {
        setFailed(true);
        setConfirming(false);
      }
    });
  }

  if (!confirming) {
    return (
      <div className="shrink-0 font-mono-custom text-xs">
        {failed && <span className="text-error mr-3">failed, try again</span>}
        <button
          type="button"
          onClick={() => {
            setFailed(false);
            setConfirming(true);
          }}
          className="text-muted hover:text-error"
        >
          delete
        </button>
      </div>
    );
  }

  return (
    <div className="shrink-0 flex gap-3 font-mono-custom text-xs">
      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        className="text-error disabled:text-muted"
      >
        {isPending ? "deleting" : "confirm"}
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        disabled={isPending}
        className="text-muted"
      >
        cancel
      </button>
    </div>
  );
}
