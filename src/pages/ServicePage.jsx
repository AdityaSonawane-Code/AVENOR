
import { motion } from 'framer-motion'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Database,
  Layers3,
  Workflow,
  Lightbulb,
  Target,
  Settings,
  Rocket,
} from 'lucide-react'

import MegaNavbar from '../components/layout/MegaNavbar'
import SEO from '../components/SEO'

const serviceData = {
  'ai-automation': {
    number: '01',
    title: 'AI Automation',
    subtitle: 'Make everyday business operations work smarter.',
    description:
      'Reduce repetitive work, connect your business tools and build intelligent workflows that help your team focus on higher-value activities.',
    icon: Workflow,
    accent: 'from-blue-500 to-purple-500',
    problems: [
      'Employees spend too much time on repetitive tasks.',
      'Business processes rely heavily on manual data entry.',
      'Information is scattered across multiple applications.',
      'Routine operations take longer than they should.',
    ],
    capabilities: [
      'Business process automation',
      'AI-powered document processing',
      'Automated data extraction and classification',
      'Workflow design and optimization',
      'Application and API integrations',
      'Human approval and review workflows',
    ],
    outcomes: [
      'Less repetitive manual work',
      'More consistent business processes',
      'Better information flow between systems',
      'More time for important business activities',
    ],
  },

  'ai-agent-development': {
    number: '02',
    title: 'AI Agent Development',
    subtitle: 'Build AI assistants that support real business tasks.',
    description:
      'Develop AI-powered agents and assistants that can understand instructions, work with information and support carefully defined business workflows.',
    icon: Bot,
    accent: 'from-purple-500 to-pink-500',
    problems: [
      'Teams repeatedly answer similar questions.',
      'Employees spend time searching through business information.',
      'Customers need faster access to basic information.',
      'Businesses want to introduce AI into existing workflows.',
    ],
    capabilities: [
      'Custom AI agent development',
      'AI assistants for internal teams',
      'Knowledge-based question answering',
      'Customer support assistants',
      'Tool and API integrations',
      'Human-in-the-loop agent workflows',
    ],
    outcomes: [
      'Faster access to relevant information',
      'Support for repetitive knowledge tasks',
      'More connected digital workflows',
      'Controlled AI assistance for business operations',
    ],
  },

  'it-consulting': {
    number: '03',
    title: 'IT Consulting',
    subtitle: 'Make better technology decisions with a clear direction.',
    description:
      'Explore practical technology strategies, evaluate your existing systems and identify opportunities to improve how your business uses technology.',
    icon: BrainCircuit,
    accent: 'from-blue-500 to-pink-500',
    problems: [
      'Uncertainty about which technology to choose.',
      'Existing systems are difficult to maintain.',
      'Technology investments lack a clear direction.',
      'Businesses need a practical digital transformation plan.',
    ],
    capabilities: [
      'Technology assessment',
      'AI adoption planning',
      'Digital transformation strategy',
      'Software architecture guidance',
      'Technology selection',
      'Implementation planning',
    ],
    outcomes: [
      'Clearer technology priorities',
      'Better-informed technical decisions',
      'A practical implementation roadmap',
      'Technology aligned with business objectives',
    ],
  },

  'custom-software-development': {
    number: '04',
    title: 'Custom Software Development',
    subtitle: 'Software designed around the way your business works.',
    description:
      'Build tailored digital products and business applications that address specific requirements instead of forcing your operations into generic software.',
    icon: Code2,
    accent: 'from-pink-500 to-purple-500',
    problems: [
      'Generic software does not meet business requirements.',
      'Teams rely on disconnected spreadsheets and tools.',
      'Existing workflows need a dedicated application.',
      'A business idea needs a working digital product.',
    ],
    capabilities: [
      'Custom web application development',
      'Business management platforms',
      'Frontend and backend development',
      'Database design and development',
      'AI-enabled software applications',
      'Application maintenance and improvements',
    ],
    outcomes: [
      'Software aligned with your requirements',
      'More organized business workflows',
      'Connected digital experiences',
      'A foundation for future improvements',
    ],
  },

  'data-analytics': {
    number: '05',
    title: 'Data Analytics',
    subtitle: 'Turn business information into useful insights.',
    description:
      'Organize, process and analyze business data to help teams understand information, identify patterns and make more informed decisions.',
    icon: Database,
    accent: 'from-blue-500 to-cyan-500',
    problems: [
      'Business information is stored in different places.',
      'Reports take too long to prepare manually.',
      'Teams struggle to identify useful patterns.',
      'Decision-makers lack a clear view of business data.',
    ],
    capabilities: [
      'Data collection and processing',
      'Data cleaning and transformation',
      'Business reporting',
      'Interactive dashboards',
      'Data visualization',
      'AI-assisted data analysis',
    ],
    outcomes: [
      'More organized business information',
      'Clearer reporting and visualization',
      'Better visibility into operations',
      'More informed business decisions',
    ],
  },

  'system-integration': {
    number: '06',
    title: 'System Integration',
    subtitle: 'Connect your applications and make information flow.',
    description:
      'Integrate business applications, APIs and data sources to create connected systems that work together more efficiently.',
    icon: Layers3,
    accent: 'from-purple-500 to-blue-500',
    problems: [
      'Business applications operate independently.',
      'Employees transfer information between systems manually.',
      'Different tools maintain disconnected records.',
      'Existing software needs to communicate with new platforms.',
    ],
    capabilities: [
      'REST API integration',
      'Third-party application integration',
      'Database connectivity',
      'Workflow integrations',
      'Data synchronization',
      'Integration testing and maintenance',
    ],
    outcomes: [
      'Better connectivity between applications',
      'Reduced duplicate data entry',
      'More consistent information flow',
      'A more connected technology environment',
    ],
  },

  'ai-chatbot-development': {
    number: '07',
    title: 'AI Chatbot Development',
    subtitle: 'Create smarter conversations for your business.',
    description:
      'Build AI-powered chatbots that help customers find information, answer common questions and interact with your business through intelligent conversational experiences.',
    icon: Bot,
    accent: 'from-purple-500 to-pink-500',
    problems: [
      'Customers repeatedly ask similar questions.',
      'Website visitors struggle to find relevant information.',
      'Support teams handle too many routine enquiries.',
      'Businesses need better digital customer experiences.',
    ],
    capabilities: [
      'Custom AI chatbot development',
      'Website chatbot integration',
      'Knowledge-base question answering',
      'Customer support automation',
      'Conversational AI design',
      'Human handoff and escalation',
    ],
    outcomes: [
      'More accessible business information',
      'Consistent responses to common questions',
      'Better customer interaction experiences',
      'Additional support for customer service teams',
    ],
  },

  'business-process-automation': {
    number: '08',
    title: 'Business Process Automation',
    subtitle: 'Make repetitive business processes work automatically.',
    description:
      'Identify repetitive operational tasks and build connected workflows that help reduce manual effort, organize information and improve process consistency.',
    icon: Workflow,
    accent: 'from-blue-500 to-purple-500',
    problems: [
      'Employees repeat the same administrative tasks.',
      'Approvals depend on manual follow-ups.',
      'Business information moves between tools manually.',
      'Operational processes lack consistency.',
    ],
    capabilities: [
      'Workflow automation',
      'Automated approvals',
      'Task and process orchestration',
      'Document and data workflows',
      'Application integrations',
      'Process monitoring',
    ],
    outcomes: [
      'Reduced repetitive work',
      'More organized workflows',
      'Improved process visibility',
      'More consistent operations',
    ],
  },

  'web-application-development': {
    number: '09',
    title: 'Web Application Development',
    subtitle: 'Build modern web applications around your ideas.',
    description:
      'Design and develop responsive web applications with practical functionality, reliable backend systems and interfaces tailored to your business requirements.',
    icon: Code2,
    accent: 'from-pink-500 to-purple-500',
    problems: [
      'A business needs more than a basic website.',
      'Existing tools do not support specific workflows.',
      'Teams need a centralized online application.',
      'A digital product idea needs implementation.',
    ],
    capabilities: [
      'Custom web application development',
      'Responsive frontend development',
      'Backend and API development',
      'Database integration',
      'Authentication and user management',
      'Application deployment and maintenance',
    ],
    outcomes: [
      'Applications tailored to business needs',
      'Accessible digital workflows',
      'Connected frontend and backend systems',
      'A foundation for product growth',
    ],
  },

  'api-development': {
    number: '10',
    title: 'API Development',
    subtitle: 'Build the connections behind your digital products.',
    description:
      'Develop structured APIs that allow applications, services and databases to exchange information securely and reliably.',
    icon: Layers3,
    accent: 'from-blue-500 to-cyan-500',
    problems: [
      'Applications cannot exchange information easily.',
      'A product needs a reliable backend interface.',
      'Third-party services need custom connections.',
      'Data access needs a consistent structure.',
    ],
    capabilities: [
      'REST API development',
      'Backend service development',
      'API authentication and authorization',
      'Third-party API connectivity',
      'Database-backed endpoints',
      'API testing and documentation',
    ],
    outcomes: [
      'Structured application communication',
      'Reusable backend functionality',
      'Better-connected software systems',
      'A foundation for future integrations',
    ],
  },

  'ai-strategy-consulting': {
    number: '11',
    title: 'AI Strategy & Consulting',
    subtitle: 'Find practical opportunities to introduce AI.',
    description:
      'Evaluate business requirements, identify suitable AI use cases and develop a realistic implementation strategy aligned with your goals and resources.',
    icon: BrainCircuit,
    accent: 'from-purple-500 to-blue-500',
    problems: [
      'Businesses are unsure where AI can help.',
      'AI projects lack clearly defined objectives.',
      'Technology choices are difficult to evaluate.',
      'Teams need a practical adoption roadmap.',
    ],
    capabilities: [
      'AI opportunity assessment',
      'Business use-case identification',
      'AI solution architecture',
      'Technology evaluation',
      'AI implementation roadmaps',
      'Prototype and proof-of-concept planning',
    ],
    outcomes: [
      'Clearer AI adoption priorities',
      'Better-defined project requirements',
      'Practical implementation direction',
      'Technology aligned with business needs',
    ],
  },

  'digital-transformation': {
    number: '12',
    title: 'Digital Transformation',
    subtitle: 'Move business operations towards connected technology.',
    description:
      'Modernize business processes and technology systems through practical software, automation, integration and data-driven improvements.',
    icon: Rocket,
    accent: 'from-pink-500 to-blue-500',
    problems: [
      'Business processes depend on outdated systems.',
      'Different departments use disconnected tools.',
      'Manual operations make information difficult to manage.',
      'Technology improvements lack a clear roadmap.',
    ],
    capabilities: [
      'Digital readiness assessment',
      'Process modernization',
      'Legacy system integration',
      'Cloud-based application planning',
      'Business workflow digitization',
      'Technology implementation guidance',
    ],
    outcomes: [
      'More connected business systems',
      'Modernized digital workflows',
      'Improved information accessibility',
      'A practical foundation for future growth',
    ],
  },

}

