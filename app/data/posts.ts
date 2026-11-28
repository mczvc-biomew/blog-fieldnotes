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
