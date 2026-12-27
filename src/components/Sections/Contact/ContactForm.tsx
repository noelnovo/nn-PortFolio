import {FC, memo, useCallback, useState} from 'react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

const ContactForm: FC = memo(() => {
  const [data, setData] = useState<FormData>({name: '', email: '', message: ''});
  const [status, setStatus] = useState<Status>('idle');

  const onChange = useCallback(
    <T extends HTMLInputElement | HTMLTextAreaElement>(event: React.ChangeEvent<T>): void => {
      const {name, value} = event.target;
      setData(current => ({...current, [name]: value}));
    },
    [],
  );

  const handleSendMessage = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setStatus('sending');
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(data),
        });
        if (!response.ok) {
          setStatus('error');
          return;
        }
        setStatus('sent');
        setData({name: '', email: '', message: ''});
      } catch {
        setStatus('error');
      }
    },
    [data],
  );

  const inputClasses =
    'w-full rounded-md border border-[#7a7281] bg-surface text-base text-paper focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

  const busy = status === 'sending';

  return (
    <form className="grid min-h-[320px] grid-cols-1 gap-y-6" method="POST" onSubmit={handleSendMessage}>
      <div className="flex flex-col gap-y-2">
        <label className="font-semibold text-paper" htmlFor="contact-name">
          Name
        </label>
        <input
          autoComplete="name"
          className={inputClasses}
          id="contact-name"
          name="name"
          onChange={onChange}
          required
          type="text"
          value={data.name}
        />
      </div>
      <div className="flex flex-col gap-y-2">
        <label className="font-semibold text-paper" htmlFor="contact-email">
          Email
        </label>
        <input
          autoComplete="email"
          className={inputClasses}
          id="contact-email"
          name="email"
          onChange={onChange}
          required
          type="email"
          value={data.email}
        />
      </div>
      <div className="flex flex-col gap-y-2">
        <label className="font-semibold text-paper" htmlFor="contact-message">
          Message
        </label>
        <textarea
          className={inputClasses}
          id="contact-message"
          maxLength={4000}
          name="message"
          onChange={onChange}
          required
          rows={6}
          value={data.message}
        />
      </div>
      <button
        className="w-max rounded-md border border-accent bg-accent px-5 py-2.5 font-semibold text-ink hover:border-paper hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:opacity-60"
        disabled={busy}
        type="submit">
        {busy ? 'Sending...' : 'Send message'}
      </button>
      <p aria-live="polite" className="min-h-12" role="status">
        {status === 'sent' && <span className="text-paper">Thanks, your message has been sent.</span>}
        {status === 'error' && (
          <span className="text-red-300">Your message was not sent. Please try again, or email me directly.</span>
        )}
      </p>
    </form>
  );
});

ContactForm.displayName = 'ContactForm';
export default ContactForm;
