import personal from '@/data/personal.json';
import { FaAws, FaDocker, FaPython, FaReact } from 'react-icons/fa';
import { SiKubernetes, SiTerraform, SiGithubactions } from 'react-icons/si';

const stack = [
  ['AWS', FaAws], ['Docker', FaDocker], ['Kubernetes', SiKubernetes],
  ['Terraform', SiTerraform], ['GitHub Actions', SiGithubactions], ['Python', FaPython], ['React', FaReact],
] as const;

export default function About() {
  return (
    <section id="about" className="section-wrap">
      <div className="grid md:grid-cols-3 gap-6">
        <h2 className="section-heading mb-0">About Me</h2>
        <p className="md:col-span-2 leading-8 text-lg muted">{personal.aboutBio}</p>
      </div>
      <ul className="mt-10 py-6 flex flex-wrap justify-evenly gap-x-6 gap-y-5 rounded-2xl section-tint">
        {stack.map(([name, Icon]) => <li key={name} className="flex items-center gap-2 font-medium">
          <Icon className="accent text-2xl" />{name}
        </li>)}
      </ul>
    </section>
  );
}