const process = [
  {
    number: '01',
    title: 'Discovery',
    description: 'Understand your goals, current systems and requirements.',
    icon: Lightbulb,
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Define the solution, scope, technology and project plan.',
    icon: Target,
  },
  {
    number: '03',
    title: 'Development',
    description: 'Build and integrate the solution around your requirements.',
    icon: Settings,
  },
  {
    number: '04',
    title: 'Delivery',
    description: 'Test, deploy and discuss future improvements.',
    icon: Rocket,
  },
]

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-4 text-xs font-bold tracking-[0.22em] text-blue-600">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-7 text-[var(--text-secondary)]">
          {description}
        </p>
      )}
    </div>
  )
}

function ServiceFooter() {
  return (
    <footer className="bg-[#09090F] text-white">
      <div className="container-main flex flex-col justify-between gap-5 border-t border-white/10 py-10 sm:flex-row sm:items-center">
        <div>
          <Link to="/" className="text-xl font-black tracking-[0.14em]">
            AVENOR
          </Link>
          <p className="mt-2 text-xs text-zinc-500">
            Intelligent solutions. Meaningful progress.
          </p>
        </div>

        <Link
          to="/"
          className="text-sm text-zinc-400 transition hover:text-white"
        >
          Back to homepage <ArrowUpRight className="ml-1 inline" size={15} />
        </Link>
      </div>
    </footer>
  )
}

