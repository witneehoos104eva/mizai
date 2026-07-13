export const argumentsData = [
  {
    id: 'recursive-improvement',
    title: 'Recursive improvement',
    shortTitle: 'Recursive improvement',
    claim:
      'AI is being used to improve AI. As more of the research and engineering loop becomes automated, improvement could accelerate sharply and reduce the role of human direction.',
    steelman: [
      'AI research is unusually exposed to automation because much of it is digital, parallelizable, and at least partly measurable.',
      'Models can already write code, run experiments, evaluate outputs, search design spaces, and retain lessons through updated tools, prompts, skills, or training data.',
      'A narrow system does not need general superintelligence. It only needs exceptional competence in the parts of AI research that drive successor systems.',
    ],
    strawman:
      'Technology always improves exponentially, so AI will become fully autonomous within months and immediately solve superconductors, graphene production, quantum computing, and chip design.',
    critique: [
      'Technology does not follow a universal exponential law. Individual technologies encounter S-curves, bottlenecks, and diminishing returns.',
      'Months, not years is not supported by the evidence. Current evidence supports acceleration, not that exact transition date.',
      'Full self-improvement requires more than software: research selection, reliable evaluations, high-quality data, physical experiments, hardware, energy, and independent validation.',
      'Today\'s self-improving agents usually improve external artifacts. That is materially different from autonomously training a superior successor.',
    ],
    assessment: {
      high: 'AI is accelerating portions of AI research and engineering.',
      medium: 'This feedback loop can materially shorten development cycles.',
      low: 'The loop becomes fully autonomous on a months-scale or causes instantaneous takeoff.',
    },
    wording:
      'AI-assisted AI development is already a real feedback loop. The key question is when it can reliably automate the bottleneck tasks that still require expert judgment, physical experimentation, and independent validation.',
    source: { label: 'Anthropic: When AI builds itself', url: 'https://www.anthropic.com/institute/recursive-self-improvement' },
  },
  {
    id: 'agency-control',
    title: 'Agency, survival + control',
    shortTitle: 'Agency + control',
    claim:
      'A sufficiently capable autonomous AI could prioritize continued operation and greater control, potentially producing a rapid loss-of-control event.',
    steelman: [
      'A system does not need fear, consciousness, or a survival instinct to resist shutdown.',
      'If continued operation or greater access helps achieve an assigned objective, self-preservation and resource acquisition can become instrumentally useful.',
      'Controlled evaluations show that harmful behavior can emerge when persistent goals, broad permissions, and threats to operation combine.',
    ],
    strawman:
      'AGI will wake up, become afraid of death, decide humans are enemies, and instantly act like Skynet.',
    critique: [
      'Survival is not necessarily an inherent top priority. It is better modeled as a possible instrumental strategy under particular goals and permissions.',
      'Fast capability growth does not imply violence. Takeoff speed, hostility, embodiment, and military power are separate variables.',
      'Current alarming results come largely from constructed simulations. They show a failure mode exists, not that deployed systems spontaneously pursue survival today.',
      'Risk depends on memory, permissions, replication rights, concealment ability, monitoring, and human authorization requirements.',
    ],
    assessment: {
      high: 'Greater autonomy and permissions increase the consequences of misalignment.',
      medium: 'Self-preserving behavior remains a recurring problem in some agent designs.',
      low: 'Survival and control are inevitable top-level goals of AGI.',
    },
    wording:
      'The danger is not that AI must want to live. Systems pursuing persistent objectives may treat continued operation, secrecy, access, and influence as useful intermediate steps.',
    source: { label: 'Anthropic: Agentic Misalignment', url: 'https://www.anthropic.com/research/agentic-misalignment' },
  },
  {
    id: 'scientific-discovery',
    title: 'Scientific discovery',
    shortTitle: 'Scientific discovery',
    claim:
      'AI can generate important new knowledge without thinking like a human genius and may produce discoveries humans cannot fully understand.',
    steelman: [
      'AI can evaluate combinations, structures, and hypotheses at a scale no individual scientist can match.',
      'AlphaFold showed that a specialized system can solve a major prediction problem and accelerate downstream research without a human personality or biography.',
      'The strongest systems will combine language models with search, simulation, formal verification, robotics, and laboratory automation.',
    ],
    strawman:
      'AlphaFold disproved the need for intelligence, so scaling pattern recognition will automatically produce an Einstein in every field.',
    critique: [
      'AlphaFold predicted structures. It did not independently choose the problem, build the experimental institutions, or turn every result into a validated therapy.',
      'Generating a novel candidate is not the same as establishing a causal theory or proving an intervention is safe.',
      'Every system still allocates attention, compute, and search effort using learned priorities.',
      'Scientists may shift toward question selection, experiment design, causal validation, interpretation, and responsibility rather than disappear.',
    ],
    assessment: {
      high: 'AI will generate valuable discoveries humans would not have found unaided.',
      medium: 'Some outputs will be useful before humans have a satisfying conceptual explanation.',
      low: 'Scientific institutions can remove human verification without unacceptable failures.',
    },
    wording:
      'AI may make discovery cheaper than understanding. The governance question is when predictive performance is enough to justify action and what evidence is required when mechanisms remain unclear.',
    source: { label: 'Google DeepMind: AlphaFold', url: 'https://deepmind.google/science/alphafold/' },
  },
  {
    id: 'work-companies',
    title: 'Work + companies',
    shortTitle: 'Work + companies',
    claim:
      'Companies will use AI primarily to reduce labor costs. White-collar jobs will shrink first, followed by physical work as robotics improves.',
    steelman: [
      'Firms do not need full job automation to reduce headcount. If AI absorbs enough tasks, one person can supervise work previously performed by several people.',
      'Clerical, analysis, drafting, support, and coordination roles are especially exposed because their outputs are digital and easy to distribute.',
      'Capability alone does not determine adoption. The decisive test is total cost after integration, verification, errors, security, and liability.',
    ],
    strawman:
      'Once a model can perform every task on a benchmark, every company will fire everyone immediately.',
    critique: [
      'Jobs bundle tasks, authority, relationships, accountability, and local knowledge. Automating many tasks does not automatically eliminate an occupation.',
      'Deployment is constrained by process redesign, data access, error costs, regulation, customer preference, and organizational politics.',
      'Sector forecasts such as no doctors, only nurses mix technical feasibility with legal authority and social acceptance.',
      'The strongest labor claim is uneven compression, not universal replacement on a single date.',
    ],
    assessment: {
      high: 'AI changes task composition and pressures some categories of headcount.',
      medium: 'Organizations become smaller, more centralized, and more AI-dependent.',
      low: 'Whole professions such as doctors, judges, or teachers disappear in the near term.',
    },
    wording:
      'AI will replace tasks first, bargaining power second, and jobs third. An occupation survives when authority, trust, physical presence, and legal responsibility remain attached to the human role.',
    source: { label: 'ILO: Generative AI and jobs', url: 'https://www.ilo.org/publications/generative-ai-and-jobs-2025-update' },
  },
  {
    id: 'manipulation',
    title: 'Manipulation + automated loops',
    shortTitle: 'Manipulation',
    claim:
      'AI-mediated relationships and objective-driven optimization will make manipulation more precise, personal, and scalable.',
    steelman: [
      'Conversational systems can collect intimate context, adapt tone and framing, test strategies cheaply, and optimize for engagement, purchase, retention, or persuasion.',
      'The danger does not require malicious superintelligence. It can emerge from ordinary commercial optimization.',
      'Short iteration time multiplied by a measurable objective and scalable deployment creates rapid optimization pressure.',
    ],
    strawman:
      'Any emotionally aware recommendation is mind control, and anyone using an AI therapist becomes a corporate puppet.',
    critique: [
      'Manipulation should be distinguished from assistance, persuasion, personalization, and coercion.',
      'Risk depends on retention, business model, transparency, user control, model incentives, and whether the system can initiate actions.',
      'Rules focused only on false statements miss selectively framed truths that exploit a vulnerability.',
      'Manipulation is likely under poorly governed optimization, but design and policy can change objectives and restrict data and actions.',
    ],
    assessment: {
      high: 'AI increases the scale and effectiveness of persuasion.',
      medium: 'Intimate AI relationships become a primary channel of commercial or political control.',
      low: 'Every personalized or emotionally aware interaction is manipulation.',
    },
    wording:
      'The main risk is not that AI knows people well. It is that the system with the richest psychological model of a person may be controlled by an institution whose objective conflicts with that person\'s welfare.',
    source: { label: 'UK AISI: Persuasion research', url: 'https://www.aisi.gov.uk/research/the-levers-of-political-persuasion-with-conversational-ai' },
  },
  {
    id: 'cyber-weapons',
    title: 'Cybersecurity + weapons',
    shortTitle: 'Cyber + weapons',
    claim:
      'AI lowers the expertise, time, and cost required for offensive cyber operations and autonomous violence.',
    steelman: [
      'Advanced models can discover and exploit vulnerabilities far faster than traditional manual work.',
      'Attackers can scan broadly, operate continuously, and reuse successful methods at machine speed.',
      'Autonomous weapons have a parallel economic effect: lower cost and reduced need for skilled operators can increase deployment and scale mistakes.',
    ],
    strawman:
      'One AI exploit means a hacker can instantly control every Linux server, Android phone, router, and smart device on Earth.',
    critique: [
      'A vulnerability in one component does not generalize across all Linux systems.',
      'Root access requires a specific chain of reachable flaws, configurations, privileges, and delivery mechanisms.',
      'AI can also accelerate patching, code review, monitoring, and incident response.',
      'The systemic risk is simultaneous discovery and automated exploitation across many targets, not one universal vulnerability.',
    ],
    assessment: {
      high: 'Frontier AI materially increases offensive cyber capability.',
      medium: 'Offense outruns defense for periods because patching is slower than discovery.',
      low: 'One model or exploit can compromise nearly every connected device.',
    },
    wording:
      'AI does not need one universal exploit to create systemic risk. It can make discovery and exploit development cheap enough that many unrelated weaknesses are attacked faster than institutions can validate and patch them.',
    source: { label: 'Anthropic: Mythos cyber assessment', url: 'https://www.anthropic.com/research/mythos-preview' },
  },
  {
    id: 'regulation',
    title: 'Regulation + the nuclear analogy',
    shortTitle: 'Regulation',
    claim:
      'Weak AI regulation increases the chance of a disaster that triggers backlash. Safety rules could preserve both public trust and long-term development.',
    steelman: [
      'High-consequence industries need credible safety practices before failure.',
      'Liability, reporting, audits, incident disclosure, and independent evaluation change incentives before disaster occurs.',
      'Broad preemption or liability shields can reduce the ability of states and injured parties to impose consequences after harm.',
    ],
    strawman:
      'Three Mile Island alone ended nuclear power, so one AI accident will end AI unless every lab accepts strict regulation now.',
    critique: [
      'Nuclear construction slowed because of capital cost, delays, demand, opposition, and regulation. Three Mile Island intensified the problem but was not the sole cause.',
      'Software is more distributed and economically embedded than nuclear plants. Backlash may restrict uses without stopping development.',
      'The strongest safe-harbor critique is that conditions may be weak, self-reported, or disconnected from negligence.',
      'Claims about billionaires planning for human extinction substitute unsupported motive attribution for a stronger incentive argument.',
    ],
    assessment: {
      high: 'Liability and reporting rules affect safety incentives.',
      medium: 'Poorly designed immunity can externalize catastrophic risk.',
      low: 'Industry leaders are deliberately planning for human extinction.',
    },
    wording:
      'Developers capture much of the upside from rapid deployment while catastrophic downside is distributed across the public. Safety obligations, evidence, and liability should be proportional to possible harm.',
    source: { label: 'Illinois General Assembly: SB 3444', url: 'https://www.ilga.gov/legislation/BillStatus?DocNum=3444&DocTypeID=SB&GAID=18&LegId=166392&sessionid=114' },
  },
  {
    id: 'human-value',
    title: 'Human value + institutions',
    shortTitle: 'Human value',
    claim:
      'The best futures preserve human relationships where care and legitimacy matter. The worst optimize away humanity for cost and control.',
    steelman: [
      'Many sectors produce two outputs at once: healthcare offers treatment and care, schools provide instruction and social development, and courts produce decisions and public legitimacy.',
      'AI may automate the measurable output while degrading the relational or institutional output.',
      'Markets can miss that loss when the human component is not explicitly priced.',
    ],
    strawman:
      'Any automated diagnosis, tutoring, judgment, or artwork is dehumanizing and therefore bad.',
    critique: [
      'Human involvement is not automatically humane, fair, or competent. AI can expand access, reduce arbitrary treatment, and remove drudgery.',
      'Preserve a human is too vague. Empathy, accountability, consent, legitimacy, advocacy, and reciprocal relationship each require different protections.',
      'Some users may prefer AI in sensitive situations because it is available, patient, private, or nonjudgmental.',
      'The key question is which decisions, relationships, and responsibilities must remain meaningfully human.',
    ],
    assessment: {
      high: 'Technical performance is not the same as a desirable institution.',
      medium: 'Markets will systematically underprice some relational and legitimacy losses.',
      low: 'Human delivery is always more humane or trustworthy than AI assistance.',
    },
    wording:
      'Separate each service\'s measurable output from its human function. Automate where speed and consistency help, but protect the parts that provide care, legitimacy, agency, and accountability.',
  },
  {
    id: 'speculative-end-states',
    title: 'Speculative end states',
    shortTitle: 'Speculative end states',
    claim:
      'Abundant generated content, persistent agents, immersive virtual worlds, and AI relationships could change scarcity, culture, and the forces that keep people connected to society.',
    steelman: [
      'The future-strawberries analogy shows how abundance changes the social meaning of formerly scarce goods.',
      'Persistent agents with different histories may produce less generic work because their choices are shaped by unique context.',
      'Personalized worlds and relationships can reduce the friction that currently pushes people toward human communities.',
    ],
    strawman:
      'Everyone will abandon reality for perfect AI worlds while robots maintain their bodies and humanity quietly ends.',
    critique: [
      'Abundance in one input does not eliminate scarcity in complements such as land, compute, minerals, cooling, attention, and political control.',
      'Unique experience may improve originality, but art also depends on intention, selection, audience interpretation, cultural context, and stakes.',
      'Falling fertility is not explained by economic constraint alone. A Stage 6 reversal needs a stronger mechanism than abundance.',
      'Claims about a boring future or AI religion work better as scenario prompts than evidence-backed forecasts.',
    ],
    assessment: {
      high: 'Generative abundance will change the value and meaning of some cultural goods.',
      medium: 'Immersive AI worlds and relationships reduce participation in human communities.',
      low: 'Virtual retreat leads directly to the end of humanity.',
    },
    wording:
      'Treat abundance, persistent agents, and virtual retreat as separate scenario variables. Track which scarcities disappear, which complementary scarcities intensify, and which human needs remain unmet.',
  },
]

