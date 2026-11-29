export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string; id: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; text: string }

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  dateLabel: string
  readingTime: string
  author: string
  role: string
  avatar: string
  image: string
  imageAlt: string
  featured?: boolean
  tags: string[]
  blocks: ArticleBlock[]
}

const longRead: ArticleBlock[] = [
  { type: 'paragraph', text: 'Good software is not simply software that works. It is software that helps someone do something meaningful with less friction, more confidence, and room to grow. That distinction changes how we approach architecture: the goal is not to make a system impressive on a diagram, but to make it dependable in the hands of real people.' },
  { type: 'paragraph', text: 'A product evolves through questions, constraints, and feedback. Its architecture should make that evolution possible without turning every new idea into a risky rewrite. The most useful systems are designed with change in mind, while remaining deliberately simple where change is unlikely.' },
  { type: 'heading', text: 'Start with the problem, not the framework', id: 'start-with-the-problem' },
  { type: 'paragraph', text: 'Before choosing a database, framework, or deployment model, understand the people and the work around the product. What are they trying to accomplish? Where do delays happen? Which decisions are repeated? What information needs to move between teams? These questions reveal the boundaries that matter.' },
  { type: 'quote', text: 'Architecture is a set of decisions that makes the right changes easier and the wrong changes harder.' },
  { type: 'paragraph', text: 'Write down the core workflows in plain language. Identify the information each workflow creates and consumes. Only then translate the domain into services, modules, data models, and interfaces. This sequence keeps technology in service of the product instead of allowing the technology to define the problem.' },
  { type: 'heading', text: 'Make boundaries clear', id: 'make-boundaries-clear' },
  { type: 'paragraph', text: 'Healthy systems have boundaries that people can understand. A module should have a clear responsibility, a small public interface, and ownership of the rules that belong to it. Whether the application begins as a modular monolith or a set of services, clear boundaries reduce accidental coupling.' },
  { type: 'list', items: ['Group code around business capabilities rather than technical layers alone.', 'Keep dependencies explicit and avoid reaching into another module’s internal data.', 'Define contracts at integration points and version them intentionally.', 'Separate policy and domain rules from delivery details such as HTTP, queues, and storage.'] },
  { type: 'paragraph', text: 'A distributed architecture is not automatically more scalable. Network calls introduce latency, partial failure, observability demands, and operational overhead. Start with the simplest boundary that protects the domain. Split it into a separately deployed service when independent scaling, ownership, or release cadence provides a measurable benefit.' },
  { type: 'heading', text: 'Treat data as a product responsibility', id: 'treat-data-as-a-product-responsibility' },
  { type: 'paragraph', text: 'Data outlives interfaces. It is copied into reports, exported into spreadsheets, indexed for search, and connected to other systems. A thoughtful design makes ownership, quality, retention, and access explicit. It also plans for the ordinary realities of migrations and imperfect records.' },
  { type: 'callout', text: 'A practical rule: every important dataset should have a clear owner, a definition, an access policy, and a documented path for change.' },
  { type: 'paragraph', text: 'Prefer boring, observable data flows over clever ones. Use migrations that can be reviewed, backups that are restored in practice, and logs that help explain what happened. Reliability is not a feature added at the end; it is part of the product experience.' },
  { type: 'heading', text: 'Design for operations from day one', id: 'design-for-operations' },
  { type: 'paragraph', text: 'A system is only as useful as the team’s ability to run it. Define health checks, structured logs, useful metrics, and alerts tied to user impact. Automate repeatable delivery steps, but keep deployments understandable and reversible. Make the common failure modes visible before they become incidents.' },
  { type: 'list', items: ['Measure the critical user journeys, not just server uptime.', 'Set service-level objectives that reflect the product promise.', 'Use automated tests at the boundaries where regressions would be costly.', 'Document recovery steps and rehearse them before they are needed.'] },
  { type: 'heading', text: 'Let the architecture grow with evidence', id: 'grow-with-evidence' },
  { type: 'paragraph', text: 'Avoid designing for hypothetical scale. Instead, identify likely pressure points and create room to respond: isolate expensive workloads, keep interfaces stable, instrument performance, and make critical infrastructure replaceable. When evidence arrives, evolve the smallest part of the system that solves the problem.' },
  { type: 'paragraph', text: 'The best architecture is rarely the most complicated one. It is the one that helps a team deliver value, understand trade-offs, and adapt without losing control of quality. Build for the people using the product and the people responsible for keeping it alive. Everything else follows from that responsibility.' },
]

