
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  BrainCircuit,
  Database,
  Bot,
  Cloud,
  Layers3,
  ShieldCheck,
  Code2,
  Building2,
  HeartPulse,
  GraduationCap,
  BriefcaseBusiness,
  ShoppingBag,
  Factory,
  Truck,
  Rocket,
  Users,
  Workflow,
  Target,
  Lightbulb,
  BookOpen,
  MessageCircle,
  CheckCircle2,
  Compass,
  FileText,
  Globe,
  Cpu,
  ChartNoAxesCombined,
  Settings,
  Handshake,
  Mail,
} from 'lucide-react'

import MegaNavbar from '../components/layout/MegaNavbar'
import SEO from '../components/SEO'

const pageData = {
  technology: {
    'generative-ai': {
      icon: Sparkles,
      eyebrow: 'ARTIFICIAL INTELLIGENCE',
      title: 'Generative AI',
      subtitle: 'Create smarter experiences with generative AI.',
      description: 'We help businesses explore and implement generative AI solutions that can create content, process information, assist teams, and improve everyday workflows.',
      intro: 'Generative AI can turn natural language instructions into useful outputs, from content and summaries to structured information and business assistance. The key is applying it to a real business requirement.',
      capabilities: ['AI-powered content generation', 'Document understanding and summarization', 'Intelligent information extraction', 'AI-assisted business workflows'],
      benefits: ['Reduce repetitive manual work', 'Make information easier to use', 'Support faster content workflows', 'Build new AI-powered experiences'],
      applications: ['Document processing', 'Knowledge assistance', 'Content workflows', 'Customer support assistance'],
    },
    'large-language-models': {
      icon: BrainCircuit,
      eyebrow: 'AI MODELS',
      title: 'Large Language Models',
      subtitle: 'Bring language intelligence into your applications.',
      description: 'We work with large language models to build applications that understand instructions, process text, answer questions, and support business tasks.',
      intro: 'Large language models provide a foundation for natural language applications. Their value depends on selecting suitable models, designing reliable prompts, and connecting them to the right business context.',
      capabilities: ['LLM-powered application development', 'Prompt and context engineering', 'Model selection and integration', 'Structured AI response generation'],
      benefits: ['Natural language interfaces', 'More accessible business information', 'Flexible AI application workflows', 'Practical integration with existing systems'],
      applications: ['Business assistants', 'Text classification', 'Information extraction', 'Internal knowledge tools'],
    },
    rag: {
      icon: Database,
      eyebrow: 'KNOWLEDGE-BASED AI',
      title: 'Retrieval-Augmented Generation',
      subtitle: 'Connect AI responses to your business knowledge.',
      description: 'We design RAG solutions that retrieve relevant information from selected knowledge sources and use that context to support more informed AI responses.',
      intro: 'Retrieval-Augmented Generation combines information retrieval with language models. Instead of relying only on a model’s general knowledge, an application can retrieve relevant content from an approved knowledge base.',
      capabilities: ['Document ingestion and processing', 'Knowledge-base preparation', 'Semantic search and retrieval', 'Context-aware response generation'],
      benefits: ['Make internal knowledge easier to access', 'Use relevant business documents as context', 'Support more grounded responses', 'Keep knowledge sources manageable'],
      applications: ['Internal knowledge assistants', 'Policy and documentation search', 'Product information assistants', 'Document question answering'],
    },
    'intelligent-ai-agents': {
      icon: Bot,
      eyebrow: 'AUTONOMOUS WORKFLOWS',
      title: 'Intelligent AI Agents',
      subtitle: 'Build AI agents that can work through defined tasks.',
      description: 'We develop AI agent workflows that interpret instructions, use approved tools, perform defined steps, and involve people when decisions require human oversight.',
      intro: 'AI agents can coordinate multiple steps toward a goal. A reliable agent needs clearly defined permissions, task boundaries, validation, and appropriate human review.',
      capabilities: ['Task-oriented AI agents', 'Tool and API integration', 'Multi-step workflow orchestration', 'Human approval and review flows'],
      benefits: ['Reduce repetitive task coordination', 'Connect multiple workflow steps', 'Improve process consistency', 'Keep important decisions reviewable'],
      applications: ['Research and information workflows', 'Business operations', 'Document processing', 'Task routing and coordination'],
    },
    'cloud-infrastructure': {
      icon: Cloud,
      eyebrow: 'CLOUD ENGINEERING',
      title: 'Cloud & Infrastructure',
      subtitle: 'Build a dependable foundation for digital products.',
      description: 'We help plan and implement cloud-based application infrastructure, deployment workflows, and environments suited to your product requirements.',
      intro: 'Cloud infrastructure provides the foundation for hosting applications, APIs, databases, and AI services. Good architecture considers reliability, security, maintainability, and operating costs.',
      capabilities: ['Cloud deployment planning', 'Application hosting and configuration', 'Environment management', 'Deployment workflow setup'],
      benefits: ['A structured deployment foundation', 'Simpler application releases', 'Infrastructure aligned with requirements', 'A clearer path to future growth'],
      applications: ['Web application hosting', 'Backend API deployment', 'AI application infrastructure', 'Development and production environments'],
    },
    'api-integrations': {
      icon: Layers3,
      eyebrow: 'CONNECTED SYSTEMS',
      title: 'API & Integrations',
      subtitle: 'Make your software systems work together.',
      description: 'We build API connections and integrations that help applications exchange information and coordinate business workflows.',
      intro: 'Businesses often rely on multiple software tools. APIs provide a structured way for these systems to communicate, share information, and trigger actions.',
      capabilities: ['REST API development', 'Third-party API integration', 'Application-to-application connections', 'Data exchange workflows'],
      benefits: ['Reduce disconnected processes', 'Improve information flow', 'Connect existing applications', 'Support more coordinated operations'],
      applications: ['CRM and business tools', 'Payment and order workflows', 'Internal software connections', 'AI service integrations'],
    },
    'data-engineering': {
      icon: ChartNoAxesCombined,
      eyebrow: 'DATA FOUNDATIONS',
      title: 'Data Engineering',
      subtitle: 'Build better foundations for useful business data.',
      description: 'We help structure, prepare, and move business data so applications and teams can use it more effectively.',
      intro: 'Data engineering focuses on the systems and processes that make information available and usable. Reliable data foundations support analytics, reporting, and AI applications.',
      capabilities: ['Data collection and preparation', 'Data transformation workflows', 'Database design support', 'Data pipeline development'],
      benefits: ['More organized information', 'Consistent data workflows', 'Improved data accessibility', 'A foundation for analytics and AI'],
      applications: ['Business reporting pipelines', 'Data consolidation', 'Application data processing', 'Analytics preparation'],
    },
    'security-governance': {
      icon: ShieldCheck,
      eyebrow: 'RESPONSIBLE TECHNOLOGY',
      title: 'Security & Governance',
      subtitle: 'Build technology with responsible controls in mind.',
      description: 'We consider security, access, privacy, and governance requirements when designing and integrating digital systems and AI workflows.',
      intro: 'Technology solutions should be designed with appropriate safeguards. Security and governance practices help define who can access information, what systems can do, and how important actions are reviewed.',
      capabilities: ['Access-control planning', 'Secure integration practices', 'AI workflow boundaries', 'Data handling considerations'],
      benefits: ['Clearer system permissions', 'More controlled workflows', 'Better visibility into important actions', 'Responsible technology implementation'],
      applications: ['Role-based access planning', 'Human approval workflows', 'Sensitive data handling', 'AI system oversight'],
    },
  },

  industries: {
    'real-estate': {
      icon: Building2,
      eyebrow: 'INDUSTRY SOLUTIONS',
      title: 'Real Estate',
      subtitle: 'Simplify property operations and lead management.',
      description: 'We help real estate businesses explore automation and digital tools for enquiries, lead coordination, property information, and operational workflows.',
      intro: 'Real estate teams manage enquiries, property details, follow-ups, documents, and coordination across multiple people. Connected digital workflows can make these activities easier to manage.',
      capabilities: ['Enquiry classification and routing', 'Lead follow-up workflows', 'Property information management', 'Document and report processing'],
      benefits: ['Organized enquiry handling', 'More consistent follow-up processes', 'Easier access to property information', 'Reduced repetitive administration'],
      applications: ['Lead management', 'Property enquiry assistance', 'Document workflows', 'Internal coordination'],
    },
    healthcare: {
      icon: HeartPulse,
      eyebrow: 'INDUSTRY SOLUTIONS',
      title: 'Healthcare',
      subtitle: 'Support healthcare administration with practical technology.',
      description: 'We explore digital solutions for administrative workflows, information coordination, document handling, and operational efficiency in healthcare environments.',
      intro: 'Healthcare organizations handle complex administrative processes and sensitive information. Technology should support staff workflows while respecting privacy, security, and appropriate professional oversight.',
      capabilities: ['Administrative workflow automation', 'Document organization', 'Information routing', 'Internal knowledge assistance'],
      benefits: ['More organized administrative tasks', 'Improved information accessibility', 'Reduced repetitive data handling', 'Clearer process coordination'],
      applications: ['Administrative requests', 'Document processing', 'Internal information search', 'Workflow tracking'],
    },
    education: {
      icon: GraduationCap,
      eyebrow: 'INDUSTRY SOLUTIONS',
      title: 'Education',
      subtitle: 'Make education operations more connected and efficient.',
      description: 'We help educational institutions explore digital tools for enquiries, student administration, information access, and repetitive operational tasks.',
      intro: 'Educational organizations coordinate student enquiries, admissions, documents, communication, and internal processes. Well-designed systems can simplify these workflows for administrative teams.',
      capabilities: ['Enquiry and admission workflows', 'Document processing', 'Information assistance', 'Administrative task automation'],
      benefits: ['More organized enquiries', 'Simplified administrative processes', 'Easier information access', 'Consistent workflow handling'],
      applications: ['Admission enquiry routing', 'Student information assistance', 'Document organization', 'Internal process automation'],
    },
    'professional-services': {
      icon: BriefcaseBusiness,
      eyebrow: 'INDUSTRY SOLUTIONS',
      title: 'Professional Services',
      subtitle: 'Connect the workflows behind service delivery.',
      description: 'We help professional service firms improve internal coordination, document workflows, reporting, and information management through practical technology.',
      intro: 'Consultancies, agencies, and service providers manage client information, documents, projects, and recurring administrative work. Digital workflows can help bring these activities together.',
      capabilities: ['Client enquiry management', 'Document and knowledge workflows', 'Project process automation', 'Reporting and data organization'],
      benefits: ['More consistent internal processes', 'Better information organization', 'Reduced manual coordination', 'Clearer operational workflows'],
      applications: ['Client onboarding', 'Document review workflows', 'Project coordination', 'Business reporting'],
    },
    'ecommerce-retail': {
      icon: ShoppingBag,
      eyebrow: 'INDUSTRY SOLUTIONS',
      title: 'E-commerce & Retail',
      subtitle: 'Improve the workflows behind customer and order operations.',
      description: 'We help commerce businesses explore automation for customer enquiries, order information, product data, and recurring operational tasks.',
      intro: 'E-commerce and retail operations involve customer questions, order updates, product information, returns, and inventory coordination. Connected systems can reduce fragmented work.',
      capabilities: ['Customer enquiry classification', 'Order workflow integration', 'Product information assistance', 'Operational reporting'],
      benefits: ['More organized customer requests', 'Connected order information', 'Reduced repetitive support tasks', 'Better operational visibility'],
      applications: ['Order status workflows', 'Customer support triage', 'Product information tools', 'Returns request routing'],
    },
    manufacturing: {
      icon: Factory,
      eyebrow: 'INDUSTRY SOLUTIONS',
      title: 'Manufacturing',
      subtitle: 'Connect information across manufacturing operations.',
      description: 'We explore software, integration, and automation opportunities for manufacturing workflows, operational information, reporting, and coordination.',
      intro: 'Manufacturing businesses coordinate production information, documentation, inventory, maintenance requests, and operational reporting. Digital systems can help make these processes more connected.',
      capabilities: ['Operational data workflows', 'Document and report processing', 'System integration', 'Internal request automation'],
      benefits: ['More accessible operational information', 'Improved process coordination', 'Reduced manual data handling', 'Connected business systems'],
      applications: ['Production reporting', 'Document workflows', 'Maintenance request routing', 'Inventory information systems'],
    },
    logistics: {
      icon: Truck,
      eyebrow: 'INDUSTRY SOLUTIONS',
      title: 'Logistics',
      subtitle: 'Bring greater structure to logistics workflows.',
      description: 'We help logistics businesses explore connected systems for shipment information, document handling, operational requests, and coordination.',
      intro: 'Logistics operations depend on timely information moving between teams, systems, and partners. Technology can help organize repetitive tasks and make information easier to access.',
      capabilities: ['Shipment information workflows', 'Document processing', 'Request routing and tracking', 'System and API integration'],
      benefits: ['More organized operational requests', 'Improved information flow', 'Reduced repetitive administration', 'Better-connected systems'],
      applications: ['Shipment status assistance', 'Logistics document workflows', 'Operations request routing', 'Reporting and data consolidation'],
    },
    'startups-smes': {
      icon: Rocket,
      eyebrow: 'INDUSTRY SOLUTIONS',
      title: 'Startups & SMEs',
      subtitle: 'Build practical digital foundations as your business grows.',
      description: 'We help startups and small businesses identify useful technology opportunities and build software, integrations, and automation around real operational needs.',
      intro: 'Growing businesses need tools that solve immediate problems without adding unnecessary complexity. A focused technology approach can help teams improve processes while keeping future needs in mind.',
      capabilities: ['MVP and custom application development', 'Business workflow automation', 'AI-powered tools', 'System integration'],
      benefits: ['Technology aligned with business priorities', 'Less repetitive manual work', 'Connected business processes', 'A foundation for future development'],
      applications: ['Internal business tools', 'Lead and enquiry workflows', 'AI-powered applications', 'Operational dashboards'],
    },
  },

  company: {
    about: {
      icon: Users,
      eyebrow: 'ABOUT AVENOR',
      title: 'Technology with a purpose.',
      subtitle: 'We turn practical business challenges into technology opportunities.',
      description: 'AVENOR is an AI automation and IT consulting initiative focused on building useful digital solutions, intelligent workflows, and custom software for businesses.',
      intro: 'We believe technology should make work simpler, information more accessible, and business processes more connected. Our focus is on understanding the problem before selecting the technology.',
      capabilities: ['AI and workflow automation', 'Custom software development', 'Technology consulting', 'System integration and data solutions'],
      benefits: ['Problem-first thinking', 'Practical technology choices', 'Solutions shaped around requirements', 'A focus on maintainable implementation'],
      applications: ['Business process improvement', 'AI-powered applications', 'Connected software systems', 'Digital product development'],
    },
    'our-approach': {
      icon: Compass,
      eyebrow: 'HOW WE WORK',
      title: 'A clear approach to building technology.',
      subtitle: 'Understand the problem. Plan the solution. Build with purpose.',
      description: 'Our approach is centered on understanding business requirements, choosing suitable technology, developing in clear stages, and improving based on feedback.',
      intro: 'Every project starts with a different challenge. We use a structured process to understand the expected outcome and keep the implementation aligned with the original requirement.',
      capabilities: ['Understand business requirements', 'Define scope and technical direction', 'Develop and validate the solution', 'Review and improve the result'],
      benefits: ['Clearer project expectations', 'More focused development', 'Regular progress visibility', 'A structured path from idea to implementation'],
      applications: ['New software projects', 'Automation initiatives', 'AI proof-of-concepts', 'Existing system improvements'],
    },
    'our-work': {
      icon: Code2,
      eyebrow: 'PROJECTS & DEMONSTRATIONS',
      title: 'Explore what we are building.',
      subtitle: 'Practical projects that demonstrate our technology capabilities.',
      description: 'Explore selected AI and software projects developed to demonstrate real-world workflows, application design, and practical uses of technology.',
      intro: 'Our project work helps demonstrate how ideas can become working applications. The examples below are independent projects and demonstrations, not claims of completed client engagements.',
      capabilities: ['AI workflow applications', 'Food label analysis concepts', 'Full-stack web development', 'API and backend integration'],
      benefits: ['See practical implementations', 'Understand our technical direction', 'Explore working product experiences', 'Discover potential solution approaches'],
      applications: ['AutoFlow AI', 'Labelly AI', 'AI-powered workflow concepts', 'Custom software demonstrations'],
    },
    'case-studies': {
      icon: BookOpen,
      eyebrow: 'PROJECT EXAMPLES',
      title: 'From ideas to working demonstrations.',
      subtitle: 'Explore project examples and the problems they are designed to address.',
      description: 'We use project demonstrations to show how AI and software can support practical tasks. Public client case studies will be added when verified client engagements are available to share.',
      intro: 'Transparent project examples are an important way to understand how a solution works. Our current public examples are product demonstrations rather than published client case studies.',
      capabilities: ['Problem and use-case definition', 'Workflow and feature design', 'Application development', 'Implementation and testing'],
      benefits: ['Understand the problem being addressed', 'Explore solution workflows', 'See technology in practical use', 'Evaluate possible applications'],
      applications: ['AutoFlow AI — customer support triage and workflow demonstration', 'Labelly AI — food label analysis application', 'Additional project examples as they become available'],
    },
    careers: {
      icon: BriefcaseBusiness,
      eyebrow: 'CAREERS AT AVENOR',
      title: 'Build what comes next.',
      subtitle: 'Interested in AI, software, and solving practical problems?',
      description: 'AVENOR is interested in connecting with people who enjoy learning, building useful technology, and exploring practical applications of AI and software.',
      intro: 'As our work develops, opportunities may emerge across software engineering, AI development, design, research, and business operations. This page shares our areas of interest; it does not represent a currently open vacancy.',
      capabilities: ['AI and machine learning', 'Full-stack development', 'Automation and integrations', 'Product design and research'],
      benefits: ['Work on practical technology ideas', 'Explore emerging AI applications', 'Develop hands-on project experience', 'Contribute to a growing initiative'],
      applications: ['Software development', 'AI engineering', 'Product and UI/UX', 'Technology research'],
    },
    contact: {
      icon: MessageCircle,
      eyebrow: 'CONTACT AVENOR',
      title: 'Let’s start a conversation.',
      subtitle: 'Tell us about the challenge you want to solve.',
      description: 'Whether you are exploring automation, planning a software product, or evaluating an AI opportunity, we would be glad to understand your requirements.',
      intro: 'A useful first conversation starts with the problem, the people affected by it, and the outcome you want to achieve. Share a few details and we can explore possible next steps.',
      capabilities: ['Discuss a business challenge', 'Explore an AI opportunity', 'Understand software requirements', 'Evaluate integration possibilities'],
      benefits: ['A clearer understanding of your needs', 'An opportunity to discuss suitable approaches', 'A starting point for project planning', 'A conversation focused on practical outcomes'],
      applications: ['AI automation enquiries', 'Custom software enquiries', 'IT consulting discussions', 'Integration and development requests'],
    },
    'book-consultation': {
      icon: Handshake,
      eyebrow: 'CONSULTATION',
      title: 'Let’s discuss your idea.',
      subtitle: 'Explore the right technology direction before you build.',
      description: 'Use an initial consultation to explain your requirements, discuss possible approaches, and understand what a practical solution could involve.',
      intro: 'A consultation can help turn an early idea into a clearer problem statement and possible project direction. We focus on your goals, existing systems, and important constraints.',
      capabilities: ['Discuss your current process', 'Identify potential automation opportunities', 'Explore technology options', 'Outline possible next steps'],
      benefits: ['More clarity before development', 'A better-defined problem', 'An initial view of technical possibilities', 'A structured starting point'],
      applications: ['AI and automation planning', 'Software project discussions', 'Technology strategy', 'System integration planning'],
    },
    'request-quote': {
      icon: FileText,
      eyebrow: 'PROJECT ENQUIRY',
      title: 'Request a project quote.',
      subtitle: 'Share your requirements and let’s understand the scope.',
      description: 'Tell us what you want to build or improve. Project scope, complexity, integrations, and delivery requirements help shape a meaningful estimate.',
      intro: 'A useful project estimate starts with understanding the required features, users, systems, constraints, and expected outcome. We review the information before discussing a suitable approach.',
      capabilities: ['Understand project requirements', 'Identify key features and integrations', 'Discuss implementation scope', 'Outline possible project stages'],
      benefits: ['A more informed project discussion', 'Clearer scope expectations', 'Better understanding of dependencies', 'A starting point for estimation'],
      applications: ['Custom software projects', 'AI application development', 'Workflow automation', 'API and system integrations'],
    },
  },

  resources: {
    insights: {
      icon: BookOpen,
      eyebrow: 'KNOWLEDGE & IDEAS',
      title: 'Insights & Technology Perspectives',
      subtitle: 'Explore ideas around AI, automation, and digital business.',
      description: 'A resource space for exploring practical technology concepts, business automation opportunities, and developments in AI and software.',
      intro: 'Choosing technology is easier when the underlying concepts and trade-offs are understood. This section is intended to grow with useful explanations, perspectives, and practical learning resources.',
      capabilities: ['AI and automation concepts', 'Software development perspectives', 'Business technology discussions', 'Practical implementation considerations'],
      benefits: ['Build a better understanding of technology', 'Explore potential use cases', 'Consider implementation trade-offs', 'Make more informed technology decisions'],
      applications: ['AI adoption', 'Workflow improvement', 'Software architecture', 'Digital transformation'],
    },
    faqs: {
      icon: MessageCircle,
      eyebrow: 'HELP & INFORMATION',
      title: 'Frequently Asked Questions',
      subtitle: 'Answers to common questions about working with AVENOR.',
      description: 'Learn about our services, project approach, technology capabilities, and the information that helps us understand a new project.',
      intro: 'Every project is different, but some questions come up frequently. These answers provide a starting point for understanding how we approach technology work.',
      capabilities: ['Service and capability information', 'Project planning guidance', 'Technology and integration discussions', 'Initial enquiry guidance'],
      benefits: ['Understand the types of work we explore', 'Know what to prepare for a discussion', 'Learn about the project process', 'Set clearer expectations'],
      applications: ['Service selection', 'Project preparation', 'Technology planning', 'Initial discussions'],
    },
    'project-process': {
      icon: Workflow,
      eyebrow: 'OUR WORKFLOW',
      title: 'The Project Process',
      subtitle: 'A structured journey from requirements to implementation.',
      description: 'Our project process helps keep requirements, technical decisions, development, and feedback aligned throughout the work.',
      intro: 'A clear process reduces uncertainty and helps keep development focused. We organize project work around four practical stages that can be adapted to the scope of each engagement.',
      capabilities: ['Discovery — understand goals and requirements', 'Strategy — define scope and technical direction', 'Development — build and validate the solution', 'Delivery — review, hand over, and identify improvements'],
      benefits: ['Clearer project direction', 'Defined implementation priorities', 'Structured development stages', 'Feedback-informed improvements'],
      applications: ['New application development', 'AI automation projects', 'System integration', 'Existing product improvements'],
    },
    'service-overview': {
      icon: Layers3,
      eyebrow: 'OUR CAPABILITIES',
      title: 'AVENOR Service Overview',
      subtitle: 'Explore our AI, software, data, and consulting capabilities.',
      description: 'From workflow automation to custom software and technology consulting, explore the areas where AVENOR can help you evaluate and build digital solutions.',
      intro: 'The right service depends on the problem you are trying to solve. Our capabilities cover AI implementation, software development, data workflows, integrations, and technology planning.',
      capabilities: ['AI Automation and AI Agent Development', 'AI Chatbot and Business Process Automation', 'Custom Software and Web Application Development', 'API Development and System Integration', 'IT Consulting and AI Strategy', 'Data Analytics and Digital Transformation'],
      benefits: ['Explore solutions by business need', 'Understand relevant technology capabilities', 'Identify possible project directions', 'Start a focused requirements discussion'],
      applications: ['AI and automation', 'Software and application development', 'Consulting and data', 'Integration and transformation'],
    },
  },
}

