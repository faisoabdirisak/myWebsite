import { MapPin } from 'lucide-react';
import { experiences } from '@/data/experience.json';

export default function Experience() {
  return (
    <section id="experience" className="section-tint">
      <div className="section-wrap">
        <h2 className="section-heading">Work Experience</h2>
        <ol className="ml-2 border-l border-sky-300 dark:border-sky-800 space-y-6">
          {experiences.map(exp => (
            <li key={exp.id} className="relative pl-5 md:pl-10">
              <span className="absolute -left-2 top-8 h-4 w-4 rounded-full bg-sky-600 border-4 border-sky-100 dark:border-sky-900" />
              <article className="surface p-5 md:p-8 grid gap-5 lg:grid-cols-[1fr_2fr] lg:gap-10">
                <header>
                  <p className="accent text-sm font-semibold tabular-nums">{exp.period.replace(' - ', ' – ')}</p>
                  <h3 className="text-xl tracking-tight font-bold mt-2">{exp.company}</h3>
                  <p className="flex items-start gap-1.5 text-sm muted mt-2"><MapPin size={15} className="shrink-0 mt-0.5" />{exp.location}</p>
                  {exp.description && <p className="mt-4 text-sm italic muted">{exp.description}</p>}
                </header>
                <div className="space-y-5">
                  {exp.roles.map(role => (
                    <div key={role.title}>
                      <h4 className="text-xl font-semibold tracking-tight mb-3">{role.title}</h4>
                      {role.period !== exp.period && <p className="text-sm muted mb-2">{role.period}</p>}
                      {role.responsibilities.length === 1 ? (
                        <p className="muted leading-7">{role.responsibilities[0]}</p>
                      ) : (
                        <ul className="list-disc pl-5 marker:text-sky-500 muted leading-7 space-y-2">
                          {role.responsibilities.map(item => <li key={item}>{item}</li>)}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
