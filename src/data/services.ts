export interface ServiceDefinition {
  id: string;
  name: string;
  path: string;
  summary: string;
  seo: { title: string; description: string };
  lead: string;
  evidenceIntro: string;
  questionsHeading: string;
  problems: string[];
  deliverables: string[];
  scopeNotes: string[];
  projectIds: string[];
  questions: { question: string; answer: string; related?: { serviceId: string; before: string; label: string; after: string } }[];
}

export const services: ServiceDefinition[] = [
  {
    id: 'website-development',
    name: 'Website Development',
    path: '/services/website-development/',
    summary: 'A clear, practical website that explains what your business offers and gives customers a straightforward way to take the next step.',
    seo: {
      title: 'Website Development in Ottawa — Ternloom',
      description: 'Website development and redesigns for small businesses in Ottawa and across Canada. Help customers ask for a quote, browse products or request a booking.',
    },
    lead: 'We build and redesign small-business websites. Tell us what customers should be able to do on yours, from requesting a quote to browsing a catalogue.',
    evidenceIntro: 'Bonita Nights brings rental themes and customer information together with a booking-request flow. Wood Dust Creations combines a product catalogue, Square checkout links, custom-order enquiries, a blog and a portfolio.',
    questionsHeading: 'Website project questions',
    problems: [
      'Your business has outgrown a basic page, or needs its first website.',
      'Customers struggle to understand your services, browse your work or find the right enquiry route.',
      'Your current site is awkward to use on a phone, difficult to keep current or disconnected from the tools you already use.',
    ],
    deliverables: [
      'A new business website or a considered redesign, with a structure built around customer questions.',
      'Service pages, project galleries or a product catalogue that make your offer easier to explore.',
      'Responsive layouts, clear navigation and accessible content that works across screen sizes.',
      'Enquiry journeys, booking-request connections or links to an existing checkout provider, where they fit the scope.',
      'Page titles, descriptions and a clear content structure to support search discovery.',
    ],
    scopeNotes: [
      'We agree the pages, content, imagery and connected tools before building. Copywriting, photography and moving existing content are discussed as part of that scope.',
      'Cloud deployment and hosting can support the website, with infrastructure suited to its needs. Provider fees, domains, email and paid tools are separate costs to review.',
      'Ongoing updates, maintenance and support are agreed separately. A website project does not include an assumed support package.',
      'Search foundations help describe your business clearly; they do not guarantee rankings, enquiries or sales.',
    ],
    projectIds: ['bonita-nights', 'wood-dust-creations'],
    questions: [
      {
        question: 'Can you work with an existing website?',
        answer: 'Yes. We review the pages and tools your customers already use, then decide with you whether a few changes or a rebuild make sense. For a rebuild, we plan which content and forms to keep, and where old links should redirect if page addresses change.',
      },
      {
        question: 'What should I have ready before we start?',
        answer: 'Bring a description of your business, the main action you want customers to take and a link to any existing site. Logos, photos and draft content are useful, but we can first identify what is available and what still needs to be prepared.',
      },
      {
        question: 'Can the site connect to booking or payment tools?',
        answer: 'Connections can be included when the tools and workflow are understood. A booking-request form or a link to a hosted checkout may be enough; live availability, inventory synchronization and more complex automation need their own scope.',
        related: { serviceId: 'business-automation-integrations', before: 'If the main problem is moving information between tools, explore our ', label: 'business automation and integrations', after: ' service.' },
      },
      {
        question: 'How are cost, timing and future updates agreed?',
        answer: 'The number of pages, content readiness, integrations and review needs shape the estimate and schedule. We agree those details before building, including how future content changes will be handled and whether ongoing support is wanted.',
      },
    ],
  },
  {
    id: 'custom-business-software',
    name: 'Custom Business Software',
    path: '/services/custom-business-software/',
    summary: "Software built around a business's own workflows.",
    seo: {
      title: 'Custom Software Development in Ottawa — Ternloom',
      description: 'Custom software development for small businesses in Ottawa and across Canada. We build tools for tracking jobs, preparing quotes and sharing updates with customers.',
    },
    lead: 'When spreadsheets or off-the-shelf tools no longer fit the work, custom software can give staff or customers a clearer way to complete a task. We start with one business workflow and agree what a useful first version should do.',
    evidenceIntro: 'Turnory is Ternloom’s own Windows sim-racing telemetry application, currently in development. Its public website explains the product and offers launch notifications; this is an own-product example, not a completed client software project.',
    questionsHeading: 'Custom software project questions',
    problems: [
      'Important work is spread across spreadsheets, email and handwritten notes, making it hard to see what needs attention.',
      'An off-the-shelf product forces awkward workarounds or cannot represent the way your business handles a job.',
      'Staff or customers need a clearer way to submit information, follow progress or find the records relevant to them.',
    ],
    deliverables: [
      'An internal tool for tracking jobs, requests or approvals through the steps your business actually uses.',
      'A customer or staff portal with access to the information and actions each person needs.',
      'A dashboard that brings agreed business information into one place for review.',
      'A quoting tool built around your pricing rules, review steps and required inputs.',
      'Connections to existing systems where their access, data and integration options support the workflow.',
    ],
    scopeNotes: [
      'These are examples of possible tools, not a list of completed client projects. The first version is defined around a specific business need and the people who will use it.',
      'Data access, permissions, privacy needs and any migration from existing records are agreed before building. Connections depend on what each existing system permits.',
      'Hosting, backups, third-party fees and ongoing maintenance need their own scope. Running a business application has different requirements from hosting a static website.',
      'Ownership, handover, documentation and future changes are discussed explicitly. Cost and timing depend on the agreed workflow and technical requirements.',
    ],
    projectIds: ['turnory'],
    questions: [
      {
        question: 'Should we use an existing product or build custom software?',
        answer: 'We first consider whether an existing tool can meet the need with reasonable configuration. Custom software may make sense when the workflow has requirements that available products cannot accommodate well. The decision includes ongoing running and maintenance costs, not just the initial build.',
        related: { serviceId: 'business-automation-integrations', before: 'If the tools already do what you need but information has to be copied between them, ', label: 'business automation and integrations', after: ' may be the better starting point.' },
      },
      {
        question: 'Can we start with one part of the workflow?',
        answer: 'Yes. If quoting is the slow step, a first version could fill in a draft quote using your pricing rules and give staff a chance to check it before sending. We agree on one workflow, then test it together on a few typical jobs before deciding what to add.',
      },
      {
        question: 'Can existing spreadsheets and systems be part of the project?',
        answer: 'They can be a starting point for understanding the work. We review the structure and quality of the records, the rules behind them and the access each system allows. Data cleanup, migration and integrations are included only when agreed in the scope.',
      },
      {
        question: 'What should we bring to the first conversation?',
        answer: 'Describe one task that is difficult today: who does it, what information they use, where it gets stuck and what a better outcome would look like. A sample workflow with sensitive information removed is enough to begin; a full technical specification is not required.',
      },
    ],
  },
  {
    id: 'business-automation-integrations',
    name: 'Business Automation & Integrations',
    path: '/services/business-automation-integrations/',
    summary: 'Connected tools and automated workflows that reduce repetitive work.',
    seo: {
      title: 'Business Automation & Integrations in Ottawa — Ternloom',
      description: 'Business automation and integrations for small businesses in Ottawa and across Canada. Connect existing tools and plan handoffs, reviews and error handling.',
    },
    lead: 'Connect existing business tools so information can move between them with less manual copying. We start with one repetitive task, review what each tool supports and agree which steps need a person’s approval.',
    evidenceIntro: 'These examples show connections to existing providers: a booking-request flow for Bonita Nights and Square-hosted checkout links for Wood Dust Creations. They do not demonstrate fully automated bookings, inventory synchronisation or fulfilment.',
    questionsHeading: 'Automation and integration questions',
    problems: [
      'Staff copy the same information between forms, spreadsheets and business tools.',
      'Enquiries or requests arrive in one place, but the next person needs to be told manually.',
      'Existing tools cover individual tasks, yet the handoffs between them are unclear or easy to miss.',
    ],
    deliverables: [
      'A map of the current workflow, including where information moves and where a person needs to review it.',
      'A connection that passes agreed information from an enquiry or request into an existing business tool.',
      'Notifications or reminders that help the right person see what needs attention.',
      'A repeatable transfer of selected records between tools, where their integration options allow it.',
      'Clear review steps, error handling and a manual fallback for work that cannot safely proceed on its own.',
    ],
    scopeNotes: [
      'These are possible workflows, not claims of completed automation projects. We start with one specific handoff and agree what should remain under human review.',
      'Connections depend on the access and integration options each tool provides. Permissions, data quality, privacy needs and limits on usage are reviewed before choosing an approach.',
      'Subscriptions, usage charges, hosting and ongoing monitoring or maintenance are scoped separately. Changes to a connected provider can require updates after handover.',
      'The selected projects below show booking-request and hosted-checkout connections. They do not establish fully automated business operations or a custom payment-processing system.',
    ],
    projectIds: ['bonita-nights', 'wood-dust-creations'],
    questions: [
      {
        question: 'Can we keep the tools we already use?',
        answer: 'That is the starting point. We review the tools, the information that needs to move and the access each provider offers. A supported connection or a small change to the workflow may be enough; some tools cannot support the requested handoff.',
        related: { serviceId: 'custom-business-software', before: 'If the existing tools cannot support the task itself, ', label: 'custom business software', after: ' may be worth considering. Connecting tools and building a new tool solve different parts of the problem.' },
      },
      {
        question: 'Does every step need to be automated?',
        answer: 'No. Approvals, exceptions and decisions that need judgement can stay with a person. We define where automation stops, who reviews the result and how the next step is confirmed.',
      },
      {
        question: 'Can I schedule an automation to run overnight?',
        answer: 'A scheduled workflow could prepare a report for the morning or sync records after closing, depending on what your tools support. Before setup, we check when the source data is ready and how to avoid duplicate records if the workflow runs twice.',
      },
      {
        question: 'What happens if a connection fails?',
        answer: 'Error handling is part of the scope: how a failure becomes visible, who responds and how work can continue through a manual fallback. Monitoring, retries and ongoing support need to be agreed for the particular workflow.',
      },
      {
        question: 'What should we bring to the first conversation?',
        answer: 'Choose one repetitive task and describe its trigger, the tools involved, the information being copied and the person responsible for the result. Examples with sensitive details removed help us identify a useful first connection and any limits to investigate.',
      },
    ],
  },
];
