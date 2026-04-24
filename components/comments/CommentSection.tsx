"use client";

import { useMemo, useState } from "react";

type Comment = {
  id: string;
  name: string;
  message: string;
  date: string;
};

const initialComments: Comment[] = [
  {
    id: "c1",
    name: "Reader",
    message: "Great breakdown — looking forward to the next match.",
    date: "2026-04-24",
  },
  {
    id: "c2",
    name: "SportsFan",
    message: "The final minutes were unbelievable!",
    date: "2026-04-24",
  },
];

export function CommentSection() {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const canSubmit = useMemo(() => name.trim().length > 1 && message.trim().length > 2, [name, message]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    const next: Comment = {
      id: String(Date.now()),
      name: name.trim(),
      message: message.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    setComments([next, ...comments]);
    setMessage("");
  }

  return (
    <section className="mt-10 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-zinc-950 dark:text-zinc-50">Comments</h3>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">UI only</span>
      </div>

      <form onSubmit={onSubmit} className="mt-4 grid gap-3">
        <div className="grid gap-2 md:grid-cols-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="h-10 rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition focus:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-700"
          />
          <button
            type="submit"
            disabled={!canSubmit}
            className="h-10 rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition enabled:hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-zinc-950 dark:enabled:hover:bg-zinc-200"
          >
            Post comment
          </button>
        </div>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a comment…"
          rows={4}
          className="resize-none rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-700"
        />
      </form>

      <div className="mt-6 grid gap-3">
        {comments.map((c) => (
          <div key={c.id} className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-900/40">
            <div className="flex items-center justify-between gap-3">
              <div className="font-semibold text-zinc-900 dark:text-zinc-100">{c.name}</div>
              <time className="text-xs text-zinc-500 dark:text-zinc-400" dateTime={c.date}>
                {c.date}
              </time>
            </div>
            <p className="mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-200">{c.message}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

