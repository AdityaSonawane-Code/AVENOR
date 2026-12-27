import ContentPage from './pages/ContentPage'
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom'
import ServicePage from './pages/ServicePage'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Bot,
  BrainCircuit,
  Code2,
  Database,
  Workflow,
  Layers3,
  Building2,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Factory,
  Truck,
  Check,
  Sparkles,
  ShieldCheck,
  Mail,
} from 'lucide-react'

import MegaNavbar from './components/layout/MegaNavbar'
import SEO from './components/SEO'

// Replace this with your actual business email before publishing.
const CONTACT_EMAIL = 'your-email@example.com'

const services = [
  {
    id: 'service-ai-automation',
    slug: 'ai-automation',
    number: '01',
    icon: Workflow,
    title: 'AI Automation',
    description:
      'Automate repetitive business operations, connect tools and build intelligent workflows that reduce manual work.',
    tags: ['Workflow automation', 'Process optimization', 'Business automation'],
  },
  {
    id: 'service-ai-agents',
    slug: 'ai-agent-development',
    number: '02',
    icon: Bot,
    title: 'AI Agent Development',
    description:
      'Build intelligent AI agents and assistants that understand tasks, work with information and support business processes.',
    tags: ['AI agents', 'AI chatbots', 'Intelligent assistants'],
  },
  {
    id: 'service-it-consulting',
    slug: 'it-consulting',
    number: '03',
    icon: BrainCircuit,
    title: 'IT Consulting',
    description:
      'Get practical technology guidance to modernize systems, plan digital growth and choose suitable technical solutions.',
    tags: ['Technology strategy', 'AI consulting', 'Digital transformation'],
  },
  {
    id: 'service-custom-software',
    slug: 'custom-software-development',
    number: '04',
    icon: Code2,
    title: 'Custom Software Development',
    description:
      'Develop tailored web applications, internal business platforms and software solutions around your requirements.',
    tags: ['Web applications', 'Custom platforms', 'Software development'],
  },
  {
    id: 'service-data-analytics',
    slug: 'data-analytics',
    number: '05',
    icon: Database,
    title: 'Data Analytics',
    description:
      'Turn business data into useful insights through data processing, reporting, visualization and analytics solutions.',
    tags: ['Data processing', 'Business insights', 'Reporting'],
  },
  {
    id: 'service-integration',
    slug: 'system-integration',
    number: '06',
    icon: Layers3,
    title: 'System Integration',
    description:
      'Connect business applications, APIs and platforms so information can move efficiently across your systems.',
    tags: ['API integration', 'Cloud systems', 'Connected platforms'],
  },
]

const industries = [
  {
    id: 'industry-real-estate',
    icon: Building2,
    name: 'Real Estate',
    detail: 'Lead management and property workflows',
  },
  {
    id: 'industry-healthcare',
    icon: HeartPulse,
    name: 'Healthcare',
    detail: 'Administrative and information workflows',
  },
  {
    id: 'industry-education',
    icon: GraduationCap,
    name: 'Education',
    detail: 'Smarter digital education operations',
  },
  {
    id: 'industry-ecommerce',
    icon: ShoppingBag,
    name: 'E-commerce & Retail',
    detail: 'Customer and order operations',
  },
  {
    id: 'industry-manufacturing',
    icon: Factory,
    name: 'Manufacturing',
    detail: 'Operational process improvement',
  },
  {
    id: 'industry-logistics',
    icon: Truck,
    name: 'Logistics',
    detail: 'Connected logistics processes',
  },
]

const technologies = [
  {
    icon: BrainCircuit,
    title: 'Generative AI',
    text: 'AI-powered applications and intelligent digital experiences.',
  },
  {
    icon: Bot,
    title: 'AI Agents',
    text: 'Systems that support multi-step business tasks.',
  },
  {
    icon: Workflow,
    title: 'Automation',
    text: 'Connected workflows and process automation.',
  },
  {
    icon: Database,
    title: 'Data & Analytics',
    text: 'Structured data, reporting and business insights.',
  },
  {
    icon: Code2,
    title: 'Software Engineering',
    text: 'Modern web applications and digital products.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible AI',
    text: 'Thoughtful implementation, control and oversight.',
  },
]

