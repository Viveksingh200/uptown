import { Loader2, MessageSquarePlus, StickyNote } from "lucide-react";
import { useState } from "react";
import { getErrorMessage } from "../../api/axios";
import { formatDateTime } from "../../utils/leadUtils";

function LeadNotes({ notes = [], onAddNote }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!text.trim()) {
      setError("Please enter a note before submitting.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      await onAddNote(text.trim());
      setText("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  const newestFirstNotes = [...notes].reverse();

  return (
    <div className="rounded-md border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <StickyNote className="h-5 w-5 text-indigo-600" />
          <h2 className="text-base font-semibold text-slate-900">
            Follow-up Notes
          </h2>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
          {notes.length} {notes.length === 1 ? "note" : "notes"}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-2.5">
        <textarea
          rows={3}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError("");
          }}
          placeholder="Log call summary, property preferences, site visit feedback..."
          className="w-full rounded-md border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:outline-none"
        />
        {error && <p className="text-xs text-rose-600">{error}</p>}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <MessageSquarePlus className="h-4 w-4" />
            )}
            <span>Add Note</span>
          </button>
        </div>
      </form>

      <div className="mt-6 space-y-3">
        {newestFirstNotes.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-6 text-center">
            <p className="text-sm font-medium text-slate-600">No notes yet</p>
            <p className="mt-1 text-xs text-slate-400">
              Add your first follow-up note above to track conversations with this lead.
            </p>
          </div>
        ) : (
          newestFirstNotes.map((note, index) => (
            <div
              key={note._id || index}
              className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
            >
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
                {note.text}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {formatDateTime(note.createdAt)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default LeadNotes;
