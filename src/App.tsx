import {
  createRef,
  useMemo,
  useState,
  type ReactNode
} from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Download,
  FileText,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';
import pdfLinks from './data/project-pdfs.json';
import StackedCard from './components/StackedCard';

type PdfKey = keyof typeof pdfLinks;

type Project = {
  key: PdfKey;
  number: string;
  title: string;
  category: string;
  summary: string;
  accent: string;
  demoUrl?: string;
  demoPdf?: PdfKey;
};

const projects: Project[] = [
  {
    key: 'blinkit',
    number: '01',
    title: 'Analysing Blinkit user experience',
    category: 'UX analysis',
    summary: 'A closer look at the quick-commerce experience and the user journey.',
    accent: 'lime',
  },
  {
    key: 'voiceLandscape',
    number: '02',
    title: "Understanding India's Voice-Tech Landscape",
    category: 'Market research',
    summary: 'Exploring the voice technology landscape and the opportunities within it.',
    accent: 'violet',
  },
  {
    key: 'fampay',
    number: '03',
    title: 'FamPay Product Teardown',
    category: 'Fintech · Product teardown',
    summary: 'A product teardown focused on the FamPay experience and its user journeys.',
    accent: 'orange',
  },
  {
    key: 'chatgptVoice',
    number: '04',
    title: 'Analysing users voice feature usage in chatGPT',
    category: 'AI · User research',
    summary: 'Understanding voice-feature usage and opportunities to improve adoption.',
    accent: 'blue',
    demoUrl: 'https://voicefirstgpt.lovable.app/',
    demoPdf: 'milestone3',
  },
  {
    key: 'swish',
    number: '05',
    title: 'Swish Product teardown',
    category: 'Quick commerce · Product teardown',
    summary: 'A product teardown exploring the Swish product and its customer experience.',
    accent: 'pink',
  },
  {
    key: 'sql',
    number: '06',
    title: 'Analysing a dataset with sql',
    category: 'Data analysis',
    summary: 'Using SQL to explore a dataset and draw analytical observations.',
    accent: 'yellow',
  },
];

const experience = [
  {
    period: 'Apr 2026 — Present',
    role: 'Associate Product Manager',
    company: 'FinBox',
    location: 'Bengaluru, India',
    kind: 'product',
    bullets: [
      'Owned the end-to-end delivery of an email-based ticketing system within the dashboard, enabling clients to raise and manage support tickets and track their issues, reducing missed support tickets by 30%.',
      'Worked on an edit feature in the dashboard to enable categorisation updates, improving the management and organisation of client data.',
      'Handled day-to-day client communication, gathered requirements, understood business needs, and coordinated with internal teams to drive requested changes and feature delivery.',
      'Created funnel tracking for the Account Aggregator journey to monitor user drop-offs, identify friction points, and support data-driven product improvements.',
    ],
  },
  {
    period: 'Nov 2024 — Mar 2026',
    role: 'Software Developer',
    company: 'FinBox',
    location: 'Bengaluru, India',
    kind: 'engineering',
    bullets: [
      'Improved event logging and funnel tracking to make user drop-offs easier to identify, supporting UX improvements that increased user retention by 25%.',
      'Built dashboards that made complex data easier to understand through clearer visualisations and a more usable interface.',
      'Automated bank data extraction using AI and browser automation, reducing manual data collection.',
      'Developed and implemented the frontend for a highly scalable multi-tenant FIU Module, enabling seamless bank account data aggregation for 5M+ users across 100+ clients with an intuitive and efficient user experience.',
    ],
  },
  {
    period: 'Sept 2024 — Nov 2024',
    role: 'Software Developer Intern',
    company: 'SaveSage Club',
    location: 'Gurugram, India',
    kind: 'engineering',
    bullets: [
      'Redesigned the SaveSage Club website to improve its interface and usability.',
      'Built APIs and admin dashboard views to help manage user information and organise expenses across categories.',
      'Contributed to classifying user messages using Document AI and built a parser to process different message formats.',
    ],
  },
  {
    period: 'Sept 2022 — Sept 2024',
    role: 'Software Developer · Freelancer',
    company: 'Independent',
    location: 'Remote, India',
    kind: 'freelance',
    bullets: [
      'Managed freelance projects end-to-end, from gathering requirements and building the solution to incorporating feedback and delivering the final product.',
      'Worked on projects across local businesses, an education app, and a notebook-manufacturing business, balancing client needs, delivery timelines, and business goals.',
    ],
  },
];

