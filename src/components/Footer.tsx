import { ArrowUp, ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import personal from '@/data/personal.json';

const sections = [
  ['home', 'Home'], ['about', 'About'], ['experience', 'Experience'],
  ['portfolio', 'Projects'], ['skills', 'Skills'], ['education', 'Education'],
  ['certifications', 'Honors'], ['contact', 'Contact'],
];

const profiles = [
  ['LinkedIn', personal.social.linkedin, FaLinkedin],
  ['GitHub', personal.social.github, FaGithub],
] as const;

export default function Footer() {
  return (
    <footer id="footer" className="relative isolate overflow-hidden bg-slate-950 text-slate-100 [&_a:focus-visible]:outline-sky-300 [&_a:focus-visible]:outline-offset-4">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-950 via-slate-950 to-slate-950" />
      <svg aria-hidden="true" viewBox="0 0 600 320" fill="none" stroke="currentColor"
        className="pointer-events-none absolute -right-28 -top-12 -z-10 w-[38rem] text-sky-400/10">
        {Array.from({ length: 18 }, (_, i) => (
          <path key={i} d="M0 -10 C260 0 175 245 375 180 S530 50 650 75" transform={`translate(${i * 8} ${i * 6})`} />
        ))}
      </svg>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-[1.25fr_1fr_auto] gap-10 lg:gap-14 py-12 lg:py-16">
          <div>
            <a href="#home" className="inline-flex gap-3 items-center text-2xl font-bold tracking-tight">
              <img src="/fh.svg" alt="" width="40" height="40" />
              {personal.name}
            </a>
            <p className="mt-4 text-slate-300 leading-6">{personal.title}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-400">
              <MapPin size={15} aria-hidden="true" />
              {personal.location}{personal.openToRelocation && ' · Open to relocation'}
            </p>
            <a href="/Faiso_Hussein_Resume.pdf" download
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-sky-300 hover:bg-sky-200 text-slate-950 text-sm font-semibold px-5 py-3 transition-colors">
              <Download size={17} aria-hidden="true" /> Download Résumé
            </a>
          </div>
          <nav aria-label="Footer" className="lg:pt-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 grid-rows-4 grid-flow-col gap-x-5 text-sm text-slate-300">
              {sections.map(([id, label]) => (
                <li key={id}>
                  <a href={'#' + id} className="inline-block py-2 hover:text-sky-300 transition-colors">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:pt-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">Connect</h2>
            <a href={'mailto:' + personal.email} className="mt-5 inline-flex items-center gap-2 text-sm font-medium hover:text-sky-300 break-all">
              <Mail size={17} aria-hidden="true" className="shrink-0" /> {personal.email}
            </a>
            <div className="mt-4 flex gap-3 flex-wrap">
              {profiles.map(([label, url, Icon]) => (
                <a key={label} href={url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm rounded-lg border border-slate-600 bg-slate-900/70 px-3 py-2.5 hover:border-sky-300 hover:text-sky-300 transition-colors">
                  <Icon aria-hidden="true" /> {label} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/15 py-5 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} {personal.name}</p>
          <a href="#home" className="flex gap-2 items-center py-2 text-slate-200 hover:text-sky-300">
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
