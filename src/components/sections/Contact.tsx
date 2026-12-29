import { useState } from 'react';
import { Button } from '@/components/ui/button';
import personalData from '@/data/personal.json';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';

const field = 'mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 px-4 py-3 text-base font-normal placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-400/30';

const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT;
const useNetlify = import.meta.env.VITE_NETLIFY_FORMS === 'true';
const canSubmit = useNetlify || Boolean(formEndpoint);

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Select the address above to copy it manually.');
    }
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setStatus('');
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const [status, setStatus] = useState('');
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('');
    if (!canSubmit) {
      const body = formData.message + '\n\n' + formData.name + ' <' + formData.email + '>';
      window.location.href = 'mailto:' + personalData.email + '?subject=' +
        encodeURIComponent(formData.subject) + '&body=' + encodeURIComponent(body);
      setStatus('Send the draft in your email app. If it did not open, email ' + personalData.email + ' directly.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(useNetlify ? '/' : formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new URLSearchParams(useNetlify ? { 'form-name': 'contact', ...formData } : formData),
      });
      if (!response.ok) throw new Error('Submission failed');
      setStatus('Thank you. Your message was submitted.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('Could not confirm delivery. Please email ' + personalData.email + ' directly.');
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-slate-50 dark:bg-slate-900 px-4 sm:px-8 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl grid lg:grid-cols-[0.85fr_1.15fr] rounded-3xl overflow-hidden shadow-xl shadow-slate-950/10 border border-slate-200 dark:border-slate-700">
        <div className="relative isolate overflow-hidden bg-gradient-to-br from-sky-950 via-slate-900 to-slate-950 text-white p-6 sm:p-10 lg:p-12">
          <svg aria-hidden="true" viewBox="0 0 500 180" fill="none" className="absolute bottom-0 left-0 w-full -z-10 stroke-sky-400/15">
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d="M-20 30 Q120 200 280 100 T540 55" transform={'translate(0 ' + i * 6 + ')'} />
            ))}
          </svg>
          <p className="uppercase font-semibold text-xs tracking-[0.2em] text-sky-300">Contact</p>
          <h2 id="contact-title" className="mt-4 text-4xl sm:text-5xl tracking-tight font-bold">Let’s connect</h2>
          <p className="mt-5 leading-7 text-slate-300">
            I’m interested in software engineering, DevSecOps, and cloud infrastructure roles. Tell me about your team and what you’re building.
          </p>
          <div className="mt-8 border-t border-white/15 pt-6 space-y-5 text-sm">
            <div>
              <div className="flex items-center gap-2">
                <a className="flex items-center gap-2 min-w-0 hover:text-sky-300" href={'mailto:' + personalData.email}>
                  <Mail className="shrink-0 text-sky-300" size={19} />
                  <span className="break-all">{personalData.email}</span>
                </a>
                <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address"
                  className="p-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sky-200 shrink-0">
                  {copyStatus === 'Email copied' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
              <p role="status" className="text-sky-200 text-xs pl-7">{copyStatus}</p>
            </div>
            <a className="flex items-center gap-2 w-fit hover:text-sky-300" href={personalData.social.linkedin} target="_blank" rel="noreferrer">
              <FaLinkedin className="text-sky-300" size={19} /> Connect on LinkedIn <ArrowUpRight size={16} />
            </a>
            <p className="flex gap-2 items-start">
              <MapPin className="text-sky-300 shrink-0" size={19} />
              <span>{personalData.location}
                {personalData.openToRelocation && <span className="block mt-1 text-slate-300">Open to relocation</span>}
              </span>
            </p>
          </div>
        </div>

        <form name="contact" method="post" onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-950 p-6 sm:p-10 lg:p-12 space-y-5">
          <h3 className="text-2xl font-bold tracking-tight">{canSubmit ? 'Send a message' : 'Write an email'}</h3>
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="text-sm font-semibold">Your name
              <input className={field} id="name" name="name" autoComplete="name" placeholder="Full name"
                required value={formData.name} onChange={handleChange} />
            </label>
            <label className="text-sm font-semibold">Email address
              <input className={field} id="email" type="email" name="email" autoComplete="email" placeholder="you@company.com"
                required value={formData.email} onChange={handleChange} />
            </label>
          </div>
          <label className="block text-sm font-semibold">Subject
            <input className={field} id="subject" name="subject" placeholder="Role, project, or question"
              required value={formData.subject} onChange={handleChange} />
          </label>
          <label className="block text-sm font-semibold">Message
            <textarea className={field + ' resize-y'} id="message" name="message" rows={4}
              placeholder="What would you like to discuss?" required value={formData.message} onChange={handleChange} />
          </label>
          <div>
            <Button type="submit" disabled={isSubmitting} className="w-full gap-2 h-12 rounded-lg bg-sky-700 hover:bg-sky-800 dark:bg-sky-700 dark:text-white dark:hover:bg-sky-800">
              <Send size={17} />
              {isSubmitting ? 'Sending...' : canSubmit ? 'Send Message' : 'Open Email Draft'}
            </Button>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 break-words" role="status">
              {status || (!canSubmit && 'This opens your email app. Review the draft there and press Send.')}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
