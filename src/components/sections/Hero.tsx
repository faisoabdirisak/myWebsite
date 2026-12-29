import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import personal from '@/data/personal.json';
import { projects } from '@/data/projects.json';
import { experiences } from '@/data/experience.json';
import { education } from '@/data/education.json';

const highlights = [
  ['AWS Certified', 'Cloud Practitioner'],
  [projects.length + ' projects', 'Technical portfolio'],
  [experiences.length + ' companies', 'Work experience'],
  [education[0].expectedGraduation, 'Expected graduation'],
];

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-gradient-to-br from-sky-950 via-slate-900 to-slate-950 text-white">
      <svg aria-hidden="true" className="absolute right-0 bottom-0 w-full lg:w-3/4 -z-10 stroke-sky-400/15" viewBox="0 0 960 460" fill="none">
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d="M-30 480 C240 480 210 190 535 255 S825 130 1010 65" transform={'translate(0 ' + i * 8 + ')'} />
        ))}
      </svg>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:pt-20">
        <div className="grid lg:grid-cols-[1.65fr_1fr] items-center gap-10">
          <div className="animate-fade-in">
            <div className="flex items-center gap-3 mb-5">
              <img className="lg:hidden w-16 h-16 object-cover rounded-full" src="/portrait.webp" alt="" />
              <p className="text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full shrink-0" />
                Shakopee, MN · Open to relocation
              </p>
            </div>
            <h1 className="text-[2.6rem] sm:text-7xl font-bold tracking-tight">{personal.name}</h1>
            <p className="text-xl sm:text-2xl font-semibold text-sky-300 mt-4">{personal.title}</p>
            <p className="mt-5 text-lg leading-8 text-slate-200 max-w-2xl">{personal.heroIntro}</p>
            <p className="text-sm mt-4 text-slate-300">{education[0].institution} · {education[0].expectedGraduation}</p>
            <div className="flex flex-wrap items-center gap-3 mt-7">
              <Button asChild className="bg-sky-300 hover:bg-sky-200 dark:bg-sky-300 dark:hover:bg-sky-200 text-slate-950 rounded-lg"><a href="#portfolio" className="gap-2">View Projects <ArrowRight size={16} /></a></Button>
              <Button asChild variant="outline" className="rounded-lg border-white/40 hover:bg-white/10"><a href="/Faiso_Hussein_Resume.pdf" download className="gap-2"><FaDownload /> Download Résumé</a></Button>
              <Button asChild variant="ghost" className="hover:bg-white/10"><a href="#contact">Contact Me</a></Button>
            </div>
            <div className="flex gap-5 mt-5 text-sm font-medium text-sky-200">
              <a className="flex items-center gap-2 hover:underline" href={personal.social.github}><FaGithub />GitHub</a>
              <a className="flex items-center gap-2 hover:underline" href={personal.social.linkedin}><FaLinkedin />LinkedIn</a>
              <a className="flex items-center gap-2 hover:underline" href={'mailto:' + personal.email}><FaEnvelope />Email</a>
            </div>
          </div>
          <img src="/portrait.webp" alt={personal.name} className="hidden lg:block w-full max-w-sm justify-self-end aspect-[4/5] object-cover rounded-3xl shadow-2xl ring-1 ring-white/25" />
        </div>
        <dl className="mt-12 border-t border-white/20 pt-7 grid grid-cols-2 md:grid-cols-4 gap-5">
          {highlights.map(([value, label]) => <div key={label} className="flex flex-col-reverse">
            <dt className="text-sm text-slate-300">{label}</dt>
            <dd className="text-xl md:text-2xl font-semibold tracking-tight">{value}</dd>
          </div>)}
        </dl>
      </div>
    </section>
  );
}
