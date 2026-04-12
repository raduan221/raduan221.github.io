'use client';

import { useState } from 'react';
import { submitContactMessage } from '@/lib/strapi';

export function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<string>('');

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('');
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      message: String(formData.get('message') || '').trim(),
    };

    try {
      await submitContactMessage(payload);
      setStatus('Message sent successfully.');
      event.currentTarget.reset();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Failed to send message.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-emerald-400/25 bg-[#101b16]/70 p-6">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm">
          Name
        </label>
        <input id="name" name="name" required maxLength={80} className="input" />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm">
          Email
        </label>
        <input id="email" name="email" required type="email" className="input" />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm">
          Message
        </label>
        <textarea id="message" name="message" required maxLength={1000} rows={5} className="input" />
      </div>
      <button disabled={isLoading} className="btn-primary disabled:opacity-60" type="submit">
        {isLoading ? 'Sending...' : 'Send Message'}
      </button>
      {status ? <p className="text-sm text-emerald-300">{status}</p> : null}
    </form>
  );
}
