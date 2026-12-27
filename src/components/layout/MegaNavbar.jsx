
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
  Bot,
  Workflow,
  BrainCircuit,
  Code2,
  Database,
  Layers3,
  Building2,
  HeartPulse,
  GraduationCap,
  ShoppingBag,
  Factory,
  Truck,
  BriefcaseBusiness,
  BookOpen,
  Users,
  Cpu,
  ShieldCheck,
  Globe,
} from 'lucide-react'

import { useTheme } from '../../context/ThemeContext'

const navigation = [
  {
    label: 'Services',
    groups: [
      {
        title: 'AI & AUTOMATION',
        links: [
          {
            name: 'AI Automation',
            detail: 'Automate everyday workflows',
            icon: Workflow,
            href: '/services/ai-automation',
          },
          {
            name: 'AI Agent Development',
            detail: 'Intelligent task-performing agents',
            icon: Bot,
            href: '/services/ai-agent-development',
          },
          {
            name: 'AI Chatbot Development',
            detail: 'Conversational business assistants',
            icon: BrainCircuit,
            href: '/services/ai-agent-development',
          },
          {
            name: 'Business Process Automation',
            detail: 'Simplify repetitive operations',
            icon: Cpu,
            href: '/services/ai-automation',
          },
        ],
      },
      {
        title: 'SOFTWARE & DEVELOPMENT',
        links: [
          {
            name: 'Custom Software Development',
            detail: 'Software tailored to your needs',
            icon: Code2,
            href: '/services/custom-software-development',
          },
          {
            name: 'Web Application Development',
            detail: 'Modern business web applications',
            icon: Globe,
            href: '/services/custom-software-development',
          },
          {
            name: 'API Development',
            detail: 'Connect your digital systems',
            icon: Layers3,
            href: '/services/system-integration',
          },
          {
            name: 'System Integration',
            detail: 'Bring business tools together',
            icon: Database,
            href: '/services/system-integration',
          },
        ],
      },
      {
        title: 'CONSULTING & DATA',
        links: [
          {
            name: 'IT Consulting',
            detail: 'Technology strategy and guidance',
            icon: BriefcaseBusiness,
            href: '/services/it-consulting',
          },
          {
            name: 'Data Analytics',
            detail: 'Turn data into useful insights',
            icon: Database,
            href: '/services/data-analytics',
          },
          {
            name: 'AI Strategy & Consulting',
            detail: 'Identify practical AI opportunities',
            icon: BrainCircuit,
            href: '/services/it-consulting',
          },
          {
            name: 'Digital Transformation',
            detail: 'Modernize business operations',
            icon: Sparkles,
            href: '/services/it-consulting',
          },
        ],
      },
    ],
    featured: {
      eyebrow: 'OUR APPROACH',
      title: 'Technology that solves real business problems.',
      description:
        'Explore how AVENOR can help simplify your operations.',
      href: '/#contact',
    },
  },
  {
    label: 'Technology',
    groups: [
      {
        title: 'ARTIFICIAL INTELLIGENCE',
        links: [
          {
            name: 'Generative AI',
            detail: 'AI-powered business applications',
            icon: Sparkles,
            href: '/#technology',
          },
          {
            name: 'Large Language Models',
            detail: 'LLM-powered solutions',
            icon: BrainCircuit,
            href: '/#technology',
          },
          {
            name: 'Retrieval-Augmented Generation',
            detail: 'AI connected to your knowledge',
            icon: Database,
            href: '/#technology',
          },
          {
            name: 'Intelligent AI Agents',
            detail: 'Multi-step task automation',
            icon: Bot,
            href: '/services/ai-agent-development',
          },
        ],
      },
      {
        title: 'ENGINEERING',
        links: [
          {
            name: 'Cloud & Infrastructure',
            detail: 'Modern application infrastructure',
            icon: Globe,
            href: '/#technology',
          },
          {
            name: 'API & Integrations',
            detail: 'Connected software systems',
            icon: Layers3,
            href: '/services/system-integration',
          },
          {
            name: 'Data Engineering',
            detail: 'Structured and useful business data',
            icon: Database,
            href: '/services/data-analytics',
          },
          {
            name: 'Security & Governance',
            detail: 'Responsible technology practices',
            icon: ShieldCheck,
            href: '/#technology',
          },
        ],
      },
    ],
    featured: {
      eyebrow: 'TECHNOLOGY FIRST',
      title: 'The right technology for the right problem.',
      description:
        'We choose tools and architectures around the use case.',
      href: '/#contact',
    },
  },
  {
    label: 'Industries',
    groups: [
      {
        title: 'BUSINESS & SERVICES',
        links: [
          {
            name: 'Real Estate',
            detail: 'Property and lead workflows',
            icon: Building2,
            href: '/#industries',
          },
          {
            name: 'Healthcare',
            detail: 'Administrative process support',
            icon: HeartPulse,
            href: '/#industries',
          },
          {
            name: 'Education',
            detail: 'Smarter education operations',
            icon: GraduationCap,
            href: '/#industries',
          },
          {
            name: 'Professional Services',
            detail: 'Connected business operations',
            icon: BriefcaseBusiness,
            href: '/#industries',
          },
        ],
      },
      {
        title: 'COMMERCE & OPERATIONS',
        links: [
          {
            name: 'E-commerce & Retail',
            detail: 'Customer and order workflows',
            icon: ShoppingBag,
            href: '/#industries',
          },
          {
            name: 'Manufacturing',
            detail: 'Operational process improvement',
            icon: Factory,
            href: '/#industries',
          },
          {
            name: 'Logistics',
            detail: 'Connected logistics processes',
            icon: Truck,
            href: '/#industries',
          },
          {
            name: 'Startups & SMEs',
            detail: 'Scalable digital foundations',
            icon: Sparkles,
            href: '/#industries',
          },
        ],
      },
    ],
    featured: {
      eyebrow: 'YOUR INDUSTRY',
      title: 'Different industries. Different challenges.',
      description:
        "Let's explore a solution for your business.",
      href: '/#contact',
    },
  },
  {
    label: 'Company',
    groups: [
      {
        title: 'DISCOVER AVENOR',
        links: [
          {
            name: 'About Us',
            detail: 'Who we are and what we do',
            icon: Users,
            href: '/#about',
          },
          {
            name: 'Our Approach',
            detail: 'How we approach projects',
            icon: Workflow,
            href: '/#approach',
          },
          {
            name: 'Our Work',
            detail: 'Projects and demonstrations',
            icon: Code2,
            href: '/#work',
          },
          {
            name: 'Case Studies',
            detail: 'Explore project examples',
            icon: BookOpen,
            href: '/#work',
          },
        ],
      },
      {
        title: 'GET INVOLVED',
        links: [
          {
            name: 'Careers',
            detail: 'Explore future opportunities',
            icon: BriefcaseBusiness,
            href: '/#careers',
          },
          {
            name: 'Contact Us',
            detail: 'Start a conversation',
            icon: ArrowRight,
            href: '/#contact',
          },
          {
            name: 'Book a Consultation',
            detail: 'Discuss your requirements',
            icon: Users,
            href: '/#contact',
          },
          {
            name: 'Request a Quote',
            detail: 'Tell us about your project',
            icon: Sparkles,
            href: '/#contact',
          },
        ],
      },
    ],
    featured: {
      eyebrow: "LET'S CONNECT",
      title: 'Have an idea worth exploring?',
      description: 'Tell us about your goals and challenges.',
      href: '/#contact',
    },
  },
  {
    label: 'Resources',
    groups: [
      {
        title: 'EXPLORE',
        links: [
          {
            name: 'Insights & Blog',
            detail: 'Technology and business insights',
            icon: BookOpen,
            href: '/#insights',
          },
          {
            name: 'Frequently Asked Questions',
            detail: 'Answers to common questions',
            icon: BrainCircuit,
            href: '/#faq',
          },
          {
            name: 'Project Process',
            detail: 'How we work with clients',
            icon: Workflow,
            href: '/#approach',
          },
          {
            name: 'Service Overview',
            detail: 'Explore our capabilities',
            icon: Layers3,
            href: '/#services',
          },
        ],
      },
    ],
    featured: {
      eyebrow: 'LEARN & EXPLORE',
      title: 'Make better technology decisions.',
      description: 'Explore our services and approach.',
      href: '/#insights',
    },
  },
]

