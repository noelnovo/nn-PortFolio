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
    'w-full rounded-md border border-neutral-500 bg-neutral-700 text-base text-neutral-100 focus:border-fuchsia-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-400';

  const busy = status === 'sending';

  return (
    <form className="grid min-h-[320px] grid-cols-1 gap-y-6" method="POST" onSubmit={handleSendMessage}>
      <div className="flex flex-col gap-y-2">
        <label className="text-sm font-medium text-neutral-100" htmlFor="contact-name">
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
        <label className="text-sm font-medium text-neutral-100" htmlFor="contact-email">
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
        <label className="text-sm font-medium text-neutral-100" htmlFor="contact-message">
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
        className="w-max rounded-full border-2 border-fuchsia-400 bg-neutral-900 px-4 py-2 text-sm font-medium text-white shadow-md outline-none hover:bg-neutral-700 focus:ring-2 focus:ring-fuchsia-400 focus:ring-offset-2 focus:ring-offset-neutral-800 disabled:opacity-60"
        disabled={busy}
        type="submit">
        {busy ? 'Sending…' : 'Send message'}
      </button>
      <p aria-live="polite" className="min-h-10 text-sm" role="status">
        {status === 'sent' && <span className="text-fuchsia-300">Thanks, your message has been sent.</span>}
        {status === 'error' && (
          <span className="text-red-300">Your message was not sent. Please try again, or email me directly.</span>
        )}
      </p>
    </form>
  );
});

ContactForm.displayName = 'ContactForm';
export default ContactForm;