const engineeringRepos = [
  'ReactFrontendComponents',
  'EcommerceStepper',
  'AI-summarizer',
  'ExpenseTracker',
  'MyPortfolio',
  'Crypto',
];

const skillGroups = [
  {
    label: 'Product management',
    skills: ['Product strategy', 'User research', 'Problem framing', 'User personas', 'Feature prioritisation', 'Roadmap planning', 'Stakeholder communication'],
  },
  {
    label: 'AI & product innovation',
    skills: ['Generative AI', 'LLM-powered workflows', 'Prompt engineering', 'AI-driven automation', 'Rapid prototyping'],
  },
  {
    label: 'Product analytics',
    skills: ['Funnel analysis', 'Drop-off analysis', 'User retention', 'SQL', 'Data-driven decision making'],
  },
  {
    label: 'Technical toolkit',
    skills: ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Node.js', 'NestJS', 'Redux', 'Prisma', 'Playwright'],
  },
];
const RESUME_URL =
  'https://drive.google.com/file/d/1R0JhNygKUIrTRZTUBuSXbVpFVYAbFCsE/view?usp=drive_link';
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
};

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: ReactNode; note?: string }) {
  return (
    <motion.div className="section-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
      <div>
        <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {note && <p>{note}</p>}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.2 });
const projectStackRefs = useMemo(
  () =>
    Array.from(
      { length: projects.length + 1 },
      () => createRef<HTMLDivElement>()
    ),
  []
);