function MenuLink({ item, close }) {
  const Icon = item.icon

  return (
    <a
      href={item.href}
      onClick={close}
      className="group flex items-start gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 text-blue-600 transition-all duration-200 group-hover:scale-105 group-hover:from-blue-500 group-hover:to-purple-500 group-hover:text-white">
        <Icon size={19} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold transition-colors group-hover:text-blue-600">
          {item.name}
        </span>

        <span className="mt-1 block text-xs leading-5 text-[var(--text-secondary)]">
          {item.detail}
        </span>
      </span>

      <ArrowUpRight
        size={15}
        className="mt-1 shrink-0 text-[var(--text-secondary)] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
      />
    </a>
  )
}

export default function MegaNavbar() {
  const { theme, toggleTheme } = useTheme()

  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSubmenu, setMobileSubmenu] = useState(null)

  const headerRef = useRef(null)
  const closeTimerRef = useRef(null)

  const activeNavigation = navigation.find(
    item => item.label === activeMenu
  )

  // Cancel any pending dropdown closing.
  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  // Delay closing so the cursor can safely move into the dropdown.
  const scheduleClose = () => {
    cancelCloseTimer()

    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null)
      closeTimerRef.current = null
    }, 250)
  }

  const closeMenus = () => {
    cancelCloseTimer()
    setActiveMenu(null)
    setMobileOpen(false)
    setMobileSubmenu(null)
  }

  // Close the desktop menu when clicking outside the navbar.
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setActiveMenu(null)
        setMobileOpen(false)
        setMobileSubmenu(null)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [])

  // Close menus with Escape.
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') {
        closeMenus()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
      cancelCloseTimer()
    }
  }, [])

  return (
    <motion.header
      ref={headerRef}
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      onMouseEnter={cancelCloseTimer}
      onMouseLeave={scheduleClose}
      className="fixed inset-x-0 top-0 z-[100] border-b border-[var(--border-color)] bg-[var(--bg-primary)]"
    >
      {/* MAIN NAVBAR */}
      <div className="container-main flex h-[78px] items-center justify-between gap-5">
        <a
          href="/#home"
          onClick={closeMenus}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white shadow-lg shadow-purple-500/20 transition duration-300 group-hover:rotate-12 group-hover:scale-110">
            <Sparkles size={20} />
          </span>

          <span className="text-xl font-black tracking-[0.13em]">
            AVENOR
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden h-full items-center gap-1 xl:flex">
          {navigation.map(menu => (
            <button
              key={menu.label}
              type="button"
              onMouseEnter={() => {
                cancelCloseTimer()
                setActiveMenu(menu.label)
              }}
              onFocus={() => {
                cancelCloseTimer()
                setActiveMenu(menu.label)
              }}
              onClick={() => {
                cancelCloseTimer()
                setActiveMenu(current =>
                  current === menu.label ? null : menu.label
                )
              }}
              aria-expanded={activeMenu === menu.label}
              aria-haspopup="true"
              className={`flex h-full items-center gap-1.5 border-b-2 px-3 text-[13px] font-semibold transition-colors ${
                activeMenu === menu.label
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-blue-600'
              }`}
            >
              {menu.label}

              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${
                  activeMenu === menu.label ? 'rotate-180' : ''
                }`}
              />
            </button>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full border border-[var(--border-color)] p-2.5 transition hover:border-blue-500 hover:text-blue-600"
          >
            {theme === 'light' ? (
              <Moon size={17} />
            ) : (
              <Sun size={17} />
            )}
          </button>

          <a
            href="/#contact"
            onClick={closeMenus}
            className="group rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5"
          >
            Let's Talk
            <ArrowUpRight
              className="ml-1 inline transition group-hover:translate-x-0.5"
              size={15}
            />
          </a>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex items-center gap-2 xl:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full border border-[var(--border-color)] p-2.5"
          >
            {theme === 'light' ? (
              <Moon size={17} />
            ) : (
              <Sun size={17} />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(current => !current)
              setMobileSubmenu(null)
              setActiveMenu(null)
            }}
            aria-label="Toggle mobile navigation"
            aria-expanded={mobileOpen}
            className="rounded-full border border-[var(--border-color)] p-2.5"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* DESKTOP MEGA DROPDOWN */}
      <AnimatePresence>
        {activeNavigation && (
          <motion.div
            initial={{ opacity: 0, y: -7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -7 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onMouseEnter={cancelCloseTimer}
            onMouseLeave={scheduleClose}
            className="absolute left-0 right-0 top-full hidden pt-3 xl:block"
          >
            <div
              className="mx-auto grid w-[calc(100%-40px)] max-w-[1380px] items-stretch gap-5 rounded-[24px] border border-[var(--border-color)] bg-[var(--bg-primary)] p-6 shadow-[0_18px_55px_-18px_rgba(0,0,0,0.25)]"
              style={{
                gridTemplateColumns: `repeat(${activeNavigation.groups.length}, minmax(0, 1fr)) minmax(220px, 0.85fr)`,
              }}
            >
              {/* MENU GROUPS */}
              {activeNavigation.groups.map(group => (
                <div key={group.title} className="min-w-0">
                  <p className="mb-4 px-3 text-[10px] font-bold tracking-[0.19em] text-blue-600">
                    {group.title}
                  </p>

                  <div className="space-y-1">
                    {group.links.map(item => (
                      <MenuLink
                        key={item.name}
                        item={item}
                        close={closeMenus}
                      />
                    ))}
                  </div>
                </div>
              ))}

              {/* FEATURED CARD */}
              <div className="flex min-h-[330px] flex-col justify-between rounded-[20px] border border-purple-500/10 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/15 p-7">
                <div>
                  <span className="inline-flex rounded-full border border-blue-500/20 px-3 py-1 text-[9px] font-bold tracking-[0.15em] text-blue-600">
                    {activeNavigation.featured.eyebrow}
                  </span>

                  <h3 className="mt-6 text-2xl font-semibold leading-tight">
                    {activeNavigation.featured.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-[var(--text-secondary)]">
                    {activeNavigation.featured.description}
                  </p>
                </div>

                <a
                  href={activeNavigation.featured.href}
                  onClick={closeMenus}
                  className="group mt-7 inline-flex w-fit items-center gap-2 text-xs font-bold text-blue-600"
                >
                  Explore more
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="max-h-[calc(100vh-78px)] overflow-y-auto border-t border-[var(--border-color)] bg-[var(--bg-primary)] xl:hidden"
          >
            <div className="container-main space-y-2 py-5">
              {navigation.map(menu => (
                <div
                  key={menu.label}
                  className="border-b border-[var(--border-color)] pb-2"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSubmenu(
                        mobileSubmenu === menu.label
                          ? null
                          : menu.label
                      )
                    }
                    aria-expanded={mobileSubmenu === menu.label}
                    className="flex w-full items-center justify-between py-3 text-left text-sm font-semibold"
                  >
                    {menu.label}

                    <ChevronDown
                      size={17}
                      className={`transition-transform ${
                        mobileSubmenu === menu.label
                          ? 'rotate-180 text-blue-600'
                          : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileSubmenu === menu.label && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        {menu.groups.map(group => (
                          <div key={group.title} className="pb-3">
                            <p className="mb-2 mt-3 text-[10px] font-bold tracking-widest text-blue-600">
                              {group.title}
                            </p>

                            {group.links.map(item => (
                              <MenuLink
                                key={item.name}
                                item={item}
                                close={closeMenus}
                              />
                            ))}
                          </div>
                        ))}

                        <a
                          href={menu.featured.href}
                          onClick={closeMenus}
                          className="mb-3 flex items-center gap-2 rounded-xl bg-blue-500/5 p-4 text-xs font-semibold text-blue-600"
                        >
                          {menu.featured.title}
                          <ArrowUpRight size={15} />
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <a
                href="/#contact"
                onClick={closeMenus}
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 px-5 py-4 text-sm font-bold text-white"
              >
                Let's Talk
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