const sectionNames = {
  technology: 'Technology',
  industries: 'Industries',
  company: 'Company',
  resources: 'Resources',
}

function PageFooter() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)]">
      <div className="container-main flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white">
            <Sparkles size={18} />
          </span>
          <span className="text-lg font-black tracking-[0.12em]">AVENOR</span>
        </Link>

        <p className="text-xs text-[var(--text-secondary)]">
          AI Automation & IT Consulting
        </p>

        <div className="flex flex-wrap gap-5 text-xs font-medium text-[var(--text-secondary)]">
          <Link to="/" className="transition hover:text-blue-600">Home</Link>
          <a href="/#services" className="transition hover:text-blue-600">Services</a>
          <a href="/#contact" className="transition hover:text-blue-600">Contact</a>
        </div>
      </div>

      <div className="border-t border-[var(--border-color)] py-4 text-center text-[11px] text-[var(--text-secondary)]">
        © {new Date().getFullYear()} AVENOR. All rights reserved.
      </div>
    </footer>
  )
}

function NotFoundPage() {
  return (
    <>
      <MegaNavbar />
      <main className="flex min-h-screen items-center justify-center px-5 pt-28">
        <div className="max-w-xl text-center">
          <span className="text-sm font-bold tracking-widest text-blue-600">PAGE NOT FOUND</span>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">This page doesn’t exist.</h1>
          <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
            The page may have moved or the address may be incorrect.
          </p>
          <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 px-6 py-3 text-sm font-bold text-white">
            Back to Home <ArrowRight size={16} />
          </Link>
        </div>
      </main>
      <PageFooter />
    </>
  )
}

