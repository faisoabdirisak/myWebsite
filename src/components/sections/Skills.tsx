import { Cloud, Code2, Database, Layers, Monitor, Network, Server, Settings, ShieldCheck, Wrench } from 'lucide-react';
import { categories } from '@/data/skills.json';

const icons: Record<string, typeof Code2> = {
  code: Code2, monitor: Monitor, server: Server, database: Database, layers: Layers,
  cloud: Cloud, settings: Settings, shield: ShieldCheck, network: Network, tool: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section-tint">
      <div className="section-wrap">
        <h2 className="section-heading">Skills & Technologies</h2>
        <div className="grid lg:grid-cols-2 gap-4">
          {categories.map(category => {
            const Icon = icons[category.icon] ?? Code2;
            return (
              <article key={category.name} className="surface p-5 sm:p-6">
                <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
                  <span className="icon-box"><Icon size={22} /></span>{category.name}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map(skill => (
                    <li key={skill} className="rounded-lg px-3 py-1.5 section-tint text-sm muted">{skill}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