export default function ServicePage() {
  const { slug } = useParams()
  const service = serviceData[slug]

  if (!service) {
    return (
      <>
        <MegaNavbar />
        <main className="container-main flex min-h-[65vh] flex-col items-center justify-center py-24 text-center">
          <p className="text-sm font-bold tracking-widest text-blue-600">
            SERVICE NOT FOUND
          </p>
          <h1 className="mt-4 text-4xl font-semibold">
            This service page doesn't exist.
          </h1>
          <Link
            to="/"
            className="mt-8 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 px-7 py-3 text-sm font-semibold text-white"
          >
            Return home
          </Link>
        </main>
        <ServiceFooter />
      </>
    )
  }

  const Icon = service.icon

    return (
    <div className="min-h-screen overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <SEO title={service.title} description={service.description} />
      <MegaNavbar />

      <main>
        <section className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
          <div className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-blue-500/10 blur-[130px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-40 h-[400px] w-[400px] rounded-full bg-pink-500/10 blur-[120px]" />

          <div className="container-main relative">
            <Link
              to="/"
              className="mb-12 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition hover:text-blue-600"
            >
              <ArrowRight className="rotate-180" size={15} />
              Back to homepage
            </Link>

            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <p className="mb-5 text-xs font-bold tracking-[0.24em] text-blue-600">
                  AVENOR SERVICES / {service.number}
                </p>

                <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                  {service.title}
                </h1>

                <p className="gradient-text mt-6 text-xl font-semibold sm:text-2xl">
                  {service.subtitle}
                </p>

                <p className="mt-6 max-w-xl text-base leading-8 text-[var(--text-secondary)]">
                  {service.description}
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <Link
                    to="/#contact"
                    className="rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1"
                  >
                    Discuss your project
                    <ArrowRight className="ml-2 inline" size={17} />
                  </Link>

                  <a
                    href="#capabilities"
                    className="rounded-full border border-[var(--border-color)] px-7 py-4 text-sm font-semibold transition hover:border-blue-500"
                  >
                    Explore capabilities
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8 }}
                className="relative mx-auto flex aspect-square w-full max-w-[390px] items-center justify-center rounded-[48px] border border-[var(--border-color)] bg-[var(--bg-secondary)]"
              >
                <div className={`absolute inset-8 rounded-full bg-gradient-to-br ${service.accent} opacity-20 blur-3xl`} />

                <motion.div
                  animate={{ y: [0, -12, 0], rotate: [0, 4, -4, 0] }}
                  transition={{ duration: 7, repeat: Infinity }}
                  className={`relative flex h-40 w-40 items-center justify-center rounded-[42px] bg-gradient-to-br ${service.accent} text-white shadow-2xl`}
                >
                  <Icon size={72} strokeWidth={1.4} />
                </motion.div>

                <span className="absolute bottom-9 text-xs font-bold tracking-[0.2em] text-[var(--text-secondary)]">
                  AVENOR / {service.number}
                </span>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--border-color)] bg-[var(--bg-secondary)] py-24">
          <div className="container-main grid gap-12 lg:grid-cols-2">
            <SectionTitle
              eyebrow="THE CHALLENGE"
              title="What business problems can this solve?"
              description="Every business has different requirements. These are examples of common challenges this service can help address."
            />

            <div className="grid gap-4">
              {service.problems.map((problem, index) => (
                <motion.div
                  key={problem}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-start gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-bold text-blue-600">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-7 text-[var(--text-secondary)]">
                    {problem}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="capabilities" className="scroll-mt-28 py-24 sm:py-32">
          <div className="container-main">
            <SectionTitle
              eyebrow="WHAT WE CAN BUILD"
              title="Capabilities designed around your requirements."
              description="We can combine relevant technologies and development approaches to create a solution suited to your project."
            />

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.capabilities.map((capability, index) => (
                <motion.div
                  key={capability}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ y: -5 }}
                  className="flex min-h-28 items-start gap-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
                >
                  <div className="rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-3 text-blue-600">
                    <CheckCircle2 size={21} />
                  </div>
                  <p className="pt-1 text-sm font-semibold leading-6">
                    {capability}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#09090F] py-24 text-white sm:py-32">
          <div className="container-main">
            <SectionTitle
              dark
              eyebrow="THE AVENOR APPROACH"
              title="From the first conversation to implementation."
              description="A structured process designed to keep the project clear, collaborative and focused on your business goals."
            />

            <div className="mt-14 grid gap-5 md:grid-cols-4">
              {process.map((step, index) => {
                const StepIcon = step.icon

                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -7 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.04] p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-blue-400">
                        {step.number}
                      </span>
                      <StepIcon className="text-purple-400" size={25} />
                    </div>

                    <h3 className="mt-8 text-xl font-semibold">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-zinc-400">
                      {step.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="container-main grid gap-12 lg:grid-cols-2">
            <SectionTitle
              eyebrow="EXPECTED BENEFITS"
              title="Technology should create meaningful progress."
              description="The specific results depend on your existing systems, project scope and implementation. We focus on building solutions with clear practical value."
            />

            <div className="space-y-4">
              {service.outcomes.map((outcome, index) => (
                <motion.div
                  key={outcome}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-center gap-4 border-b border-[var(--border-color)] pb-5"
                >
                  <CheckCircle2 className="shrink-0 text-blue-500" size={21} />
                  <p className="text-sm font-medium">{outcome}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="container-main">
            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 px-7 py-14 text-white sm:px-12 sm:py-16">
              <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/20" />
              <div className="pointer-events-none absolute -right-5 -top-20 h-52 w-52 rounded-full border border-white/20" />

              <div className="relative max-w-2xl">
                <p className="text-xs font-bold tracking-[0.22em] text-white/75">
                  LET'S DISCUSS YOUR REQUIREMENTS
                </p>

                <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
                  Have a project in mind?
                  <br />
                  Let's explore what's possible.
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/80">
                  Tell us about your business challenge and we can discuss a
                  suitable approach, scope and next steps.
                </p>

                <Link
                  to="/#contact"
                  className="mt-8 inline-flex items-center rounded-full bg-white !text-blue-700 px-7 py-4 text-sm font-semibold transition hover:-translate-y-1"
                >
                  Start a conversation
                  <ArrowRight className="ml-2 !text-blue-700" size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

          <ServiceFooter />
    </div>
  
)
}
