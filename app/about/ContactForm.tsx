'use client';

import { useState, FormEvent } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <p className="font-mono text-sm text-console-green border border-console-hairline p-6">
        Message sent. Thanks — I'll get back to you soon.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="name" className="font-mono text-[11px] text-console-dim block mb-1">
          NAME
        </label>
        <input
          id="name"
          name="name"
          required
          className="w-full bg-console-surface border border-console-hairline px-3 py-2 text-console-text focus:border-console-amber outline-none"
        />
      </div>
      <div>
        <label htmlFor="email" className="font-mono text-[11px] text-console-dim block mb-1">
          EMAIL
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full bg-console-surface border border-console-hairline px-3 py-2 text-console-text focus:border-console-amber outline-none"
        />
      </div>
      <div>
        <label htmlFor="message" className="font-mono text-[11px] text-console-dim block mb-1">
          MESSAGE
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full bg-console-surface border border-console-hairline px-3 py-2 text-console-text focus:border-console-amber outline-none resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-start font-mono text-[11px] tracking-widest2 bg-console-amber text-console-bg px-5 py-3 hover:opacity-90 disabled:opacity-50 transition-opacity"
      >
        {status === 'sending' ? 'SENDING…' : 'SEND MESSAGE'}
      </button>
      {status === 'error' && (
        <p className="font-mono text-[11px] text-red-400">
          Something went wrong — please try again, or email directly.
        </p>
      )}
    </form>
  );
}
