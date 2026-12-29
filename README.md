# Faiso Hussein | Software Engineering Portfolio

[Portfolio](https://my-portfolio-eight-sigma-93.vercel.app/) · [Résumé](public/Faiso_Hussein_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/faiso-abdirisak/) · [GitHub](https://github.com/faisoabdirisak)

![Faiso Hussein, software engineer specializing in DevSecOps and cloud infrastructure](public/social.jpg)

I build web applications and automate how they reach production. This portfolio covers my work in full-stack development, cloud infrastructure, and application security, including my cybersecurity and DevSecOps internship at Link Clicks and software engineering role at Redian Software Global.

## Featured projects

The site includes 15 projects and six case studies. Each case study describes the engineering challenge, my contribution, and how the system works.

| Project | What I worked on |
| --- | --- |
| [Incident Command](https://github.com/faisoabdirisak/4121-DevOpsTEAM) | Role-based access with OPA/Rego, rootless containers, and automated security checks |
| [Microservices Voting Application](https://github.com/faisoabdirisak/Voting-app-devops) | Kubernetes deployments, service discovery, health checks, and persistent storage |
| [YOLO](https://github.com/faisoabdirisak/yolo) | Automated builds and Azure deployments with Jenkins, Terraform, and Ansible |
| [Talivoy](https://talivoy.netlify.app/) | Career planning with IBM Granite, résumé analysis, and personalized 30-day plans |
| [AWS Cloud Architecture & Serverless Solutions](src/data/caseStudies.ts) | VPC networking, load balancing, and event-driven workflows |
| [Highly Available AWS Web Infrastructure](https://github.com/faisoabdirisak/Highly-Available-AWS-Web-Infrastructure) | Route 53, EC2, load balancing, and redundancy testing |

## Run locally

Built with React 19, TypeScript, Vite 7, and Tailwind CSS 3. Use Node.js 20.19+ on the 20.x line or Node.js 22.12 and newer.

```sh
git clone https://github.com/faisoabdirisak/myWebsite.git
cd myWebsite
npm ci
npm run dev
```

Open [localhost:5000](http://localhost:5000). By default, the contact form opens a draft in the visitor's email app. The visitor must send it there. Direct submission requires a configured form service.

## Development commands

Run the following commands from this directory after installing dependencies with `npm ci`. On Windows, use `npm.cmd` and `npx.cmd` if PowerShell blocks the script wrappers.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite at [localhost:5000](http://localhost:5000) |
| `npx tsc --noEmit` | Type-check the React and TypeScript source |
| `npm run lint` | Run the configured JavaScript and JSX lint checks |
| `npm run build` | Create the production site in `dist/` |
| `npm run preview -- --port 5197` | Serve the production build at [localhost:5197](http://localhost:5197) |

## Update content

| File | What to edit |
| --- | --- |
| [personal.json](src/data/personal.json) | Name, headline, introduction, bio, email, and social links |
| [experience.json](src/data/experience.json) | Companies, dates, roles, and responsibilities, newest first |
| [projects.json](src/data/projects.json) | Project descriptions, technologies, categories, repository links, and demos |
| [caseStudies.ts](src/data/caseStudies.ts) | Featured order, technical challenges, contributions, diagrams, and CI evidence |
| [skills.json](src/data/skills.json) | Skill groups and their display order |
| [education.json](src/data/education.json) | Degrees, coursework, and graduation dates |
| [certifications.json](src/data/certifications.json) | Credentials, verification links, honors, and course topics |

Give each project a unique string ID. To feature it, add a study with the same ID. Use a category defined in [Portfolio.tsx](src/components/sections/Portfolio.tsx). Omit unavailable repository and demo links. Put screenshots in [public/](public/) and use their filenames in the study’s evidence list.

Replace [the résumé](public/Faiso_Hussein_Resume.pdf), [portrait](public/portrait.webp), [favicon](public/fh.svg), or [social preview](public/social.jpg) under their current filenames to keep existing links working.

## Before publishing

Run the type check and build, then open the preview. Check the mobile menu, theme switch, project filters, case studies, résumé download, and email links. Confirm that the contact button matches the configured delivery method. Only the theme preference is saved in local storage.

Use the directory containing `package.json` as the hosting project root, build with `npm run build`, and publish `dist`. Follow the [deployment guide](DEPLOYMENT.md) to configure form handling and the public site URL.