export const posts: BlogPost[] = [
  {
    slug: 'embracing-microservices-design',
    title: 'Embracing Microservices Design',
    excerpt: 'A practical guide to designing services around clear business capabilities, explicit contracts, owned data, and resilient operations—without distributing complexity for its own sake.',
    category: 'Engineering',
    date: '2026-11-29',
    dateLabel: 'November 29, 2026',
    readingTime: '8 min read',
    author: 'Meldencio Czarlemagne Corrales',
    role: 'Software architect & builder',
    avatar: 'MCC',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'Rows of illuminated server racks representing distributed infrastructure',
    tags: ['Microservices', 'Software Architecture', 'Distributed Systems', 'Engineering'],
    blocks: [
      { type: 'paragraph', text: "Microservices are often presented as the natural next step for a growing application. A monolith becomes difficult to change, so the solution appears to be splitting it into smaller services, giving each one an API, and deploying them independently." },
      { type: 'paragraph', text: "That picture leaves out the most important part: microservices do not remove complexity. They move complexity across process boundaries. A function call becomes a network request. A local transaction becomes a distributed workflow. A single deployment becomes a collection of independently changing components that must be observed, secured, and operated together." },
      { type: 'paragraph', text: "Embracing microservices design means accepting those trade-offs deliberately. The goal is not to create the largest number of services. It is to give teams and business capabilities enough independence to evolve without losing the coherence of the whole product." },
      { type: 'heading', text: "Microservices begin with boundaries, not servers", id: "microservices-begin-with-boundaries" },
      { type: 'paragraph', text: "A service boundary should represent a meaningful capability, not simply a convenient folder or database table. Start by understanding the domain: the people involved, the workflows they perform, the rules that must remain consistent, and the information each capability owns." },
      { type: 'paragraph', text: "Consider a learning platform. Identity, course delivery, assessment, enrollment, and notifications may be distinct capabilities because they have different rules and change at different rates. That does not automatically mean each needs its own deployed service on the first day. It does mean their responsibilities and interfaces should be understood." },
      { type: 'paragraph', text: "A useful boundary keeps related rules together and limits the knowledge one part of the system needs about another. Domain language helps: when a team can explain what a service owns, what it promises, and what it deliberately does not do, the boundary becomes easier to maintain." },
      { type: 'quote', text: "A good service boundary is a boundary of responsibility before it is a boundary of deployment." },
      { type: 'heading', text: "Give every service a clear responsibility", id: "give-every-service-a-clear-responsibility" },
      { type: 'paragraph', text: "A service should have a focused purpose, a clear owner, and a contract that describes how other parts of the system can use it. Avoid services that are so small they add network hops without creating meaningful independence. Avoid services that are so broad they become miniature monoliths with many unrelated reasons to change." },
      { type: 'list', items: ["What business capability does this service own?", "Which rules and data are authoritative here?", "Who is responsible for its operation and evolution?", "Which other services does it depend on, and why?", "Can it be changed or deployed without coordinating every consumer?"] },
      { type: 'paragraph', text: "The answers should be understandable to engineers and the people responsible for the product. If the boundary is difficult to explain, it may be a sign that the model needs more work." },
      { type: 'heading', text: "Make contracts explicit", id: "make-contracts-explicit" },
      { type: 'paragraph', text: "Service interfaces are long-lived agreements. Define request and response shapes, error behavior, authentication requirements, and compatibility expectations. Prefer clear, versioned contracts over undocumented assumptions about another service's internal implementation." },
      { type: 'paragraph', text: "Synchronous APIs are useful when a caller needs an immediate answer. Events and message queues are useful when work can happen independently or when consumers should react without being directly coupled to the producer. Neither style is universally better. Choose based on the workflow and the consistency the user needs." },
      { type: 'paragraph', text: "When publishing events, describe what happened rather than exposing another service's database structure. An event such as EnrollmentConfirmed communicates a domain fact; an event named UpdateEnrollmentTableRow leaks an implementation detail. Consumers should be able to evolve without knowing how the producer stores its data." },
      { type: 'paragraph', text: "Treat compatibility as part of design. Add optional fields carefully, avoid changing the meaning of existing fields, and provide a migration period when a breaking change is unavoidable. Contract tests can verify that providers and consumers continue to agree." },
      { type: 'heading', text: "Respect data ownership", id: "respect-data-ownership" },
      { type: 'paragraph', text: "Independent services need clear ownership of the information they create and maintain. If several services can freely write to the same tables, their logic becomes coupled even when their code is deployed separately. A change in one service can silently break another." },
      { type: 'paragraph', text: "Aim for one authoritative owner for each important data set. Other services can obtain information through an API, subscribe to domain events, or maintain a local read model that is updated asynchronously. A physical database can sometimes be shared during an early migration, but ownership rules should still prevent services from reaching into one another's tables." },
      { type: 'paragraph', text: "This approach introduces eventual consistency: different parts of the system may reflect an update at slightly different times. That is not always a defect. It is a trade-off that should be visible in the user experience and business process. Use clear states such as pending, confirmed, or failed when a workflow cannot complete in one transaction." },
      { type: 'paragraph', text: "For multi-step workflows, consider a saga: each step performs a local transaction, and a compensating action handles a later failure. The transactional outbox pattern can also help ensure that a database update and the event announcing that update are not accidentally separated. These patterns add design work, so apply them where consistency and reliability justify the cost." },
      { type: 'callout', text: "Give every important data set one authoritative owner. Share information through explicit contracts, events, or purpose-built read models instead of letting services write freely into each other’s tables." },
      { type: 'heading', text: "Assume the network will fail", id: "assume-the-network-will-fail" },
      { type: 'paragraph', text: "A process boundary changes the failure model. A service can be healthy while a dependency is slow, unreachable, overloaded, or returning an unexpected response. Every remote call should have a deliberate timeout. Retries should be bounded, use backoff and jitter, and be limited to operations that are safe to retry." },
      { type: 'paragraph', text: "For operations that might be submitted more than once, use idempotency keys or another deduplication strategy. Without them, a repeated payment, enrollment, or order request could create duplicate effects. Circuit breakers and bulkheads can prevent one failing dependency from consuming all available resources, but they should support a broader resilience plan rather than hide persistent faults." },
      { type: 'paragraph', text: "Design for partial failure. Make long-running workflows observable, decide what users should see while work is pending, and provide a recovery path when an operation cannot finish automatically. Graceful degradation is often better than allowing one unavailable capability to make the entire product unusable." },
      { type: 'heading', text: "Build visibility into the system", id: "build-visibility-into-the-system" },
      { type: 'paragraph', text: "Distributed systems are harder to understand when a request crosses several processes. Logs from one service rarely tell the whole story. Observability must connect the journey across boundaries." },
      { type: 'paragraph', text: "Use structured logs with consistent correlation or trace identifiers. Collect metrics that reveal traffic, latency, errors, and saturation. Distributed traces help show where time is spent and which dependency contributed to a failure. Health checks should distinguish whether a process is alive from whether it is ready to serve traffic." },
      { type: 'paragraph', text: "Most importantly, measure outcomes that matter to users. A green status page does not prove that a learner can open a lesson or submit an assessment. Build dashboards and alerts around critical journeys, and make sure the team knows what action to take when an alert fires." },
      { type: 'heading', text: "Make delivery and security repeatable", id: "make-delivery-and-security-repeatable" },
      { type: 'paragraph', text: "Independent deployment is one of the main reasons to adopt microservices, but it only works when delivery is reliable. Each service needs a repeatable build, automated tests, configuration management, and a deployment strategy that supports safe rollback. Infrastructure as code and consistent service templates reduce variation without forcing every service to become identical." },
      { type: 'paragraph', text: "Security must also cross service boundaries intentionally. Authenticate services, authorize each request according to least privilege, protect secrets, validate input, and record security-relevant activity. Do not assume that a request is trustworthy because it came from inside the network. Keep public APIs, internal interfaces, and administrative operations distinct where their risk profiles differ." },
      { type: 'paragraph', text: "Automation should make the safe path the easy path. A deployment pipeline that checks contracts, runs meaningful tests, scans dependencies, and supports gradual rollout is more valuable than a complex platform that teams cannot confidently operate." },
      { type: 'heading', text: "Evolve from a modular foundation", id: "evolve-from-a-modular-foundation" },
      { type: 'paragraph', text: "Microservices are not the only way to create strong boundaries. A well-structured modular monolith can offer clear domain separation with simpler transactions, local calls, and a smaller operational footprint. It is often a sensible starting point for a new product or a team that is still learning its domain." },
      { type: 'paragraph', text: "When a capability needs independent scaling, ownership, release cadence, or fault isolation, extract it with a clear reason. The strangler approach can help: route one capability through a new service, move behavior gradually, observe the result, and retire the old path when it is safe. Avoid a large migration that changes every boundary at once." },
      { type: 'paragraph', text: "The decision to extract should be based on evidence: deployment bottlenecks, conflicting ownership, different scaling needs, reliability constraints, or a domain that has become sufficiently understood. If none of these pressures exists, keeping the capability modular but local may be the better engineering decision." },
      { type: 'heading', text: "Measure the architecture by outcomes", id: "measure-the-architecture-by-outcomes" },
      { type: 'paragraph', text: "A microservices architecture is successful when it improves the way a product is built and operated. Look for shorter and safer delivery cycles, clearer ownership, more focused changes, better fault isolation, and a better experience for users. Also measure the costs: infrastructure spending, operational toil, latency, incident frequency, and the time engineers spend coordinating across services." },
      { type: 'paragraph', text: "If every small change requires several teams, if debugging takes longer than before, or if local development becomes painfully complicated, the architecture may be distributing complexity rather than reducing it. Those signals are invitations to simplify boundaries, improve tooling, or consolidate services." },
      { type: 'heading', text: "Build independence without losing coherence", id: "build-independence-without-losing-coherence" },
      { type: 'paragraph', text: "Embracing microservices is not a commitment to fragmentation. It is a commitment to clear responsibilities, explicit contracts, deliberate data ownership, resilient communication, and operational discipline. The architecture should let each capability move at an appropriate pace while preserving a consistent experience across the product." },
      { type: 'paragraph', text: "Start with the domain. Keep the number of services proportional to the independence they provide. Make failure visible, automate the repeatable work, and let real constraints guide the next architectural step." },
      { type: 'paragraph', text: "The strongest distributed systems are not defined by how many services they contain. They are defined by how reliably those services work together to create value." },
    ],
  },
  {
    slug: 'architecture-of-useful-software',
    title: 'The architecture of useful software: start with people, then systems',
    excerpt: 'A practical way to think about software architecture: understand the work, make boundaries clear, and let the system evolve with evidence.',
    category: 'Engineering',
    date: '2026-11-26',
    dateLabel: 'November 26, 2026',
    readingTime: '7 min read',
    author: 'Meldencio Czarlemagne Corrales',
    role: 'Software architect & builder',
    avatar: 'MCC',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=85',
    imageAlt: 'A clean workspace with a laptop and a notebook on a wooden desk',
    featured: true,
    tags: ['Software Architecture', 'Product Thinking', 'Engineering'],
    blocks: longRead,
  },
  {
    slug: 'designing-for-clarity',
    title: 'Designing for clarity in a noisy digital world',
    excerpt: 'Thoughtful interfaces make complex work feel approachable. Start by removing noise and making the next step obvious.',
    category: 'Design',
    date: '2026-11-18',
    dateLabel: 'November 18, 2026',
    readingTime: '4 min read',
    author: 'Meldencio Czarlemagne Corrales',
    role: 'Software architect & builder',
    avatar: 'MCC',
    image: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Minimal creative workspace with a desktop computer',
    tags: ['Design', 'User Experience'],
    blocks: [
      { type: 'paragraph', text: 'A clear interface is an act of respect. It gives people enough information to make a decision without forcing them to decode the product first. Every label, layout, and interaction should help answer one question: what can I do here, and what happens next?' },
      { type: 'heading', text: 'Remove before you add', id: 'remove-before-you-add' },
      { type: 'paragraph', text: 'When a screen feels complicated, the first instinct is often to add another explanation, badge, or control. Try the opposite. Remove repeated information, group related actions, and make secondary details available when they are needed.' },
      { type: 'quote', text: 'Clarity is not the absence of detail. It is the careful arrangement of detail.' },
      { type: 'heading', text: 'Give every element a job', id: 'give-every-element-a-job' },
      { type: 'paragraph', text: 'A visual element should communicate hierarchy, state, or action. If it does none of these, it may be decoration competing with the content. Consistent spacing, typography, and restrained color help users recognize patterns without thinking about the interface itself.' },
      { type: 'paragraph', text: 'Clarity is built through iteration. Watch people use the product, notice where they hesitate, and improve the moment that causes uncertainty. Small changes made from real observation often matter more than an ambitious redesign.' },
    ],
  },
  {
    slug: 'small-systems-big-momentum',
    title: 'Small systems, big momentum',
    excerpt: 'A few reliable habits and lightweight automations can create more momentum than a complicated productivity stack.',
    category: 'Practice',
    date: '2026-11-10',
    dateLabel: 'November 10, 2026',
    readingTime: '5 min read',
    author: 'Meldencio Czarlemagne Corrales',
    role: 'Software architect & builder',
    avatar: 'MCC',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Notebook and pen arranged on a calm desk',
    tags: ['Productivity', 'Workflow'],
    blocks: [
      { type: 'paragraph', text: 'Momentum rarely comes from a perfect plan. It comes from making the next useful action easy to begin and easy to repeat. Small systems create that kind of momentum because they reduce the number of decisions we make every day.' },
      { type: 'heading', text: 'Build a repeatable starting point', id: 'repeatable-starting-point' },
      { type: 'paragraph', text: 'Choose one place to capture tasks, one moment to review them, and one simple rule for deciding what matters next. Avoid adding tools until the current process is clear enough to explain.' },
      { type: 'heading', text: 'Automate the friction, not the thinking', id: 'automate-friction' },
      { type: 'paragraph', text: 'Automate repetitive formatting, reminders, and handoffs. Keep human attention for prioritization, judgment, and creative work. The best automation is often invisible: it quietly removes an avoidable step.' },
      { type: 'quote', text: 'Consistency is easier when the system makes the desired action the natural action.' },
      { type: 'paragraph', text: 'Review the system every few weeks. Keep what creates value, remove what adds overhead, and let the process stay small enough to maintain.' },
    ],
  },
]

export const featuredPost = posts.find(post => post.featured)!
export const categories = ['All', ...new Set(posts.map(post => post.category))]