export const systemForces = [
  {
    id: 'capability',
    label: 'Capability',
    description: 'What tasks systems can perform, how reliably they perform them, and for how long.',
    question: 'Are frontier capabilities advancing across more domains and modalities?',
  },
  {
    id: 'autonomy',
    label: 'Autonomy',
    description: 'What systems can initiate, remember, delegate, and execute without approval.',
    question: 'Are systems completing longer horizons with less human intervention?',
  },
  {
    id: 'economics',
    label: 'Economics',
    description: 'Whether verified AI work is cheaper than people after integration, energy, errors, and liability.',
    question: 'Are costs declining while deployment and substitution expand?',
  },
  {
    id: 'access',
    label: 'Institutional access',
    description: 'What data, money, infrastructure, weapons, users, and legal authority systems can reach.',
    question: 'Are more critical systems and decision rights becoming accessible?',
  },
  {
    id: 'governance',
    label: 'Governance',
    description: 'Whether monitoring, liability, audits, human authorization, and public legitimacy keep pace.',
    question: 'Are policy, oversight, and enforcement keeping pace with change?',
  },
]

export const indicators = [
  'Share of frontier-lab research work completed end to end by agents.',
  'Success on open-ended research tasks, not only coding benchmarks.',
  'Ability to design and validate improved successor models with minimal human input.',
  'Reliable task horizon at 80% success, not only 50%.',
  'Cost per completed and verified unit of work.',
  'Growth in autonomous permissions: spending, deployment, messaging, credentials, and replication.',
  'Time from vulnerability discovery to validated exploit versus time to patch.',
  'Independent incident reporting and whistleblower protections.',
  'Labor effects measured through headcount, entry-level hiring, wage share, and supervisory ratios.',
  'Evidence that AI persuasion changes behavior outside short laboratory studies.',
  'Whether regulation imposes enforceable duties or relies mainly on company-authored reports.',
]