const experienceStackRefs = useMemo(
  () =>
    experience.map(() => createRef<HTMLDivElement>()),
  []
);
  const closeMenu = () => setMenuOpen(false);
  const openPdf = (key: PdfKey) => {
    const link = pdfLinks[key];
    // Local PDF paths are served below Vite's base path (including GitHub Pages).
    return link.startsWith('http')
      ? link
      : `${import.meta.env.BASE_URL}${link.replace(/^\/+/, '')}`;
  };

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Aman Chandel home">
          <span className="brand-mark">AC<span>.</span></span>
          <span className="brand-caption">PRODUCT / TECHNOLOGY</span>
        </a>
        <nav className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {[
            ['About', '#about'],
            ['Work', '#work'],
            ['Experience', '#experience'],
            ['Toolkit', '#toolkit'],
          ].map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-copy">
            <motion.div className="availability" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <span className="availability-pulse" />
              SOFTWARE DEVELOPER → ASSOCIATE PRODUCT MANAGER
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.8, ease: 'easeOut' }}>
              I turn complex
              <span className="hero-accent"> technology</span>
              <br />into thoughtful
              <span className="hero-outline"> products.</span>
            </motion.h1>
            <motion.p className="hero-intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32, duration: 0.7 }}>
              I’m Aman — an Associate Product Manager with an engineering foundation. I work across fintech workflows, customer problems, data-informed decisions, and AI-powered automation.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44, duration: 0.65 }}>
              <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17} /></a>
              <a
                className="button button-quiet"
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={16} />
                View resume
              </a>
            </motion.div>
            <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>
              <span><MapPin size={14} /> Bengaluru, India</span>
              <span className="meta-divider" />
              <span><Sparkles size={14} /> Fintech · AI · Product</span>
            </motion.div>
          </div>

          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.25, duration: 0.9, ease: 'easeOut' }}>
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-cross cross-a" />
            <div className="visual-cross cross-b" />
            <div className="visual-core">
              <div className="core-topline"><span>MY PRODUCT MINDSET</span><span className="core-spark">✳</span></div>
              <div className="core-title">Build with<br /><em>intent.</em></div>
              <div className="core-flow">
                <div className="flow-item"><span className="flow-number">01</span><span>Understand the problem</span><Check size={14} /></div>
                <div className="flow-line" />
                <div className="flow-item"><span className="flow-number">02</span><span>Make thoughtful decisions</span><Check size={14} /></div>
                <div className="flow-line" />
                <div className="flow-item"><span className="flow-number">03</span><span>Deliver measurable value</span><ArrowUpRight size={14} /></div>
              </div>
              <div className="core-footer"><span>ENGINEERING × EMPATHY</span><span>AC / 26</span></div>
            </div>
            <motion.div className="floating-stamp" animate={reduceMotion ? undefined : { rotate: [0, 8, -4, 0], y: [0, -7, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
              <span>THINK</span><span className="stamp-star">✳</span><span>BUILD</span>
            </motion.div>
            <div className="visual-caption">A PRODUCT MINDSET, BUILT ON ENGINEERING.</div>
          </motion.div>
          <a className="scroll-cue" href="#impact"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="impact-strip" id="impact" aria-label="Selected impact">
          <div className="impact-inner">
            <div className="impact-intro"><span className="eyebrow"><span className="eyebrow-dot" />SELECTED IMPACT</span><p>Outcomes over output.</p></div>
            <div className="impact-stat"><strong>30<span>%</span></strong><span>Fewer missed support tickets</span></div>
            <div className="impact-stat"><strong>25<span>%</span></strong><span>Increase in user retention</span></div>
            <div className="impact-stat"><strong>5<span>M+</span></strong><span>Users across 100+ clients</span></div>
          </div>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Engineering taught me <em>how.</em><br />Product taught me <em>why.</em></>} note="I enjoy connecting the dots between what users need, what technology can do, and what moves a business forward." />
          <div className="about-layout">
            <div className="about-main">
              <p className="about-lead">I started my career building software. Working close to the product, engineering teams, and clients gradually pulled me toward the bigger questions: what should we build, who is it for, and how will we know it made a difference?</p>
              <p className="about-body">Today, as an Associate Product Manager at FinBox, I bring that engineering perspective into product discovery and delivery. My work spans client conversations, requirement gathering, feature ownership, dashboard workflows, and funnel tracking. I’m especially interested in fintech experiences and the practical use of AI to make complex workflows simpler.</p>
              <div className="about-signoff"><span className="signoff-rule" /> <span>Curious by default. Grounded in execution.</span></div>
            </div>
            <div className="about-side">
              <div className="principle-card">
                <span className="principle-kicker">HOW I APPROACH PRODUCTS</span>
                <div className="principle-step"><span>01</span><div><strong>Start with people</strong><p>Understand the context before jumping to a solution.</p></div></div>
                <div className="principle-step"><span>02</span><div><strong>Think in systems</strong><p>Connect user needs, business goals, and technical realities.</p></div></div>
                <div className="principle-step"><span>03</span><div><strong>Learn through outcomes</strong><p>Define what success means and keep improving from evidence.</p></div></div>
              </div>
              <div className="education-chip"><GraduationCap size={18} /><div><span>EDUCATION</span><strong>IIIT Una · B.Tech, Information Technology</strong><small>Aug 2018 — Jun 2022</small></div></div>
            </div>
          </div>
        </section>

        <section className="work-section" id="work">
            <div className="section-wrap work-wrap">

              <SectionHeading
                eyebrow="SELECTED WORK"
                title={
                  <>
                    A few problems I’ve <em>explored.</em>
                  </>
                }
                note="Original project decks from my product fellowship. Each PDF is linked as submitted; project content has not been rewritten here."
              />

              <div className="project-grid">

                {/* CARD 01 — FEATURED CAPSTONE */}

                <StackedCard
                  index={0}
                  cardRef={projectStackRefs[0]}
                  nextCardRef={projectStackRefs[1]}
                  className="featured-stack-card"
                >
                  <motion.a
                    className="featured-project"
                    href={openPdf('graduation')}
                    target="_blank"
                    rel="noreferrer"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.12 }}
                    whileHover={reduceMotion ? undefined : { y: -4 }}
                  >
                    <div className="featured-art" aria-hidden="true">
                      <div className="featured-art-ring ring-a" />
                      <div className="featured-art-ring ring-b" />
                      <div className="featured-art-ring ring-c" />

                      <div className="featured-art-center">
                        <span>RLL</span>
                        <small>
                          REASONING
                          <br />
                          LEGIBILITY
                          <br />
                          LAYER
                        </small>
                      </div>

                      <span className="featured-art-label label-top">
                        AI / TRUST
                      </span>

                      <span className="featured-art-label label-bottom">
                        GRADUATION PROJECT · 2026
                      </span>
                    </div>

                    <div className="featured-copy">
                      <div className="featured-topline">
                        <span className="project-category">
                          FEATURED · PRODUCT STRATEGY
                        </span>

                        <span className="project-index">
                          CAPSTONE / 00
                        </span>
                      </div>

                      <h3>
                        Calibrated Trust: Helping Users Evaluate
                        AI-Generated Outputs
                      </h3>

                      <p>
                        A product strategy memo exploring how an
                        AI experience can make assumptions,
                        uncertainty, and knowledge gaps more
                        legible to users.
                      </p>

                      <div className="featured-tags">
                        <span>AI product strategy</span>
                        <span>User trust</span>
                        <span>Research-led concept</span>
                      </div>

                      <span className="text-link">
                        Read the original project deck
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </motion.a>
                </StackedCard>

                {/* CARDS 02–07 — OTHER PROJECTS */}

                {projects.map((project, index) => {
                  const stackIndex = index + 1;

                  return (
                    <StackedCard
                      key={project.key}
                      index={stackIndex}
                      cardRef={projectStackRefs[stackIndex]}
                      nextCardRef={projectStackRefs[stackIndex + 1]}
                      className="project-stack-card"
                    >
                      <motion.article
                        className={`project-card accent-${project.accent}`}
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                          once: true,
                          amount: 0.12,
                        }}
                        whileHover={
                          reduceMotion ? undefined : { y: -4 }
                        }
                      >
                        <div className="project-card-top">
                          <span className="project-number">
                            {project.number}
                          </span>

                          <span className="project-open">
                            <ArrowUpRight size={18} />
                          </span>
                        </div>

                        <div
                          className="project-graphic"
                          aria-hidden="true"
                        >
                          <span className="graphic-orbit" />

                          <span className="graphic-orbit graphic-orbit-small" />

                          <span className="graphic-cross">
                            ✳
                          </span>
                        </div>

                        <div className="project-card-bottom">
                          <span className="project-category">
                            {project.category}
                          </span>

                          <h3>{project.title}</h3>

                          <p>{project.summary}</p>

                          <div className="project-actions">
                            <a
                              className="project-pdf"
                              href={openPdf(project.key)}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <FileText size={14} />
                              View original PDF
                              <ArrowRight size={14} />
                            </a>

                            {project.demoUrl && (
                              <a
                                className="project-demo"
                                href={project.demoUrl}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <Sparkles size={14} />
                                Milestone 3 · Live demo
                                <ArrowUpRight size={14} />
                              </a>
                            )}

                            {project.demoPdf && (
                              <a
                                className="project-demo project-demo-pdf"
                                href={openPdf(project.demoPdf)}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <FileText size={14} />
                                Milestone 3 · PDF
                                <ArrowUpRight size={14} />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.article>
                    </StackedCard>
                  );
                })}

              </div>
            </div>
        </section>

        <section
              className="section-wrap experience-section"
              id="experience"
            >
              <SectionHeading
                eyebrow="THE JOURNEY SO FAR"
                title={
                  <>
                    From shipping code to <em>shaping products.</em>
                  </>
                }
                note="A progression through software development, client-facing delivery, and product ownership."
              />

              <div className="experience-layout">

                <div className="experience-intro">
                  <div className="experience-icon">
                    <BriefcaseBusiness size={20} />
                  </div>

                  <p>
                    My engineering background helps me collaborate
                    deeply with technical teams. My product role
                    gives me the opportunity to connect that
                    execution to customer and business needs.
                  </p>

                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Full experience in my resume
                    <ArrowUpRight size={15} />
                  </a>
                </div>

                <div className="timeline">

                  {experience.map((item, index) => (
                    <StackedCard
                      key={`${item.company}-${item.role}`}
                      index={index}
                      cardRef={experienceStackRefs[index]}
                      nextCardRef={experienceStackRefs[index + 1]}
                      className="experience-stack-card"
                    >
                      <motion.article
                        className="timeline-item"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                          once: true,
                          amount: 0.12,
                        }}
                      >
                        <div className="timeline-marker">
                          <span
                            className={
                              index === 0
                                ? 'marker-current'
                                : ''
                            }
                          />
                        </div>

                        <div className="timeline-content">

                          <div className="timeline-meta">
                            <span>{item.period}</span>

                            <span className="timeline-location">
                              <MapPin size={12} />
                              {item.location}
                            </span>
                          </div>

                          <div className="timeline-title-row">
                            <h3>{item.role}</h3>

                            <span
                              className={`role-type role-${item.kind}`}
                            >
                              {item.kind === 'product'
                                ? 'PRODUCT'
                                : item.kind === 'freelance'
                                  ? 'INDEPENDENT'
                                  : 'ENGINEERING'}
                            </span>
                          </div>

                          <h4>{item.company}</h4>

                          <ul>
                            {item.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>

                        </div>
                      </motion.article>
                    </StackedCard>
                  ))}

                </div>
              </div>
        </section>

        <section className="toolkit-section" id="toolkit">
          <div className="section-wrap toolkit-wrap">
            <SectionHeading eyebrow="MY TOOLKIT" title={<>Product thinking, with a <em>technical edge.</em></>} note="A mix of product, analytical, AI, and engineering skills that helps me move from problem framing to delivery." />
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <motion.div className="skill-card" key={group.label} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
                  <div className="skill-card-head"><span>0{index + 1}</span><h3>{group.label}</h3></div>
                  <div className="skill-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </motion.div>
              ))}
            </div>
            <div className="repo-strip">
              <div className="repo-strip-heading"><span>ENGINEERING ROOTS</span><small>REPOSITORIES LISTED ON MY ORIGINAL PORTFOLIO</small></div>
              <div className="repo-list">{engineeringRepos.map((repo) => <span className="repo-pill" key={repo}><Code2 size={13} />{repo}</span>)}</div>
            </div>
            <div className="fellowship-row"><div className="fellowship-icon"><GraduationCap size={20} /></div><div><span>PRODUCT MANAGEMENT TRAINING</span><strong>AI Product Management Program · NextLeap</strong></div><span className="fellowship-check"><Check size={15} /> COMPLETED</span></div>
          </div>
        </section>

       <section className="writing-section section-wrap" id="writing">
  <SectionHeading
    eyebrow="WRITING & EXPLORATION"
    title={
      <>
        Ideas I’ve spent time <em>thinking through.</em>
      </>
    }
    note="Articles, experiments and ideas I've explored."
  />

  <div className="writing-list">

    {/* Mutual Fund RAG-based FAQ */}
    <div className="writing-item">
      <span className="writing-type">
        ARTICLE / AI & FINTECH
      </span>

      <h3>Mutual Fund RAG-based FAQ</h3>

      <a
        className="writing-source writing-link"
        href="https://www.linkedin.com/posts/share-7451685532411117568-tB2f/"
        target="_blank"
        rel="noreferrer"
      >
        View LinkedIn publication
        <ArrowUpRight size={13} />
      </a>
    </div>

    {/* SQL Dataset Analysis */}
    <div className="writing-item">
      <span className="writing-type">
        ARTICLE / DATA
      </span>

      <h3>Analysing Dataset with SQL</h3>

      <a
        className="writing-source writing-link"
        href="https://www.linkedin.com/feed/update/urn:li:activity:7444811276205236224/"
        target="_blank"
        rel="noreferrer"
      >
        View LinkedIn publication
        <ArrowUpRight size={13} />
      </a>
    </div>

  </div>
