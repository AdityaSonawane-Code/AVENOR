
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
            href: '/services/ai-chatbot-development',
          },
          {
            name: 'Business Process Automation',
            detail: 'Simplify repetitive operations',
            icon: Cpu,
            href: '/services/business-process-automation',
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
            href: '/services/web-application-development',
          },
          {
            name: 'API Development',
            detail: 'Connect your digital systems',
            icon: Layers3,
            href: '/services/api-development',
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
            href: '/services/ai-strategy-consulting',
          },
          {
            name: 'Digital Transformation',
            detail: 'Modernize business operations',
            icon: Sparkles,
            href: '/services/digital-transformation',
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
            href: '/technology/generative-ai',
          },
          {
            name: 'Large Language Models',
            detail: 'LLM-powered solutions',
            icon: BrainCircuit,
            href: '/technology/large-language-models',
          },
          {
            name: 'Retrieval-Augmented Generation',
            detail: 'AI connected to your knowledge',
            icon: Database,
            href: '/technology/rag',
          },
          {
            name: 'Intelligent AI Agents',
            detail: 'Multi-step task automation',
            icon: Bot,
            href: '/technology/intelligent-ai-agents',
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
            href: '/technology/cloud-infrastructure',
          },
          {
            name: 'API & Integrations',
            detail: 'Connected software systems',
            icon: Layers3,
            href: '/technology/api-integrations',
          },
          {
            name: 'Data Engineering',
            detail: 'Structured and useful business data',
            icon: Database,
            href: '/technology/data-engineering',
          },
          {
            name: 'Security & Governance',
            detail: 'Responsible technology practices',
            icon: ShieldCheck,
            href: '/technology/security-governance',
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
            href: '/industries/real-estate',
          },
          {
            name: 'Healthcare',
            detail: 'Administrative process support',
            icon: HeartPulse,
            href: '/industries/healthcare',
          },
          {
            name: 'Education',
            detail: 'Smarter education operations',
            icon: GraduationCap,
            href: '/industries/education',
          },
          {
            name: 'Professional Services',
            detail: 'Connected business operations',
            icon: BriefcaseBusiness,
            href: '/industries/professional-services',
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
            href: '/industries/ecommerce-retail',
          },
          {
            name: 'Manufacturing',
            detail: 'Operational process improvement',
            icon: Factory,
            href: '/industries/manufacturing',
          },
          {
            name: 'Logistics',
            detail: 'Connected logistics processes',
            icon: Truck,
            href: '/industries/logistics',
          },
          {
            name: 'Startups & SMEs',
            detail: 'Scalable digital foundations',
            icon: Sparkles,
            href: '/industries/startups-smes',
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
            href: '/company/about',
          },
          {
            name: 'Our Approach',
            detail: 'How we approach projects',
            icon: Workflow,
            href: '/company/our-approach',
          },
          {
            name: 'Our Work',
            detail: 'Projects and demonstrations',
            icon: Code2,
            href: '/company/our-work',
          },
          {
            name: 'Case Studies',
            detail: 'Explore project examples',
            icon: BookOpen,
            href: '/company/case-studies',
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
            href: '/company/careers',
          },
          {
            name: 'Contact Us',
            detail: 'Start a conversation',
            icon: ArrowRight,
            href: '/company/contact',
          },
          {
            name: 'Book a Consultation',
            detail: 'Discuss your requirements',
            icon: Users,
            href: '/company/book-consultation',
          },
          {
            name: 'Request a Quote',
            detail: 'Tell us about your project',
            icon: Sparkles,
            href: '/company/request-quote',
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
            href: '/resources/insights',
          },
          {
            name: 'Frequently Asked Questions',
            detail: 'Answers to common questions',
            icon: BrainCircuit,
            href: '/resources/faqs',
          },
          {
            name: 'Project Process',
            detail: 'How we work with clients',
            icon: Workflow,
            href: '/resources/project-process',
          },
          {
            name: 'Service Overview',
            detail: 'Explore our capabilities',
            icon: Layers3,
            href: '/resources/service-overview',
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
      className="group flex min-h-[56px] items-start gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-blue-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:min-h-0"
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

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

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

  // Close menus when clicking or tapping outside the navbar.
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        closeMenus()
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick)

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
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
    }
  }, [])

  // Close the appropriate menu when switching between mobile and desktop.
  useEffect(() => {
    function handleResize() {
      cancelCloseTimer()

      if (window.innerWidth >= 1280) {
        setMobileOpen(false)
        setMobileSubmenu(null)
      } else {
        setActiveMenu(null)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Clear pending timers when the component is removed.
  useEffect(() => {
    return () => {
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
      onMouseLeave={() => {
        if (window.matchMedia('(min-width: 1280px)').matches) {
          scheduleClose()
        }
      }}
      className="fixed inset-x-0 top-0 z-[100] border-b border-[var(--border-color)] bg-[var(--bg-primary)]"
    >
      {/* MAIN NAVBAR */}
      <div className="container-main flex h-[78px] items-center justify-between gap-3 sm:gap-5">
        <a
          href="/#home"
          onClick={closeMenus}
          aria-label="AVENOR home"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white shadow-lg shadow-purple-500/20 transition duration-300 group-hover:rotate-12 group-hover:scale-110">
            <Sparkles size={20} />
          </span>

          <span className="text-lg font-black tracking-[0.1em] sm:text-xl sm:tracking-[0.13em]">
            AVENOR
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label="Main navigation"
          className="hidden h-full items-center gap-1 xl:flex"
        >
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
              aria-controls="avenor-desktop-dropdown"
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
        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] transition hover:border-blue-500 hover:text-blue-600"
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
              cancelCloseTimer()
              setMobileOpen(current => !current)
              setMobileSubmenu(null)
              setActiveMenu(null)
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="avenor-mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] transition hover:border-blue-500 hover:text-blue-600"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                className="flex items-center justify-center"
              >
                {mobileOpen ? <X size={19} /> : <Menu size={19} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* DESKTOP MEGA DROPDOWN */}
      <AnimatePresence>
        {activeNavigation && (
          <motion.div
            id="avenor-desktop-dropdown"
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
                  className="group mt-7 inline-flex min-h-11 w-fit items-center gap-2 text-xs font-bold text-blue-600"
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
            id="avenor-mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="max-h-[calc(100vh-78px)] max-h-[calc(100dvh-78px)] overflow-y-auto overscroll-contain border-t border-[var(--border-color)] bg-[var(--bg-primary)] xl:hidden"
          >
            <div className="container-main space-y-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:py-5">
              {navigation.map(menu => (
                <div
                  key={menu.label}
                  className="border-b border-[var(--border-color)] pb-2"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMobileSubmenu(current =>
                        current === menu.label ? null : menu.label
                      )
                    }}
                    aria-expanded={mobileSubmenu === menu.label}
                    aria-controls={`mobile-submenu-${menu.label.toLowerCase()}`}
                    className="flex min-h-[52px] w-full items-center justify-between rounded-lg px-2 py-3 text-left text-sm font-semibold transition-colors hover:bg-blue-500/5 hover:text-blue-600"
                  >
                    {menu.label}

                    <ChevronDown
                      size={17}
                      className={`transition-transform duration-200 ${
                        mobileSubmenu === menu.label
                          ? 'rotate-180 text-blue-600'
                          : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileSubmenu === menu.label && (
                      <motion.div
                        id={`mobile-submenu-${menu.label.toLowerCase()}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        {menu.groups.map(group => (
                          <div key={group.title} className="pb-3">
                            <p className="mb-2 mt-3 px-3 text-[10px] font-bold tracking-widest text-blue-600">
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

                        {/* MOBILE FEATURED LINK */}
                        <a
                          href={menu.featured.href}
                          onClick={closeMenus}
                          className="mb-3 flex min-h-[60px] items-center justify-between gap-3 rounded-xl border border-blue-500/10 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 p-4 text-xs font-semibold text-blue-600 transition hover:border-blue-500/30"
                        >
                          <span className="min-w-0">
                            <span className="mb-1 block text-[9px] font-bold tracking-widest text-blue-500">
                              {menu.featured.eyebrow}
                            </span>
                            <span className="block">
                              {menu.featured.title}
                            </span>
                          </span>

                          <ArrowUpRight size={17} className="shrink-0" />
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {/* MOBILE CONTACT CTA */}
              <a
                href="/#contact"
                onClick={closeMenus}
                className="group mt-4 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5"
              >
                Let's Talk
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