export default function ContentPage({ section }) {
  const { slug } = useParams()

  const currentSection = sectionNames[section]
  const page = pageData[section]?.[slug]

  if (!page || !currentSection) {
    return <NotFoundPage />
  }

  const PageIcon = page.icon

    return (
    <div className="min-h-screen overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <SEO title={page.title} description={page.description} />
      <MegaNavbar />

      <main className="pt-[78px]">
        {/* HERO */}
        <section className="relative isolate overflow-hidden">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]" />
            <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-purple-500/10 blur-[110px]" />
            <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-pink-500/10 blur-[100px]" />
          </div>

          <div className="container-main grid min-h-[570px] items-center gap-12 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-blue-600">
                <Sparkles size={13} />
                {page.eyebrow}
              </div>

              <p className="mb-4 text-xs font-semibold tracking-widest text-[var(--text-secondary)]">
                AVENOR / {currentSection.toUpperCase()}
              </p>

              <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                {page.title}
                <span className="mt-2 block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                  {page.subtitle}
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
                {page.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="/#contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1"
                >
                  Discuss Your Project
                  <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1" />
                </a>

                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-6 py-3.5 text-sm font-semibold transition hover:border-blue-500 hover:text-blue-600"
                >
                  Explore AVENOR
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.88, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative mx-auto flex aspect-square w-full max-w-[420px] items-center justify-center"
            >
              <div className="absolute inset-8 rounded-[36px] border border-blue-500/15 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rotate-6" />
              <div className="absolute inset-8 rounded-[36px] border border-purple-500/15 bg-[var(--bg-secondary)] -rotate-6" />

              <div className="relative flex h-44 w-44 items-center justify-center rounded-[38px] bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white shadow-2xl shadow-purple-500/25 sm:h-52 sm:w-52">
                <PageIcon size={76} strokeWidth={1.35} />
                <div className="absolute -right-5 -top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-blue-600 shadow-xl">
                  <Sparkles size={24} />
                </div>
                <div className="absolute -bottom-5 -left-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] text-purple-600 shadow-xl">
                  <CheckCircle2 size={24} />
                </div>
              </div>

              <div className="absolute bottom-2 right-0 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-primary)] px-5 py-3 shadow-xl">
                <p className="text-[9px] font-bold tracking-widest text-[var(--text-secondary)]">AVENOR</p>
                <p className="mt-1 text-xs font-semibold">Built around your needs</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="border-y border-[var(--border-color)] bg-[var(--bg-secondary)] py-20">
          <div className="container-main grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-bold tracking-[0.18em] text-blue-600">OVERVIEW</span>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                Start with the problem. Build the right solution.
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-sm leading-8 text-[var(--text-secondary)] sm:text-base"
            >
              {page.intro}
            </motion.p>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section className="container-main py-20 sm:py-24">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold tracking-[0.18em] text-blue-600">WHAT WE EXPLORE</span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Capabilities & focus areas</h2>
            <p className="mt-4 text-sm leading-7 text-[var(--text-secondary)]">
              Relevant areas we can explore based on your requirements and business goals.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.capabilities.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="group rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 text-blue-600 transition group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white">
                  <CheckCircle2 size={21} />
                </div>
                <p className="text-sm font-semibold leading-6">{item}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* BENEFITS */}
        <section className="border-y border-[var(--border-color)] bg-[var(--bg-secondary)] py-20 sm:py-24">
          <div className="container-main">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="text-xs font-bold tracking-[0.18em] text-blue-600">POTENTIAL VALUE</span>
                <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  Technology should create meaningful improvements.
                </h2>
                <p className="mt-5 text-sm leading-8 text-[var(--text-secondary)]">
                  The right outcome depends on your current process, requirements, and implementation scope. We focus on practical improvements rather than technology for its own sake.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {page.benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-5"
                  >
                    <span className="mt-0.5 text-blue-600">
                      <CheckCircle2 size={19} />
                    </span>
                    <p className="text-sm font-medium leading-6">{benefit}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* APPLICATIONS */}
        <section className="container-main py-20 sm:py-24">
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.18em] text-blue-600">POSSIBLE APPLICATIONS</span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Where it can be applied</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-secondary)]">
              These are examples of areas to explore. The final solution should be shaped around your specific needs.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {page.applications.map((application, index) => (
              <motion.span
                key={application}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-5 py-3 text-sm font-medium transition hover:border-purple-500/50 hover:text-purple-600"
              >
                {application}
              </motion.span>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className="border-y border-[var(--border-color)] bg-[var(--bg-secondary)] py-20">
          <div className="container-main">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="text-xs font-bold tracking-[0.18em] text-blue-600">HOW WE WORK</span>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">From requirements to delivery</h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { number: '01', title: 'Discovery', text: 'Understand your goals, challenges, and existing processes.', icon: Target },
                { number: '02', title: 'Strategy', text: 'Define the scope and choose a suitable technical direction.', icon: Lightbulb },
                { number: '03', title: 'Development', text: 'Build, integrate, and validate the proposed solution.', icon: Code2 },
                { number: '04', title: 'Delivery', text: 'Review the result and identify possible improvements.', icon: CheckCircle2 },
              ].map((step, index) => {
                const StepIcon = step.icon
                return (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-black text-blue-600/25">{step.number}</span>
                      <StepIcon size={23} className="text-blue-600" />
                    </div>
                    <h3 className="mt-7 text-lg font-bold">{step.title}</h3>
                    <p className="mt-3 text-xs leading-6 text-[var(--text-secondary)]">{step.text}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container-main py-20 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 px-7 py-14 text-center text-white shadow-2xl shadow-purple-500/15 sm:px-14 sm:py-16"
          >
            <div className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full border-[45px] border-white/10" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

            <Sparkles size={30} className="mx-auto mb-6" />
            <h2 className="mx-auto max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
              Have a challenge worth solving?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80">
              Tell us what you are trying to achieve. Let’s explore a practical technology solution for your requirements.
            </p>
            <a
              href="/#contact"
              className="mt-8 inline-flex items-center rounded-full bg-white !text-blue-700 px-7 py-4 text-sm font-semibold transition hover:-translate-y-1"
            >
              Start a Conversation
              <ArrowRight className="ml-2 !text-blue-700" size={17} />
            </a>
          </motion.div>
        </section>
      </main>

      <PageFooter />
    </div>
  )
}
