export const portfolio = {
  profile: {
    role: 'Engineering Leadership & AI Transformation',
    intro:
      'I bring together people, architecture and AI to transform how enterprise software is built, governed and delivered.',
    contact:
      'Open to conversations around engineering leadership, enterprise AI transformation, architecture and strategic technology opportunities.',
    resume: '/Alfred_Paul_2026_27.pdf',
    email: 'mailto:alfred.v.paul@gmail.com',
    linkedin: 'https://www.linkedin.com/in/alfred-paul-56438454/',
    github: 'https://github.com/ALFRED-LUCIFER',
    brand: 'Engineering leadership · Dubai, UAE',
    statement:
      'Building high-performing teams. Engineering intelligent systems. Delivering meaningful outcomes.',
    philosophy: 'Learn. Adapt. Change. Repeat.',
    philosophyDetail:
      'I give teams clear ownership, coach them through change, and use evidence from delivery to improve how we work.',
    portrait: '/images/alfred-paul-about.jpg',
    logo: '/images/apex-logo-dark.png',
  },
  stages: [
    {
      name: 'Intake',
      title: 'Define the brief',
      owner: 'Product owner + engineering',
      description:
        'Clarify the business goal, constraints, and acceptance criteria in Jira before allocating work.',
      target: 'case-orchestration',
      label: 'See Jira-to-code delivery',
    },
    {
      name: 'Architect',
      title: 'Set system boundaries',
      owner: 'Engineering lead + team',
      description:
        'Review existing contracts and dependencies, then record the decisions that shape the change.',
      target: 'case-knowledge-graph',
      label: 'Explore architecture context',
    },
    {
      name: 'Build',
      title: 'Run the agent harness',
      owner: 'Engineering + agents',
      description:
        'Give each task scoped tools and context. Record progress so another engineer can pick up or review the change.',
      target: 'note-harness',
      label: 'Read the harness guide',
    },
    {
      name: 'Verify',
      title: 'Collect review evidence',
      owner: 'QA + engineering',
      description:
        'Run tests and conformance checks. Attach the results to the change so reviewers can inspect them.',
      target: 'case-review-gates',
      label: 'See verification and review',
    },
    {
      name: 'Govern',
      title: 'Make the release decision',
      owner: 'Human reviewer',
      description:
        'An accountable engineer reviews the evidence and decides whether the change is ready to ship.',
      target: 'note-governance',
      label: 'Read about human approval',
    },
    {
      name: 'Deliver',
      title: 'Release and learn',
      owner: 'Engineering + operations',
      description:
        'Ship through CI/CD, monitor outcomes, and feed regressions and operational findings into the next iteration.',
      target: 'note-evals',
      label: 'Read about evaluation',
    },
  ],
  cases: [
    {
      id: 'ai-adoption',
      title: 'Rolling out governed AI delivery at LiSEC',
      category: 'Leadership',
      status: 'Team initiative',
      summary:
        'How I introduced AI-assisted development across a 20-engineer team while keeping review and release ownership with engineers.',
      challenge:
        'A distributed engineering team needed consistent ways to adopt AI tools, coach engineers, and manage the quality of AI-assisted changes.',
      approach:
        'Led the introduction of GitHub Copilot, Cursor, and Claude Agent SDK. Defined usage and code-review guidelines, ran enablement sessions for Engineering, Product, and QA, and added evidence and approval to the workflow.',
      outcome:
        'The rollout established shared review guidelines, repeatable coaching and explicit approval ownership for AI-assisted changes.',
      stack: [
        'Team enablement',
        'Engineering governance',
        'GitHub Copilot',
        'Cursor',
        'Claude Agent SDK',
      ],
      related: [
        'case-review-gates',
        'case-orchestration',
        'section-leadership',
      ],
      ownership:
        'Led adoption, team enablement, and review policy across engineering, Product, and QA.',
      execution:
        'Introduced Copilot, Cursor, and the Claude Agent SDK in the team’s existing development workflow. Coached engineers and set review guidelines.',
      lesson:
        'Establish a baseline and measurement period before expanding rollout so delivery and quality changes can be assessed together.',
    },
    {
      id: 'nexus',
      title: 'NEXUS',
      category: 'AI delivery',
      status: 'Platform concept',
      summary:
        'A personal platform design for coordinating AI-assisted engineering with explicit ownership and review.',
      challenge:
        'Agent-assisted work needs enough context to progress and enough evidence for an engineer to approve it.',
      ownership:
        'Defined the platform vision, job lifecycle and approval points.',
      approach:
        'Designed typed work requests, staged verification and human review before changes are merged.',
      execution:
        'Outlined how jobs, architecture decisions, tests and pull requests would connect.',
      outcome:
        'The design defines the responsibilities and evidence needed for each handoff.',
      lesson:
        'Start with a repeatable task and measure review effort before expanding the workflow.',
      stack: ['Platform design', 'Agent orchestration', 'Human oversight'],
      related: ['case-orchestration', 'note-governance'],
    },
    {
      id: 'industrial-scanning',
      title: 'Industrial scanning discovery',
      category: 'Product ownership',
      status: 'MVP initiative',
      summary:
        'A manufacturing workflow explored with Product, Service and engineering.',
      challenge:
        'The team needed to agree on the operator problem and validate a workable scanning experience.',
      ownership:
        'Worked across discovery, product framing and hands-on prototyping.',
      approach:
        'Used stakeholder conversations to clarify the workflow and choose what the first prototype needed to prove.',
      execution:
        'Translated feedback into a focused MVP scope and reviewed the concept with relevant teams.',
      outcome: 'Gave stakeholders a concrete workflow to discuss and refine.',
      lesson:
        'Bring the people who use and support the workflow into discovery early.',
      stack: ['Product discovery', 'Industrial software', 'Prototyping'],
      related: ['section-leadership', 'section-career'],
    },
    {
      id: 'industrial-design',
      title: 'Industrial design workflow',
      category: 'Product ownership',
      status: 'MVP initiative',
      summary:
        'Exploring how software can support a design-to-production workflow.',
      challenge:
        'A manufacturing workflow needed clearer software boundaries and a tangible starting point for delivery.',
      ownership: 'Contributed to solution framing and MVP development.',
      approach:
        'Mapped the workflow with product and domain stakeholders to establish an implementable scope.',
      execution:
        'Used an early prototype to make system boundaries and workflow assumptions visible.',
      outcome: 'Created a concrete basis for deciding what to validate next.',
      lesson:
        'Review workflow assumptions with domain stakeholders before broadening the build.',
      stack: ['CAD/CAM', 'Industrial software', 'Solution design'],
      related: ['section-leadership', 'section-career'],
    },
    {
      id: 'orchestration',
      title: 'From Jira ticket to reviewed code',
      category: 'AI delivery',
      status: 'Internal system',
      summary:
        'A governed delivery workflow that translates requirements into an implementation plan, then coordinates code, test, and review agents.',
      challenge:
        'Engineers needed a repeatable way to convert Jira requirements into reviewed changes while preserving the team’s standards and sign-off.',
      approach:
        'Used Claude Agent SDK and MCP to read requirements, plan work, and coordinate specialist agents for implementation, unit tests, browser tests, and review.',
      outcome:
        'The workflow brings code, test evidence, and review findings together for an engineer to inspect and approve.',
      stack: ['Claude Agent SDK', 'MCP', 'TypeScript', 'Jira', 'Cypress'],
      related: ['note-harness', 'case-review-gates'],
      ownership:
        'Designed and built the orchestration platform and its human review boundaries.',
      execution:
        'Connected Jira requirements to planning, specialist execution, test runs, and one reviewed change record.',
      lesson:
        'Define the handoff and acceptance criteria so parallel agents work from the same assumptions.',
    },
    {
      id: 'agent-job-scheduler',
      title: 'Agent Job Scheduler',
      category: 'AI delivery',
      status: 'Internal platform',
      summary:
        'A defined entry point for starting eligible development work from Jira.',
      challenge:
        'Product owners and other stakeholders needed a way to start development from a well-defined ticket without depending on one developer’s local setup.',
      approach:
        'Created a scheduler that uses agreed requirements as the entry point for development work.',
      outcome:
        'Product owners gained a defined path to start eligible engineering work from Jira.',
      stack: ['Jira', 'Job scheduling', 'Developer tooling'],
      related: ['case-orchestration', 'note-harness', 'section-workflow'],
      ownership:
        'Built the scheduler and designed how product owners initiate well-defined work.',
      execution:
        'Separated job intake from the individual developer’s environment and coordinated the work through existing developer tools.',
      lesson:
        'Define job eligibility and recovery behavior before extending scheduling to more teams.',
    },
    {
      id: 'enterprise-mcp',
      title: 'Enterprise MCP for Jira & Confluence',
      category: 'Enterprise systems',
      status: 'Internal system',
      summary:
        'A governed bridge between AI tooling and on-premises tickets and documentation.',
      challenge:
        'Requirements and prior decisions lived in existing service and documentation tools.',
      approach:
        'Used a Model Context Protocol integration to give assistants scoped access to work and support context.',
      outcome:
        'Assistants can use existing tickets and documentation to answer questions and plan work against the team’s source material.',
      stack: [
        'MCP',
        'Copilot Studio',
        'Jira REST API',
        'Confluence REST API',
        'Python',
      ],
      related: ['note-mcp', 'case-orchestration'],
      ownership:
        'Led the design and implementation of Jira and Confluence integrations.',
      execution:
        'Connected the assistant to predefined ticket and documentation capabilities.',
      lesson:
        'Review downstream inference and logging paths during a data flow assessment.',
    },
    {
      id: 'rag',
      title: 'Enterprise knowledge assistant',
      category: 'Enterprise systems',
      status: 'Internal system',
      summary: 'A bilingual knowledge assistant for technical documentation.',
      challenge:
        'Support teams needed a faster way to find answers across a large collection of technical manuals.',
      approach:
        'Built a LangChain and OpenAI retrieval pipeline with semantic search and document grounding.',
      outcome:
        'Teams can look up relevant manual passages and follow citations back to the source.',
      stack: ['Python', 'LangChain', 'OpenAI', 'Vector search'],
      related: ['note-rag', 'note-evals'],
      ownership:
        'Led delivery of the knowledge platform for technical support and engineering users.',
      execution:
        'Indexed technical manuals in two languages and connected retrieval to a conversational interface with source citations.',
      lesson:
        'Maintain a bilingual evaluation set and check retrieval quality when documentation changes.',
    },
    {
      id: 'knowledge-graph',
      title: 'Knowledge graph for code navigation',
      category: 'AI delivery',
      status: 'Internal system',
      summary:
        'Repository context organized around modules, contracts, owners, and dependencies.',
      challenge:
        'Agents spent working context discovering which files and teams owned the code they needed to change.',
      approach:
        'Modeled repository relationships as a knowledge graph and exposed structured queries through MCP.',
      outcome:
        'Agents can identify relevant modules and dependencies before opening source files.',
      stack: ['TypeScript', 'MCP', 'AST parsing', 'Knowledge graphs'],
      related: ['note-context', 'note-mcp'],
      ownership:
        'Designed how coding agents discover the right repository modules and dependencies.',
      execution:
        'Modeled module and ownership relationships and exposed structured navigation queries through MCP.',
      lesson:
        'Keep ownership metadata current as the repository and teams evolve.',
    },
    {
      id: 'review-gates',
      title: 'AI governance & review gates',
      category: 'AI delivery',
      status: 'Internal practice',
      summary:
        'Standards checks, automated scoring, and human approval on the same delivery path.',
      challenge:
        'Reviewers needed a consistent way to spot architecture drift and enforce standards on AI-assisted changes.',
      approach:
        'Layered automated checks and review scoring alongside required human sign-off. Used architecture decisions to define what reviewers should check.',
      outcome:
        'Reviewers receive a record of the checks that ran and the evidence they need to make the release decision.',
      stack: ['GitHub Actions', 'TypeScript', 'ADRs', 'Code review'],
      related: ['note-governance', 'note-evals'],
      ownership:
        'Defined quality expectations, review ownership, and human approval for AI-assisted changes.',
      execution:
        'Combined automated checks, review scores, and test evidence in a workflow that an engineer could inspect before release.',
      lesson:
        'Keep review criteria tied to genuine risk and present evidence where reviewers already work.',
    },
    {
      id: 'awesome-skills',
      title: 'Awesome Skills Copilot',
      category: 'AI delivery',
      status: 'Developer tooling',
      summary:
        'Reusable agents, skills, and hooks for GitHub Copilot and Claude Code.',
      challenge:
        'Coding agents needed repeatable task instructions and a reliable way to run checks during longer sessions.',
      approach:
        'Packaged reusable instructions, specialist agents, and hooks around planning, context, testing, and review.',
      outcome:
        'Developers can apply the same patterns across repositories and adapt them to local engineering rules.',
      stack: ['GitHub Copilot', 'Claude Code', 'MCP', 'Shell'],
      related: ['note-harness', 'note-context'],
      ownership:
        'Packaged reusable practices to make governed AI-assisted work easier to adopt.',
      execution:
        'Documented specialist agents, task skills, and hooks around implementation and review.',
      lesson:
        'Keep shared instructions small and give repositories room to customize their checks.',
    },
    {
      id: 'dubai-spotter',
      title: 'Dubai Spotter V2',
      category: 'Products',
      status: 'Product engineering',
      summary:
        'Property intelligence CRM with web and mobile apps, geospatial search, and AI calling.',
      challenge:
        'Real estate teams needed a place to work with property data and follow up with leads across devices.',
      approach:
        'Built a TypeScript monorepo around a NestJS API, Next.js web app, and Expo apps. Used PostGIS for property search and Retell AI for calling.',
      outcome:
        'Property search, lead handling, and AI calling share one backend and a common type contract.',
      stack: [
        'NestJS',
        'Next.js',
        'Expo',
        'PostgreSQL',
        'PostGIS',
        'Retell AI',
      ],
      related: ['case-orchestration'],
      ownership:
        'Designed and implemented the shared application architecture across backend, web, and mobile.',
      execution:
        'Built a typed monorepo with geospatial search, shared service contracts, and AI-assisted calling.',
      lesson:
        'Measure the handoff from calling to follow-up to understand the value of automation.',
    },
    {
      id: 'velocityvote',
      title: 'VelocityVote',
      category: 'Products',
      status: 'Personal project',
      summary:
        'Real-time planning poker with anonymous reveal for distributed Agile teams.',
      challenge:
        'Distributed teams needed an easy way to estimate work together while reducing anchoring in the discussion.',
      approach:
        'Built a room-based voting flow with real-time synchronization and a shared reveal across participants.',
      outcome:
        'Teams can estimate with multiple card decks and reveal votes together without creating an account.',
      stack: ['React', 'Next.js', 'TypeScript', 'Pusher Channels'],
      related: ['section-career'],
      ownership:
        'Designed and built the real-time estimation experience and room workflow.',
      execution:
        'Synced votes across connected clients and added a shared reveal so teams could estimate before seeing peer votes.',
      lesson:
        'Prioritize the facilitator’s experience and make reconnect behavior easy to understand.',
    },
  ],
  notes: [
    {
      id: 'harness',
      title: 'What is an agent harness?',
      topic: 'Harness engineering',
      summary:
        'The runtime around a model that gives its actions tools, boundaries, and checks.',
      sections: [
        {
          heading: 'The model, the loop, and the harness',
          text: 'The model proposes the next action. The loop runs it and returns the result. The harness supplies permissions, tool definitions, context, progress state, and checks that end or pause execution.',
        },
        {
          heading: 'Where it shows up',
          text: 'In a delivery workflow, the harness controls what agents can access, records which steps have completed, and returns test evidence for review. The term also appears in my résumé as Harness, the separate CI/CD product.',
        },
      ],
      related: ['case-awesome-skills', 'case-orchestration'],
      source:
        'https://www.anthropic.com/research/effective-harnesses-for-long-running-agents',
      group: 'Agent engineering',
    },
    {
      id: 'mcp',
      title: 'MCP and enterprise tools',
      topic: 'Integrations',
      summary:
        'How AI applications access Jira, Confluence, and repository context through defined interfaces.',
      sections: [
        {
          heading: 'Expose named capabilities',
          text: 'Model Context Protocol connects AI applications to tools and context from external systems. A small set of explicit capabilities makes permissions and behavior easier to review.',
        },
        {
          heading: 'Choose the boundary',
          text: 'For enterprise integrations, grant only the operations each workflow needs. Distinguish read access to context from actions that modify tickets or records.',
        },
      ],
      related: ['case-enterprise-mcp', 'case-knowledge-graph'],
      source: 'https://modelcontextprotocol.io/',
      group: 'Context & knowledge',
    },
    {
      id: 'rag',
      title: 'RAG and grounded answers',
      topic: 'Enterprise AI',
      summary: 'Retrieve relevant source material before generating an answer.',
      sections: [
        {
          heading: 'Design for traceability',
          text: 'Retrieval-augmented generation finds relevant passages and provides them as context to the model. Link answers to the underlying material so readers can confirm what the source says.',
        },
        {
          heading: 'Evaluate retrieval separately',
          text: 'Use representative questions to check whether the system retrieved the right passages. Then check whether the answer followed those passages and handled missing material.',
        },
      ],
      related: ['case-rag', 'note-evals'],
      group: 'Context & knowledge',
    },
    {
      id: 'context',
      title: 'Context engineering & memory',
      topic: 'Agent reliability',
      summary:
        'Give each run the relevant knowledge and a useful record of what changed.',
      sections: [
        {
          heading: 'Retrieve at the point of use',
          text: 'Start with the task and the files or contracts it affects. A repository graph can identify the modules and dependencies worth reading.',
        },
        {
          heading: 'Leave durable handoffs',
          text: 'Record progress, decisions, verification results, and remaining work in artifacts a later session can inspect. This keeps a project moving between runs.',
        },
      ],
      related: ['case-knowledge-graph', 'note-harness'],
      source:
        'https://www.anthropic.com/research/effective-harnesses-for-long-running-agents',
      group: 'Agent engineering',
    },
    {
      id: 'orchestration',
      title: 'Prompting, agents & orchestration',
      topic: 'Agentic SDLC',
      summary: 'Choose the level of coordination the work actually requires.',
      sections: [
        {
          heading: 'Prototype',
          text: 'Use prompting to generate a draft and test an idea quickly. For a glass master data screen, that might mean producing an initial form and a record list.',
        },
        {
          heading: 'Feature and team',
          text: 'An agent can implement the feature, inspect its work, correct it, and verify the result. Orchestration adds explicit ownership, dependencies, review, and handoffs when multiple roles work together.',
        },
      ],
      related: ['case-orchestration', 'note-governance'],
      group: 'Orchestration',
    },
    {
      id: 'evals',
      title: 'Evaluations and observability',
      topic: 'Quality engineering',
      summary:
        'Define success, catch regressions, and use the evidence to improve the next run.',
      sections: [
        {
          heading: 'Make success measurable',
          text: 'Turn a few realistic cases into checks and record what good looks like. For a coding change, capture tests and standards check results. For RAG, include citation accuracy and coverage.',
        },
        {
          heading: 'Inspect the trends',
          text: 'Watch failure patterns, time to resolution, and run cost. Use those signals to decide whether to adjust context, tools, models, or test coverage.',
        },
      ],
      related: ['case-review-gates', 'case-rag', 'note-governance'],
      group: 'Governance',
    },
    {
      id: 'governance',
      title: 'Human approval & release governance',
      topic: 'Engineering leadership',
      summary:
        'Make release decisions explicit, evidence-based, and traceable.',
      sections: [
        {
          heading: 'Define the decision owner',
          text: 'The workflow can prepare a reviewed diff and attach test reports. Engineers remain responsible for reviewing trade-offs and approving whether a change can ship.',
        },
        {
          heading: 'Preserve the record',
          text: 'Capture the decision, the artifacts it was based on, and the release version so the team can review outcomes and learn from failures.',
        },
      ],
      related: ['case-review-gates', 'section-career'],
      group: 'Governance',
    },
    {
      id: 'tool-calling',
      title: 'How model tool calling works',
      topic: 'AI foundations',
      group: 'AI foundations',
      summary:
        'Trace the handoff between the model, the application, and an external tool.',
      sections: [
        {
          heading: 'A call is a request',
          text: 'A model can propose a structured tool call. The application decides whether to authorize it, executes the tool if appropriate, then returns the result to the model.',
        },
        {
          heading: 'Where I use it',
          text: 'In a Jira workflow, an assistant can request the current ticket and its acceptance criteria. The application owns access control and decides whether that workflow may change the ticket.',
        },
      ],
      related: ['note-mcp', 'note-harness', 'case-orchestration'],
    },
    {
      id: 'enablement',
      title: 'Introducing AI into an engineering team',
      topic: 'Enterprise AI leadership',
      group: 'Leadership',
      summary:
        'Define the outcome, pick a small starting point, and establish review ownership.',
      sections: [
        {
          heading: 'Start with real work',
          text: 'Choose a repeatable task the team can already review, then establish a shared usage pattern and coach the people using it.',
        },
        {
          heading: 'Track the change',
          text: 'Review delivery time, quality signals, and rework together. Use the findings to decide what to extend and what to revise.',
        },
      ],
      related: ['case-ai-adoption', 'note-governance'],
    },
    {
      id: 'models-tokens-embeddings',
      title: 'Models, tokens and embeddings',
      topic: 'AI foundations',
      group: 'AI foundations',
      summary:
        'How generation, context limits and semantic retrieval fit together.',
      sections: [
        {
          heading: 'Generation and retrieval',
          text: 'A language model predicts tokens from its context. An embedding model maps text to vectors so a retrieval layer can compare meaning and return relevant passages.',
        },
        {
          heading: 'A knowledge assistant example',
          text: 'In a technical manual assistant, use embeddings to find candidate passages, then spend the language model’s context budget on the material needed to answer the question.',
        },
      ],
      related: ['case-rag', 'note-rag'],
    },
    {
      id: 'skills-hooks-loops',
      title: 'Skills, hooks and agent loops',
      topic: 'Agent engineering',
      group: 'Agent engineering',
      summary:
        'Use reusable guidance, lifecycle events and bounded execution to keep agent work reviewable.',
      sections: [
        {
          heading: 'Instructions and enforcement',
          text: 'Skills package reusable guidance. Hooks run checks at known points, while the agent loop feeds tool outcomes back into the next decision. Keep execution limits and required checks in the host application.',
        },
        {
          heading: 'A delivery example',
          text: 'A repository skill can explain its test conventions. A verification hook can record the test result and make it available to an engineer reviewing the change.',
        },
      ],
      related: ['case-awesome-skills', 'note-harness'],
    },
    {
      id: 'enterprise-architecture-for-agents',
      title: 'Enterprise architecture for agentic delivery',
      topic: 'Architecture',
      group: 'Architecture',
      summary:
        'Give engineers and agents the same view of system boundaries and decisions.',
      sections: [
        {
          heading: 'Make decisions consumable',
          text: 'Record service ownership, architecture decisions and integration boundaries in the repository. Link requirements to the contracts affected by a change.',
        },
        {
          heading: 'Review at the boundary',
          text: 'Automate checks for well-defined rules. Ask an accountable reviewer to resolve changes that alter a domain boundary, access model or public contract.',
        },
      ],
      related: ['case-knowledge-graph', 'case-review-gates'],
    },
  ],
  career: [
    {
      period: 'Oct 2021 – present',
      title: 'Engineering Team Lead · Software Development & AI Initiatives',
      organization: 'LiSEC Automation Middle East · Dubai',
      summary:
        'Lead a 20-engineer cross-functional team across Dubai and Austria. Own technical architecture and end-to-end delivery, including hiring, onboarding, mentoring, and AI adoption with review standards.',
    },
    {
      period: 'Oct 2020 – Oct 2021',
      title: 'Senior Software Developer · Full-Stack & Cloud',
      organization: 'LiSEC Automation Middle East · Dubai',
      summary:
        'Delivered React and .NET applications, modernized legacy systems into modular services, and helped establish delivery routines with Product.',
    },
    {
      period: 'Sep 2013 – Oct 2020',
      title: 'Full-Stack Software Developer',
      organization: 'LiSEC Automation Middle East · Dubai',
      summary:
        'Built C# and .NET software for industrial glass automation and developed internal tools and reusable components for engineering teams.',
    },
  ],
  practice: [
    {
      title: 'Architecture',
      text: 'C4 views, architecture decision records, domain boundaries, and platform standards.',
    },
    {
      title: 'Team enablement',
      text: 'Mentoring, hiring, technical reviews, and AI adoption across Dubai and Austria.',
    },
    {
      title: 'Full-stack delivery',
      text: 'React, TypeScript, .NET, NestJS, Python, PostgreSQL, and Azure.',
    },
    {
      title: 'Quality & operations',
      text: 'Playwright, Cypress, GitHub Actions, Harness CI/CD, and Docker.',
    },
  ],
  education: [
    {
      label: 'Degree',
      title: 'B.E. in Computer Science',
      text: 'RGPV Technical University · Bhopal, India · 2008–2012',
    },
    {
      label: 'Continuing study',
      title: 'Enterprise agents and evaluations',
      text: 'Studying agent architecture, reliable tool integration, and evaluation for production workflows.',
    },
  ],
  impact: [
    {
      value: '13+',
      label: 'Years of experience',
    },
    {
      value: '20',
      label: 'Engineers led',
    },
    {
      value: '2',
      label: 'Countries',
    },
  ],
  leadership: [
    {
      focus: 'People',
      title: 'Develop teams',
      summary:
        'Lead hiring, onboarding, mentoring, and technical reviews across a 20-engineer team. Run hands-on AI sessions for engineering, Product, and QA.',
      target: 'section-career',
      label: 'See my career progression',
    },
    {
      focus: 'Architecture',
      title: 'Set direction',
      summary:
        'Own technical architecture and translate product and service needs into prototypes, system boundaries, and decisions the team can review.',
      target: 'case-knowledge-graph',
      label: 'Explore the repository architecture',
    },
    {
      focus: 'Enterprise AI',
      title: 'Guide adoption',
      summary:
        'Roll out AI tooling with use guidelines, coaching, code review standards, and a clear human approval path.',
      target: 'case-ai-adoption',
      label: 'Read the AI rollout case study',
    },
    {
      focus: 'Execution',
      title: 'Deliver with evidence',
      summary:
        'Build delivery workflows that connect requirements, test results, and release decisions. Make ownership explicit at each handoff.',
      target: 'case-review-gates',
      label: 'See quality and review gates',
    },
  ],
  businessImpact: [
    {
      value: '20',
      label: 'Engineering team',
      detail:
        'Frontend, backend and platform engineers across Dubai and Austria.',
    },
    {
      value: '2',
      label: 'Role progressions at LiSEC',
      detail: 'From developer to senior developer to engineering team lead.',
    },
  ],
}