</section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="contact-orbit" aria-hidden="true" />
            <span className="eyebrow"><span className="eyebrow-dot" />HAVE A PRODUCT CHALLENGE?</span>
            <h2>Let’s make<br /><em>something matter.</em></h2>
            <p>I’m always up for thoughtful conversations about product, fintech, AI, and the space between users and technology.</p>
            <a className="button button-primary contact-button" href="mailto:amanchandel9036@gmail.com">Start a conversation <Mail size={16} /></a>
            <div className="social-links" aria-label="Professional profiles">
              <a href="https://www.linkedin.com/in/amanchandel/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
              <a href="https://github.com/aman1021" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
            </div>
            <div className="contact-foot"><span>AMANCHANDEL9036@GMAIL.COM</span><span>BASED IN INDIA · OPEN TO PRODUCT CONVERSATIONS</span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home">AC<span>.</span></a>
        <span>Designed & built with curiosity by Aman Chandel.</span>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/amanchandel/" target="_blank" rel="noreferrer" aria-label="Aman Chandel on LinkedIn"><Linkedin size={15} /></a>
          <a href="https://github.com/aman1021" target="_blank" rel="noreferrer" aria-label="Aman Chandel on GitHub"><Github size={15} /></a>
          <a href="#home" className="back-top">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </footer>

      <AnimatePresence>
        {menuOpen && <motion.button className="menu-backdrop" aria-label="Close menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeMenu} />}
      </AnimatePresence>
    </div>
  );
}

export default App;
