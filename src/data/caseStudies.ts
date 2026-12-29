export type Study = {
  id: string;
  challenge: string;
  contribution: string;
  flow: string[];
  evidence?: [string, string][];
  run?: string;
};

export const studies: Study[] = [
  {
    id: '13',
    challenge: 'An incident response team needs to coordinate runbooks while limiting who can perform sensitive actions.',
    contribution: 'On a five-person team, I implemented role-based access with OPA/Rego, PostgreSQL sessions, and CSRF protection. I added automated checks for code, dependencies, containers, and infrastructure. We separated the application and database across two Red Hat Linux VMs.',
    flow: ['React', 'Node.js API', 'FastAPI runbooks'],
    evidence: [['incident.webp', 'Application, database, and CI/CD architecture'], ['pipeline.webp', 'Security pipeline and deployment diagram'], ['incident-ci.webp', 'GitHub Actions security checks in my Incident Command repository']],
    run: 'https://github.com/faisoabdirisak/incident-command-devsecops/actions/runs/38090498068',
  },
  {
    id: '14',
    challenge: 'Five services written in different languages needed to find each other and retain voting data across deployments.',
    contribution: 'I packaged the Flask, Node.js, and .NET services in containers and configured DNS-based discovery, persistent storage, health checks, and scaling. Jenkins and GitHub Actions automated testing, image publishing, and Kubernetes deployment.',
    flow: ['Build & test', 'Docker Hub', 'Kubernetes'],
  },
  {
    id: '4',
    challenge: 'The storefront, API, and database needed a repeatable deployment process on Azure.',
    contribution: 'I containerized the React storefront and Express API, used Terraform and Ansible to provision and configure infrastructure, and automated builds and deployments with Jenkins. Kubernetes orchestrated the application on Azure.',
    flow: ['React store', 'Express API', 'MongoDB'],
  },
  {
    id: '15',
    challenge: 'Career changers need a realistic first step after identifying a new role.',
    contribution: 'For the IBM AI Challenge, I connected résumé analysis to IBM Granite through watsonx.ai. The app scores possible transitions and builds a 30-day plan. I added Vitest tests, GitHub Actions checks, and CodeQL analysis before deploying to Netlify.',
    flow: ['Résumé', 'IBM Granite', 'Career plan'],
    evidence: [['talivoy.webp', 'Talivoy career planning application'], ['talivoy-ci.webp', 'Completed CodeQL analysis for Talivoy']],
    run: 'https://github.com/faisoabdirisak/Talivoy/actions/runs/52291780389',
  },
  {
    id: '12',
    challenge: 'The cloud architecture coursework covered two problems. How can services stay private while serving public traffic? How can background tasks run independently?',
    contribution: 'I separated public and private subnets in a VPC, configured NAT gateways and load balancing, and used Auto Scaling and CloudFront. In the serverless labs, I built event-driven workflows with SNS, SQS, Lambda, and DynamoDB and used Cognito to control access.',
    flow: ['Events', 'SNS / SQS', 'Lambda'],
  },
  {
    id: '11',
    challenge: 'A website should remain reachable when an individual web server becomes unavailable.',
    contribution: 'I configured Route 53, load balancing, EC2, and S3. I tested redundancy, managed updates through the AWS CLI and CloudShell, and documented the design. The repository includes the architecture diagram and web assets.',
    flow: ['Route 53', 'Load balancer', 'EC2 instances'],
  },
];
