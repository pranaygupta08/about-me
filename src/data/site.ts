export const site = {
  name: 'Pranay Gupta',
  initials: 'PG',
  greeting: "Hi, I'm Pranay",
  role: 'Senior Technical Program Manager',
  company: 'Autodesk',
  location: 'San Jose, CA',
  credential: 'PMP · SAFe® LPM',
  tagline: 'Turning complex tech challenges into streamlined solutions.',
  intro:
    'PMP-certified Senior Technical Program Manager with 8+ years of experience driving cross-functional leadership and AI-enabled engineering delivery across Autodesk and BlackRock.',
  email: 'pranaygupta08@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pranaygupta08/',
  adplist: 'https://adplist.org/mentors/pranay-gupta',
  resumePath: '/Pranay_Gupta_Resume.pdf',
  github: 'https://github.com/pranaygupta08',
  stats: [
    { value: '8+ yrs', label: 'Program management experience' },
    { value: '27%', label: 'On-time delivery lift (3 mos)' },
    { value: '24%', label: 'YoY incident reduction' },
    { value: '500+', label: 'Mentorship mins on ADPList' },
  ],
  aboutTabs: [
    {
      id: 'what-i-do',
      label: 'What I Do',
      eyebrow: 'Execution & Alignment',
      headline: 'I bring clarity, telemetry, and rhythm to cross-functional engineering programs.',
      description:
        'At Autodesk, I lead cross-organizational initiatives uniting engineering, product, and client services—combining structured agile foundations with modern AI-assisted telemetry and automation.',
      points: [
        'Built a unified engineering telemetry dashboard (with Claude Code) tracking cycle time, incident rate, and AI adoption.',
        'Automated customer escalations with Power Automate, cutting critical issue response time by 25%.',
        'Improved Info360 Asset® on-time delivery by 27% and reduced rework/delays by 30% in 3 months.',
      ],
    },
    {
      id: 'why-i-do-it',
      label: 'Why I Do It',
      eyebrow: 'Systems Thinking',
      headline: 'Good structure gives smart people room to do their best work.',
      description:
        'Too much time in tech gets lost to unclear handoffs, missing context, and reactive firefighting. I love building durable systems—from DoR/DoD templates to blameless post-mortems—that scale effortlessly.',
      points: [
        'Established blameless post-mortem practices that reduced incidents by 24% YoY.',
        'Led SDLC migration from Azure DevOps to Jira/GitHub across Azure and AWS workflows.',
        'Introduced architecture onboarding, DoD, and DoR templates so growing teams share one language.',
      ],
    },
    {
      id: 'beyond-the-office',
      label: 'Beyond The Office',
      eyebrow: 'Mentorship & Leadership',
      headline: 'Mentoring, writing, teaching, and competing on the table tennis court.',
      description:
        'Outside day-to-day program delivery, I mentor aspiring PMs and TPMs on ADPList, write reflections on career crossroads, and stay energized through community and sport.',
      points: [
        'Active mentor on ADPList with 500+ minutes of 1:1 sessions completed.',
        'Former TA for Innovation & Entrepreneurship at Duke Fuqua Business School.',
        'Competed in divisional and regional table tennis tournaments representing Duke University.',
      ],
    },
  ],
  experience: [
    {
      company: 'Autodesk',
      role: 'Senior Technical Program Manager (P3)',
      location: 'San Francisco, CA',
      period: 'May 2023 – Present',
      summary:
        'Leading cross-org programs, engineering telemetry, SDLC modernization, and operational excellence across cloud-native product teams.',
      metrics: ['+27% On-time delivery', '−30% Delays & rework', '−25% Issue response', '−24% YoY incidents'],
      highlights: [
        'Built and rolled out a unified engineering telemetry dashboard (built with Claude Code) uniting cycle time, incident rate, and AI adoption metrics.',
        'Spearheaded a 4-month launch across 5 teams for a capacity-based Info360 business model, delivering on schedule and unlocking new revenue.',
        'Automated Water Lifecycle customer escalations with Microsoft Power Automate, reducing critical issue response time by 25%.',
        'Led strategic SDLC migration from Azure DevOps to Jira/GitHub and instituted dependency tracking, milestone gates, DoD/DoR, and architecture onboarding templates.',
      ],
    },
    {
      company: 'BlackRock',
      role: 'Associate, Technical Program Manager',
      location: 'Mumbai, India',
      period: 'Jan 2018 – Jun 2022',
      summary:
        'Directed enterprise big-data platform delivery, cloud modernization, vendor transitions, and observability across global teams.',
      metrics: ['50+ Partner teams', '5 Azure clusters', '$500K Vendor transition', '~5,000 Internal users'],
      highlights: [
        'Directed end-to-end delivery of a global data analytics platform, leading a 5-member core team and aligning 50+ partner teams.',
        'Delivered 5 enterprise-scale Hadoop clusters on Azure with automated Ansible and Terraform provisioning.',
        'Collaborated with 2 external vendors on a $500K transition replacing Hortonworks Data Platform, supporting ~1,500 TB of big data.',
        'Co-led security enhancements across 4 Data Centers (1,000+ users) and supported Kubernetes, CI/CD, and Splunk observability for ~5,000 internal users.',
      ],
    },
  ],
  education: [
    {
      school: 'Duke University',
      degree: 'Master of Engineering Management',
      location: 'Durham, NC',
      period: 'Aug 2022 – Dec 2023',
      detail: 'GPA: 3.9 / 4.0 · TA, Innovation & Entrepreneurship (Fuqua) · Table Tennis Team',
    },
    {
      school: 'Vellore Institute of Technology',
      degree: 'B.Tech, Computer Science Engineering',
      location: 'Vellore, India',
      period: 'Jun 2014 – May 2018',
      detail: 'GPA: 3.8 / 4.0',
    },
  ],
  skillGroups: [
    {
      category: 'Program & Product',
      items: ['Roadmap Planning', 'Risk Management', 'Stakeholder Alignment', 'Change Management', 'User Stories', 'Cost Control', 'Customer Success'],
    },
    {
      category: 'Technical & Cloud',
      items: ['AWS', 'Azure', 'Kubernetes', 'Terraform', 'Ansible', 'SQL', 'Python', 'Hadoop', 'Splunk', 'Datadog', 'Dynatrace'],
    },
    {
      category: 'AI & Delivery Tools',
      items: ['Claude Code', 'GitHub Copilot', 'Prompt Engineering', 'Jira', 'GitHub', 'Power BI', 'Power Automate', 'Confluence', 'Figma'],
    },
    {
      category: 'Certifications',
      items: ['PMI – Project Management Professional (PMP)', 'SAFe® – Lean Portfolio Management', 'Microsoft – Azure Fundamentals'],
    },
  ],
  pillars: [
    {
      title: 'Cross-Functional Delivery',
      description: 'Aligning engineering, product, and support around clear milestones, dependencies, and ownership.',
      icon: 'layers',
    },
    {
      title: 'AI & Engineering Telemetry',
      description: 'Turning cycle time, incident trends, and AI adoption into actionable leadership reviews.',
      icon: 'spark',
    },
    {
      title: 'Process & Templating',
      description: 'DoR/DoD frameworks and architecture templates that scale cleanly as teams grow.',
      icon: 'grid',
    },
    {
      title: 'Customer Impact',
      description: 'Automating escalations and tightening feedback loops that protect customer trust.',
      icon: 'compass',
    },
  ],
};
