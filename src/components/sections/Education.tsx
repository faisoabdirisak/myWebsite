import { GraduationCap, MapPin } from 'lucide-react';
import { education } from '@/data/education.json';

export default function Education() {
  return (
    <section id="education" className="section-wrap">
      <h2 className="section-heading">Education</h2>
      <div className="grid lg:grid-cols-3 gap-5">
        {education.map(edu => (
          <article key={edu.id} className={'rounded-2xl p-6 sm:p-7 ' + (edu.expectedGraduation
            ? 'bg-gradient-to-br from-sky-950 to-slate-950 text-white' : 'surface')}>
            <div className="flex gap-3 items-center">
              <span className="icon-box"><GraduationCap /></span>
              <p className={'text-sm font-semibold ' + (edu.expectedGraduation ? 'text-sky-300' : 'accent')}>
                {edu.expectedGraduation ? 'Expected ' + edu.expectedGraduation : edu.graduationDate}
              </p>
            </div>
            <h3 className="text-xl font-bold tracking-tight mt-6">{edu.degree}</h3>
            <p className="mt-3 font-medium">{edu.institution}</p>
            <div className={edu.expectedGraduation ? 'text-slate-300' : 'muted'}>
              <p className="flex items-center gap-1.5 mt-2 text-sm"><MapPin size={15} />{edu.location}</p>
              <p className="text-sm leading-6 mt-5">{edu.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