const projects = [
  {
    category: 'AI WORKFLOW AUTOMATION',
    title: 'AutoFlow AI',
    description:
      'An AI-powered customer support workflow platform for classifying messages, identifying priority and supporting human review.',
    icon: Workflow,
    gradient: 'from-blue-500/20 to-purple-500/20',
    url: 'https://autoflow-ai-three-tau.vercel.app/',
    linkLabel: 'Explore live project',
  },
  {
    category: 'AI-POWERED ANALYSIS',
    title: 'Labelly AI',
    description:
      'An AI-powered food label analysis application designed to make product information easier to understand.',
    icon: BrainCircuit,
    gradient: 'from-purple-500/20 to-pink-500/20',
    url: 'https://labelly-ai.vercel.app/',
    linkLabel: 'Explore live project',
  },
  {
    category: 'DOCUMENT INTELLIGENCE',
    title: 'Intelligent Document Processing',
    description:
      'A developing concept for extracting structured information from business documents and invoices.',
    icon: Database,
    gradient: 'from-pink-500/20 to-blue-500/20',
    url: null,
    linkLabel: 'Concept demonstration',
  },
]

const faqs = [
  {
    q: 'What kind of businesses can work with AVENOR?',
    a: 'We aim to support startups, small and medium businesses, and growing organizations across different industries.',
  },
  {
    q: 'Can you automate our existing business processes?',
    a: 'Yes. We can first understand your current process and then explore suitable automation and integration opportunities.',
  },
  {
    q: 'Do you develop custom software?',
    a: 'Yes. Our service scope includes custom web applications, business software and AI-enabled digital solutions.',
  },
  {
    q: 'Can you build AI agents for our business?',
    a: 'We can explore AI agents for tasks such as information handling, workflow support, customer enquiries and internal operations. The right approach depends on your requirements.',
  },
  {
    q: 'How do we get started?',
    a: 'Share your business challenge through the enquiry form. We can then discuss your requirements and possible next steps.',
  },
]

const processSteps = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We learn about your business, goals and current challenges.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'We explore suitable technologies and define a practical solution.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'We develop and integrate the solution around your requirements.',
  },
  {
    number: '04',
    title: 'Improve',
    description:
      'We review the result and identify opportunities for improvement.',
  },
]

