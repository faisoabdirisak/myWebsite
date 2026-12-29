import { useRef, useState } from 'react';
import { ArrowRight, X, ExternalLink, Github } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { projects } from '@/data/projects.json';
import { studies, type Study } from '@/data/caseStudies';

const categories = {
  featured: 'Featured', all: 'All Projects', devops: 'DevOps', devsecops: 'DevSecOps',
  cloud: 'Cloud', 'full-stack': 'Full Stack', 'web-apps': 'Web Apps', systems: 'Systems',
};
const featured = studies.map(study => projects.find(p => p.id === study.id)!);
type Project = typeof projects[number];

function Links({ project }: { project: Project }) {
  return <>
    {project.githubUrl && <Button asChild variant="outline" size="sm">
      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="gap-1" aria-label={'Code for ' + project.title}><Github size={15} /> Code</a>
    </Button>}
    {project.liveUrl && <Button asChild variant="outline" size="sm">
      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="gap-1"><ExternalLink size={15} /> Live</a>
    </Button>}
  </>;
}

function Workflow({ study }: { study: Study }) {
  return (
    <div className="bg-gradient-to-br from-sky-950 via-slate-900 to-slate-950 text-white flex items-center justify-center px-2 py-8 min-h-32">
      {study.flow.map((step, i) => (
        <div key={step} className="flex items-center">
          {i > 0 && <ArrowRight className="text-sky-300 shrink-0 mx-1" size={14} />}
          <span className="rounded-lg border border-sky-300/40 bg-sky-300/10 px-1.5 sm:px-2 py-2 text-center text-xs font-medium">{step}</span>
        </div>
      ))}
    </div>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('featured');
  const [active, setActive] = useState<{project: Project; study: Study}>();
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = filter === 'featured' ? featured : filter === 'all' ? projects :
    projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="section-wrap">
      <h2 className="section-heading">{filter === 'featured' ? 'Featured Projects' : 'Projects'}</h2>
      <div className="flex gap-2 mb-8 flex-wrap">
        {Object.entries(categories).map(([key, label]) => (
          <Button key={key} size="sm" className="rounded-full px-4" variant={filter === key ? 'default' : 'outline'}
            onClick={() => setFilter(key)} aria-pressed={filter === key}>{label}</Button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {visible.map(project => {
          const study = studies.find(s => s.id === project.id);
          return (
            <article key={project.id} className="surface flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
              {study && <Workflow study={study} />}
              <div className="flex flex-col flex-1 p-5 sm:p-6">
                <p className="text-xs font-semibold tracking-wide accent mb-2">
                  {categories[project.category as keyof typeof categories]}
                </p>
                <h3 className="text-xl tracking-tight font-bold">{project.title}</h3>
                <p className="my-4 muted leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map(tech => <Badge key={tech} variant="secondary">{tech}</Badge>)}
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  {study && <Button size="sm" onClick={() => {
                    setActive({project, study});
                    dialog.current?.showModal();
                    dialog.current?.scrollTo(0, 0);
                  }}>View Case Study</Button>}
                  <Links project={project} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {filter === 'featured' && <div className="text-center mt-10">
        <Button onClick={() => {setFilter('all'); document.getElementById('portfolio')?.scrollIntoView();}}>
          View All Projects ({projects.length})
        </Button>
      </div>}
      <dialog ref={dialog} aria-labelledby="case-title" onClose={() => setActive(undefined)}
        className="m-auto w-[94vw] max-w-3xl max-h-[85vh] rounded-2xl bg-white text-gray-900 dark:bg-slate-950 dark:text-white backdrop:bg-slate-950/70">
        <div className="sticky top-0 bg-inherit flex items-center justify-between p-5 border-b border-gray-400/30">
          <h3 id="case-title" className="font-bold text-xl">{active?.project.title}</h3>
          <Button variant="ghost" size="icon" className="shrink-0" aria-label="Close case study" onClick={() => dialog.current?.close()}><X /></Button>
        </div>
        {active && <div className="p-5 space-y-4 leading-7">
          <h4 className="font-bold accent">The challenge</h4>
          <p>{active.study.challenge}</p>
          <h4 className="font-bold accent">My contribution</h4>
          <p>{active.study.contribution}</p>
          <Workflow study={active.study} />
          <div className="flex flex-wrap items-center gap-3">
            <Links project={active.project} />
            {active.study.run && <a className="underline" href={active.study.run} target="_blank" rel="noreferrer">View CI run</a>}
          </div>
          {active.study.evidence?.map(([image, caption]) => <figure key={image}>
            <a target="_blank" rel="noreferrer" href={'/' + image}><img className="w-full rounded-lg border" src={'/' + image} alt={caption} /></a>
            <figcaption className="text-sm mt-2">{caption}</figcaption>
          </figure>)}
        </div>}
      </dialog>
    </section>
  );
}
