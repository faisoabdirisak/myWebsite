import { ArrowUpRight, Award, BookOpen, BadgeCheck } from 'lucide-react';
import { certifications } from '@/data/certifications.json';

export default function Certifications() {
  return (
    <section id="certifications" className="section-wrap border-t border-slate-200 dark:border-slate-800">
      <h2 className="section-heading">Certifications & Honors</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map(cert => {
          const Icon = cert.validation ? BadgeCheck : cert.topics ? BookOpen : Award;
          return (
            <article key={cert.id} className="surface p-6 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-5">
                <span className="icon-box"><Icon size={23} /></span>
                <p className="text-sm muted">{cert.date}</p>
              </div>
              <h3 className="text-xl font-bold tracking-tight">{cert.name}</h3>
              <p className="mt-2 mb-5 muted">{cert.institution}{cert.location && ' · ' + cert.location}</p>
              {cert.url && <a className="accent inline-flex items-center gap-1 font-semibold hover:underline"
                href={cert.url} target="_blank" rel="noreferrer">{cert.link} <ArrowUpRight size={17} /></a>}
              {cert.validation && <p className="mt-3 text-xs muted">Validation number
                <code className="block mt-1 break-all select-all">{cert.validation}</code>
              </p>}
              {cert.topics && (
                <details className="w-full mt-auto border-t border-slate-200 dark:border-slate-700 pt-4">
                  <summary className="cursor-pointer font-semibold accent">Course topics</summary>
                  <ul className="mt-3 list-disc pl-5 space-y-2 text-sm muted marker:text-sky-500">
                    {cert.topics.map(topic => <li key={topic}>{topic}</li>)}
                  </ul>
                </details>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