// NEW: Scroll to the top whenever the route changes.
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
}) {
  return (
    <Reveal className="max-w-2xl">
      <p
        className={`mb-4 text-xs font-bold tracking-[0.24em] ${
          dark ? 'text-blue-400' : 'text-blue-600'
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          dark ? 'text-white' : 'text-[var(--text-primary)]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-xl text-base leading-7 ${
            dark ? 'text-zinc-400' : 'text-[var(--text-secondary)]'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-80px)] items-center overflow-hidden pt-[105px] sm:pt-[110px] lg:pt-8"
    >
      <motion.div
        animate={{
          x: [0, 35, 0],
          y: [0, 25, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -right-40 top-10 h-[550px] w-[550px] rounded-full bg-blue-500/10 blur-[130px]"
      />

      <motion.div
        animate={{ x: [0, -25, 0], y: [0, -35, 0] }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -bottom-20 -left-40 h-[450px] w-[450px] rounded-full bg-pink-500/10 blur-[130px]"
      />

      <div className="container-main relative grid items-center gap-10 py-8 sm:gap-12 sm:py-10 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-4 py-2 text-xs font-semibold tracking-wide"
          >
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="h-2 w-2 rounded-full bg-blue-500"
            />
            AI AUTOMATION · TECHNOLOGY · INNOVATION
          </motion.div>

          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[76px]">
            Make your business

            <motion.span
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="gradient-text block"
            >
              work smarter.
            </motion.span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            We design intelligent digital solutions that simplify operations,
            connect systems and help businesses move forward with technology.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-blue-500/20"
            >
              Start a Conversation
              <ArrowRight className="ml-2 inline" size={17} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.04 }}
              href="#services"
              className="rounded-full border border-[var(--border-color)] px-7 py-4 text-sm font-semibold transition hover:border-blue-500"
            >
              Explore Services
            </motion.a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium text-[var(--text-secondary)]">
            <span className="flex items-center gap-2">
              <Check size={15} className="text-blue-500" />
              Business-focused solutions
            </span>

            <span className="flex items-center gap-2">
              <Check size={15} className="text-blue-500" />
              Built around your needs
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[470px]"
        >
          <div className="absolute inset-5 rounded-[40px] bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-2xl" />

          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative overflow-hidden rounded-[32px] border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-2xl shadow-blue-500/10 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-5">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[var(--text-secondary)]">
                  AVENOR / SYSTEMS
                </p>
                <p className="mt-1 text-lg font-semibold">
                  Intelligence in motion.
                </p>
              </div>

              <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                <BrainCircuit size={24} />
              </div>
            </div>

            <div className="py-8">
              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.06, 1],
                }}
                transition={{ duration: 7, repeat: Infinity }}
                className="mx-auto flex h-28 w-28 items-center justify-center rounded-[30px] bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 shadow-2xl shadow-purple-500/30"
              >
                <Sparkles size={48} className="text-white" />
              </motion.div>

              <p className="mt-5 text-center text-sm font-semibold">
                Connected intelligence
              </p>
              <p className="mt-1 text-center text-xs text-[var(--text-secondary)]">
                A smarter way to work
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                ['AI', 'Intelligence'],
                ['01', 'Automation'],
                ['∞', 'Possibilities'],
                ['24/7', 'Digital systems'],
              ].map(([value, label], index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.12 }}
                  whileHover={{ scale: 1.04 }}
                  className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4"
                >
                  <p className="gradient-text text-2xl font-bold">
                    {value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {label}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-500/10 p-4">
              <div className="rounded-full bg-blue-500 p-2 text-white">
                <Workflow size={17} />
              </div>

              <div>
                <p className="text-xs font-semibold">
                  Ideas into intelligent solutions
                </p>
                <p className="mt-1 text-[10px] text-[var(--text-secondary)]">
                  Technology with a purpose
                </p>
              </div>

              <ArrowUpRight className="ml-auto text-blue-500" size={18} />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -right-5 top-24 hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xl sm:block"
          >
            <Bot className="text-purple-500" size={24} />
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-4 shadow-xl sm:block"
          >
            <Code2 className="text-pink-500" size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function About() {
  const values = [
    {
      icon: Workflow,
      title: 'Practical innovation',
      text: 'We focus on useful technology that addresses real operational challenges.',
    },
    {
      icon: BrainCircuit,
      title: 'Intelligent systems',
      text: 'We explore AI and automation to create more connected ways of working.',
    },
  ]

  return (
    <section
      id="about"
      className="scroll-mt-24 border-y border-[var(--border-color)] bg-[var(--bg-secondary)] py-24 sm:py-32"
    >
      <div className="container-main grid gap-14 lg:grid-cols-2 lg:items-center">
        <SectionHeading
          eyebrow="WHO WE ARE"
          title={
            <>
              Technology should make work{' '}
              <span className="gradient-text">simpler.</span>
            </>
          }
          description="AVENOR is an emerging technology and AI solutions venture focused on helping businesses solve practical problems through automation, software and intelligent systems."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {values.map((item, index) => {
            const Icon = item.icon

            return (
              <Reveal key={item.title} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className={`h-full rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 ${
                    index === 1 ? 'sm:translate-y-8' : ''
                  }`}
                >
                  <Icon className="mb-7 text-blue-500" size={30} />
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
                    {item.text}
                  </p>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Services() {
  const serviceRoutes = {
    'service-ai-automation': 'ai-automation',
    'service-ai-agents': 'ai-agent-development',
    'service-it-consulting': 'it-consulting',
    'service-custom-software': 'custom-software-development',
    'service-data-analytics': 'data-analytics',
    'service-integration': 'system-integration',
  }

  return (
    <section
      id="services"
      className="scroll-mt-24 py-24 sm:py-32"
    >
      <div className="container-main">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title={
              <>
                Technology solutions for{' '}
                <span className="gradient-text">what's next.</span>
              </>
            }
            description="From automating everyday work to developing custom digital products, we help turn business challenges into technology opportunities."
          />

          <a
            href="#contact"
            className="group whitespace-nowrap text-sm font-semibold text-blue-600"
          >
            Discuss your requirements
            <ArrowUpRight
              className="ml-1 inline transition group-hover:translate-x-1"
              size={17}
            />
          </a>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            const route = serviceRoutes[service.id]

            return (
              <Reveal key={service.id} delay={index * 0.06}>
                <motion.article
                  id={service.id}
                  whileHover={{ y: -9 }}
                  className="group h-full scroll-mt-28 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)] p-7 transition duration-300 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 p-4 text-blue-600 transition duration-300 group-hover:rotate-3 group-hover:scale-110">
                      <Icon size={25} />
                    </div>

                    <span className="text-xs font-semibold tracking-widest text-[var(--text-secondary)]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-semibold">
                    {service.title}
                  </h3>

                  <p className="mt-3 min-h-[76px] text-sm leading-7 text-[var(--text-secondary)]">
                    {service.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map(tag => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-color)] px-3 py-1.5 text-[10px] font-medium text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/services/${route}`}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold transition group-hover:text-blue-600"
                  >
                    Explore service
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Technology() {
  const accents = [
    {
      glow: 'from-blue-500/25 via-blue-500/5 to-transparent',
      icon: 'from-blue-500/25 to-blue-600/5',
      color: 'text-blue-300',
      border: 'hover:border-blue-400/60',
      shadow: 'hover:shadow-blue-500/20',
      line: 'from-blue-400 to-cyan-400',
    },
    {
      glow: 'from-purple-500/25 via-purple-500/5 to-transparent',
      icon: 'from-purple-500/25 to-purple-600/5',
      color: 'text-purple-300',
      border: 'hover:border-purple-400/60',
      shadow: 'hover:shadow-purple-500/20',
      line: 'from-purple-400 to-pink-400',
    },
    {
      glow: 'from-pink-500/25 via-pink-500/5 to-transparent',
      icon: 'from-pink-500/25 to-pink-600/5',
      color: 'text-pink-300',
      border: 'hover:border-pink-400/60',
      shadow: 'hover:shadow-pink-500/20',
      line: 'from-pink-400 to-rose-400',
    },
    {
      glow: 'from-cyan-500/25 via-cyan-500/5 to-transparent',
      icon: 'from-cyan-500/25 to-cyan-600/5',
      color: 'text-cyan-300',
      border: 'hover:border-cyan-400/60',
      shadow: 'hover:shadow-cyan-500/20',
      line: 'from-cyan-400 to-blue-400',
    },
    {
      glow: 'from-indigo-500/25 via-indigo-500/5 to-transparent',
      icon: 'from-indigo-500/25 to-indigo-600/5',
      color: 'text-indigo-300',
      border: 'hover:border-indigo-400/60',
      shadow: 'hover:shadow-indigo-500/20',
      line: 'from-indigo-400 to-purple-400',
    },
    {
      glow: 'from-rose-500/25 via-rose-500/5 to-transparent',
      icon: 'from-rose-500/25 to-rose-600/5',
      color: 'text-rose-300',
      border: 'hover:border-rose-400/60',
      shadow: 'hover:shadow-rose-500/20',
      line: 'from-rose-400 to-pink-400',
    },
  ]

  return (
    <section
      id="technology"
      className="relative scroll-mt-24 overflow-hidden bg-[#09090F] py-24 text-white sm:py-32"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-600/[0.04] blur-[120px]" />

      <div className="container-main relative">
        <SectionHeading
          dark
          eyebrow="OUR TECHNOLOGY CAPABILITIES"
          title={
            <>
              The technology behind{' '}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                better solutions.
              </span>
            </>
          }
          description="We explore modern AI and software technologies and select suitable approaches based on each project's needs."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((item, index) => {
            const Icon = item.icon
            const accent = accents[index % accents.length]

            return (
              <Reveal key={item.title} delay={index * 0.09}>
                <motion.a
                  href="/#contact"
                  whileHover={{ y: -10, scale: 1.02 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 20,
                  }}
                  className={`group relative block h-full min-h-[300px] overflow-hidden rounded-[28px] border border-white/10 bg-[#11111A] p-7 shadow-[0_12px_40px_rgba(0,0,0,0.25)] transition-all duration-500 hover:bg-[#171722] hover:shadow-2xl ${accent.border} ${accent.shadow}`}
                >
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b ${accent.glow} opacity-50 transition-all duration-700 group-hover:h-64 group-hover:opacity-100`}
                  />

                  <motion.div
                    initial={{ x: '-150%' }}
                    whileHover={{ x: '250%' }}
                    transition={{ duration: 0.85, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -inset-y-10 z-10 w-1/2 -skew-x-[25deg] bg-gradient-to-r from-transparent via-white/[0.10] to-transparent"
                  />

                  <div className="pointer-events-none absolute right-0 top-0 h-36 w-36 rounded-bl-full border-b border-l border-white/[0.04] bg-white/[0.015] transition-all duration-700 group-hover:scale-125 group-hover:bg-white/[0.04]" />

                  <div className="pointer-events-none absolute bottom-10 right-5 select-none text-8xl font-black tracking-tighter text-white/[0.025] transition-all duration-700 group-hover:translate-y-[-8px] group-hover:text-white/[0.05]">
                    0{index + 1}
                  </div>

                  <div className="relative z-20 flex h-full flex-col">
                    <div className="flex items-start justify-between">
                      <motion.div
                        whileHover={{
                          rotate: 10,
                          scale: 1.12,
                          borderRadius: '22px',
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 12,
                        }}
                        className={`relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${accent.icon} ${accent.color} shadow-lg`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <Icon size={29} strokeWidth={1.7} />
                      </motion.div>

                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-bold tracking-[0.18em] text-zinc-500 transition-all duration-300 group-hover:border-white/20 group-hover:text-white">
                        CAPABILITY 0{index + 1}
                      </span>
                    </div>

                    <div className="mt-9">
                      <h3 className="text-xl font-semibold tracking-tight text-white transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-sm text-sm leading-7 text-zinc-400 transition-colors duration-300 group-hover:text-zinc-300">
                        {item.text}
                      </p>
                    </div>

                    <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
                      <span className="text-xs font-semibold text-zinc-400 transition-colors duration-300 group-hover:text-white">
                        Discuss this capability
                      </span>

                      <motion.span
                        whileHover={{ rotate: 45, scale: 1.12 }}
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 15,
                        }}
                        className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-all duration-300 group-hover:border-white/25 group-hover:bg-white/10 ${accent.color}`}
                      >
                        <ArrowUpRight size={18} />
                      </motion.span>
                    </div>
                  </div>

                  <div
                    className={`absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r ${accent.line} transition-all duration-700 ease-out group-hover:w-full`}
                  />

                  <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </motion.a>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.35}>
          <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-6 sm:flex-row sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-300">
                <Sparkles size={21} />
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  Technology should serve your business.
                </p>
                <p className="mt-1 text-xs leading-5 text-zinc-400">
                  We focus on practical solutions, not technology for its own sake.
                </p>
              </div>
            </div>

            <a
              href="/#contact"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-300 transition-colors hover:text-white"
            >
              Discuss your project
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section
      id="industries"
      className="scroll-mt-24 bg-[var(--bg-secondary)] py-24 sm:py-32"
    >
      <div className="container-main">
        <SectionHeading
          eyebrow="INDUSTRIES WE CAN SUPPORT"
          title={
            <>
              Built for different businesses.{' '}
              <span className="gradient-text">Designed for impact.</span>
            </>
          }
          description="Our solutions can be adapted to the unique workflows, systems and requirements of different industries."
        />

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const Icon = industry.icon

            return (
              <Reveal key={industry.id} delay={index * 0.06}>
                <motion.a
                  href="#contact"
                  whileHover={{ x: 6 }}
                  className="group flex h-full items-center gap-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition hover:border-blue-500/50"
                >
                  <div className="rounded-xl bg-gradient-to-br from-blue-500/10 to-pink-500/10 p-3 text-purple-500 transition group-hover:scale-110">
                    <Icon size={24} />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold">{industry.name}</h3>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {industry.detail}
                    </p>
                  </div>

                  <ArrowUpRight
                    className="text-[var(--text-secondary)] transition group-hover:text-blue-600"
                    size={17}
                  />
                </motion.a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Approach() {
  return (
    <section
      id="approach"
      className="scroll-mt-24 py-24 sm:py-32"
    >
      <div className="container-main">
        <SectionHeading
          eyebrow="HOW WE WORK"
          title={
            <>
              From business challenge to{' '}
              <span className="gradient-text">digital solution.</span>
            </>
          }
          description="A collaborative approach that keeps your business needs at the center of the project."
        />

        <div className="relative mt-16 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-blue-500/10 via-purple-500/60 to-pink-500/10 md:block" />

          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="relative h-full border-t-2 border-blue-500/30 pt-6 transition hover:border-blue-500 md:border-t-0"
              >
                <div className="relative z-10 mb-6 flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/30 bg-[var(--bg-card)] text-xs font-bold text-blue-600">
                  {step.number}
                </div>

                <h3 className="text-xl font-semibold">{step.title}</h3>

                <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  {step.description}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section
      id="work"
      className="scroll-mt-24 bg-[var(--bg-secondary)] py-24 sm:py-32"
    >
      <div className="container-main">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title={
              <>
                Ideas shaped into{' '}
                <span className="gradient-text">solutions.</span>
              </>
            }
            description="Explore selected AI and software projects that demonstrate the kinds of solutions we develop."
          />

          <span className="text-xs text-[var(--text-secondary)]">
            PROJECTS & DEMONSTRATIONS
          </span>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <Reveal key={project.title} delay={index * 0.1}>
                <motion.article
                  whileHover={{ y: -8 }}
                  className="group h-full overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-card)]"
                >
                  <div
                    className={`relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
                  >
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage:
                          'radial-gradient(var(--text-secondary) 0.7px, transparent 0.7px)',
                        backgroundSize: '16px 16px',
                      }}
                    />

                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.15 }}
                      className="relative flex h-28 w-28 items-center justify-center rounded-[32px] border border-white/30 bg-white/30 text-blue-700 shadow-2xl backdrop-blur-xl"
                    >
                      <Icon size={48} />
                    </motion.div>

                    <span className="absolute left-6 top-6 text-xs font-bold tracking-widest text-[var(--text-primary)]/60">
                      0{index + 1}
                    </span>

                    <ArrowUpRight
                      className="absolute right-6 top-6 text-[var(--text-primary)]"
                      size={22}
                    />
                  </div>

                  <div className="p-7">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-blue-600">
                      {project.category}
                    </p>

                    <h3 className="mt-3 text-xl font-semibold">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                      {project.description}
                    </p>

                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3"
                      >
                        {project.linkLabel}
                        <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <span className="mt-6 inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <Sparkles size={14} />
                        {project.linkLabel}
                      </span>
                    )}
                  </div>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Insights() {
  return (
    <section
      id="insights"
      className="scroll-mt-24 py-20"
    >
      <div className="container-main">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[32px] border border-[var(--border-color)] bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-blue-600">
                AVENOR INSIGHTS
              </p>

              <h2 className="mt-4 text-3xl font-semibold">
                Ideas. Technology. Possibilities.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--text-secondary)]">
                Our insights section will bring together practical ideas about
                AI, automation, software and digital transformation.
              </p>
            </div>

            <a
              href="#contact"
              className="shrink-0 rounded-full border border-[var(--border-color)] px-6 py-3 text-sm font-semibold transition hover:border-blue-500"
            >
              Suggest a topic
              <ArrowUpRight className="ml-2 inline" size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-[var(--bg-secondary)] py-24"
    >
      <div className="container-main grid gap-12 lg:grid-cols-2">
        <SectionHeading
          eyebrow="COMMON QUESTIONS"
          title={
            <>
              A few things you may{' '}
              <span className="gradient-text">want to know.</span>
            </>
          }
          description="Some starting points before we discuss your business requirements."
        />

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = open === index
            const panelId = `faq-answer-${index}`

            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-semibold"
                >
                  {faq.q}

                  <span
                    className={`text-xl text-blue-600 transition-transform ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-7 text-[var(--text-secondary)]">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Careers() {
  return (
    <section
      id="careers"
      className="scroll-mt-24 py-16"
    >
      <div className="container-main">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--border-color)] p-8 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-blue-600">
                CAREERS AT AVENOR
              </p>

              <h2 className="mt-3 text-2xl font-semibold">
                Interested in building with us?
              </h2>

              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Get in touch to discuss future opportunities.
              </p>
            </div>

            <a
              href="#contact"
              className="rounded-full border border-[var(--border-color)] px-6 py-3 text-sm font-semibold transition hover:border-blue-500"
            >
              Connect with us
              <ArrowUpRight className="ml-2 inline" size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  })

  const [error, setError] = useState('')

  function updateField(event) {
    const { name, value } = event.target

    setForm(current => ({
      ...current,
      [name]: value,
    }))

    if (error) setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (CONTACT_EMAIL === 'your-email@example.com') {
      setError(
        'Please configure your business email address in App.jsx before using this form.'
      )
      return
    }

    const subject = encodeURIComponent(
      `AVENOR project enquiry from ${form.name}`
    )

    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Service: ${form.service}`,
        '',
        'Project details:',
        form.message,
      ].join('\n')
    )

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-[#09090F] py-24 text-white sm:py-32"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="pointer-events-none absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[130px]"
      />

      <motion.div
        animate={{ scale: [1, 1.15, 1], y: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
        className="pointer-events-none absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full bg-pink-600/20 blur-[130px]"
      />

      <div className="container-main relative grid gap-14 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-xs font-bold tracking-[0.24em] text-blue-400">
            LET'S BUILD SOMETHING
          </p>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Have a challenge?

            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's solve it.
            </span>
          </h2>

          <p className="mt-7 max-w-md leading-8 text-zinc-400">
            Tell us what you're trying to improve. Let's explore how AI,
            automation and software can help your business.
          </p>

          <div className="mt-12 space-y-5 text-sm text-zinc-300">
            <p className="flex items-center gap-3">
              <Check className="text-blue-400" size={17} />
              Share your business challenge
            </p>

            <p className="flex items-center gap-3">
              <Check className="text-blue-400" size={17} />
              Explore possible solutions
            </p>

            <p className="flex items-center gap-3">
              <Check className="text-blue-400" size={17} />
              Discuss the next steps
            </p>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-zinc-400">
            <Mail size={17} className="text-blue-400" />
            Project enquiries are welcome.
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 sm:p-8"
        >
          <h3 className="text-xl font-semibold">
            Tell us about your project
          </h3>

          <p className="mt-2 text-sm text-zinc-400">
            Share a few details to start the conversation.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-medium text-zinc-300">
              Your name

              <input
                required
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={updateField}
                placeholder="Full name"
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-blue-400"
              />
            </label>

            <label className="text-xs font-medium text-zinc-300">
              Email address

              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={updateField}
                placeholder="you@company.com"
                className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-blue-400"
              />
            </label>
          </div>

          <label className="mt-5 block text-xs font-medium text-zinc-300">
            What do you need help with?

            <select
              required
              name="service"
              value={form.service}
              onChange={updateField}
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#17171F] px-4 py-3 text-sm text-white outline-none focus:border-blue-400"
            >
              <option value="">Select a service</option>

              {services.map(service => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}

              <option value="Not sure yet">Not sure yet</option>
            </select>
          </label>

          <label className="mt-5 block text-xs font-medium text-zinc-300">
            Project details

            <textarea
              required
              name="message"
              rows="4"
              value={form.message}
              onChange={updateField}
              placeholder="Tell us about your idea or challenge..."
              className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-blue-400"
            />
          </label>

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-xs leading-5 text-red-300"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-[#09090F]"
          >
            Prepare project enquiry
            <ArrowUpRight className="ml-2 inline" size={17} />
          </button>

          <p className="mt-4 text-center text-[10px] leading-5 text-zinc-500">
            Your default email application opens with the enquiry prepared.
            Nothing is sent automatically.
          </p>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  const footerGroups = [
    {
      title: 'Explore',
      links: [
        ['About Us', '#about'],
        ['Our Services', '#services'],
        ['Industries', '#industries'],
        ['Our Work', '#work'],
      ],
    },
    {
      title: 'Capabilities',
      links: [
        ['AI Automation', '/services/ai-automation'],
        ['AI Agents', '/services/ai-agent-development'],
        ['IT Consulting', '/services/it-consulting'],
        ['Data Analytics', '/services/data-analytics'],
      ],
    },
    {
      title: 'Company',
      links: [
        ['Our Approach', '#approach'],
        ['Insights', '#insights'],
        ['Careers', '#careers'],
        ['Contact', '#contact'],
      ],
    },
  ]

  return (
    <footer className="bg-[#09090F] text-white">
      <div className="container-main border-t border-white/10 py-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="text-2xl font-black tracking-[0.14em]"
            >
              AVENOR
            </a>

            <p className="mt-4 max-w-xs text-sm leading-7 text-zinc-500">
              Intelligent solutions. Meaningful progress. Technology designed
              to make work simpler.
            </p>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:gap-3"
            >
              Start a conversation
              <ArrowUpRight size={16} />
            </a>
          </div>

          {footerGroups.map(group => (
            <div key={group.title}>
              <h3 className="mb-5 text-xs font-bold tracking-widest text-zinc-300">
                {group.title}
              </h3>

              <div className="space-y-4">
                {group.links.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="block text-xs text-zinc-500 transition hover:translate-x-1 hover:text-white"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} AVENOR. All rights reserved.
          </p>

          <p>
            AI Automation · Software · Technology Consulting
          </p>
        </div>
      </div>
    </footer>
  )
}

function GoToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          whileHover={{ scale: 1.12, y: -4 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Go to top"
          title="Go to top"
          className="fixed bottom-7 right-7 z-[100] flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 text-white shadow-xl shadow-purple-500/25 transition-shadow hover:shadow-2xl hover:shadow-purple-500/40"
        >
          <ArrowUp size={22} strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

function HomePage() {
  return (
    <>
      <SEO
        title="AI Automation & IT Consulting"
        description="AVENOR helps businesses transform operations with AI automation, intelligent agents, custom software, data analytics and IT consulting."
      />
      <MegaNavbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Technology />
        <Industries />
        <Approach />
        <Work />
        <Insights />
        <FAQ />
        <Careers />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>

<Route path="/technology/:slug" element={<ContentPage section="technology" />} />
<Route path="/industries/:slug" element={<ContentPage section="industries" />} />
<Route path="/company/:slug" element={<ContentPage section="company" />} />
<Route path="/resources/:slug" element={<ContentPage section="resources" />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <GoToTop />
    </>
  )
}