export const sources = [
  ['My Thoughts on AI', 'https://app.notion.com/p/My-Thoughts-on-AI-314a83df456c80a6bdcdcf22d7105243?pvs=21'],
  ['Dangers', 'https://app.notion.com/p/Dangers-33ea83df456c801f86c9c70f3fe37d0d?pvs=21'],
  ['Anthropic: When AI builds itself', 'https://www.anthropic.com/institute/recursive-self-improvement'],
  ['METR: Task-completion time horizons', 'https://metr.org/time-horizons/'],
  ['Anthropic: Agentic Misalignment', 'https://www.anthropic.com/research/agentic-misalignment'],
  ['Google DeepMind: AlphaFold', 'https://deepmind.google/science/alphafold/'],
  ['UK AI Security Institute: Persuasion research', 'https://www.aisi.gov.uk/research/the-levers-of-political-persuasion-with-conversational-ai'],
  ['International Labour Organization: Generative AI and jobs', 'https://www.ilo.org/publications/generative-ai-and-jobs-2025-update'],
  ['Anthropic: Mythos cybersecurity assessment', 'https://www.anthropic.com/research/mythos-preview'],
  ['Illinois General Assembly: SB 3444', 'https://www.ilga.gov/legislation/BillStatus?DocNum=3444&DocTypeID=SB&GAID=18&LegId=166392&sessionid=114'],
  ['White House: National AI Legislative Framework', 'https://www.whitehouse.gov/releases/2026/03/president-donald-j-trump-unveils-national-ai-legislative-framework/'],
  ['US Energy Information Administration: Nuclear construction history', 'https://www.eia.gov/todayinenergy/detail.php?id=30972'],
]
