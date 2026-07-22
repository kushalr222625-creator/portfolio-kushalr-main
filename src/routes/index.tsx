import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  ExternalLink,
  Code2,
  Server,
  Database,
  Wrench,
  Sparkles,
  GraduationCap,
  Award,
  Send,
  ArrowUpRight,
  Menu,
  X,
  Briefcase,
  Trophy,
  MessageSquare,
} from "lucide-react";

import { Spotlight } from "@/components/ui/spotlight";
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect";
import { TiltCard } from "@/components/ui/tilt-card";
import { BackgroundEffects } from "@/components/ui/background-effects";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

const RESUME_URL =
  "https://drive.google.com/file/d/1PmW9Vjczwi4jgIPP7uYWqIrs_DH6VW6N/view?usp=sharing";
const PROFILE_URL =
  "https://www.image2url.com/r2/default/images/1784579952480-d4a572f5-c2b5-4b9b-a1ca-1c2217ac21a4.png";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

const SKILLS = [
  { title: "Frontend", icon: Code2, items: ["HTML", "CSS", "JavaScript", "React.js"] },
  { title: "Backend", icon: Server, items: ["Java", "Spring Boot", "REST APIs"] },
  { title: "Databases", icon: Database, items: ["SQL", "MySQL"] },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "Cursor", "IntelliJ IDEA", "Eclipse"],
  },
  {
    title: "AI Tools",
    icon: Sparkles,
    items: ["ChatGPT", "GitHub Copilot", "Claude", "Perplexity", "v0", "Lovable"],
  },
];

type Project = {
  title: string;
  status: string;
  category: string;
  description: string;
  stack: string[];
  demo?: string;
  github?: string;
};

const PROJECTS: Project[] = [
  {
    title: "NextGen Healthcare with AI",
    status: "Completed",
    category: "AI / Full Stack",
    description:
      "Java-based healthcare management system integrated with AI for predictive diagnostics and personalized treatment recommendations. Published as a research paper in IJFMR, 2025.",
    stack: ["Java", "Machine Learning", "AI Integration"],
  },
  {
    title: "Text Steganography",
    status: "Completed",
    category: "Security",
    description:
      "A text steganography system for securely hiding and retrieving confidential information within text files using encryption and text encoding techniques.",
    stack: ["Java", "Encryption", "Text Encoding"],
  },
  {
    title: "Weather Forecasting System",
    status: "Completed",
    category: "Java Application",
    description:
      "A Java-based weather forecasting system predicting conditions using data-driven forecasting and algorithmic modeling for improved accuracy.",
    stack: ["Java", "Data-Driven Forecasting"],
  },
];

const EDUCATION = [
  {
    degree: "Bachelor of Engineering",
    institute: "S J M Institute of Technology",
    location: "Chitradurga, Karnataka, India",
    status: "Completed (2026)",
    description:
      "Graduated with a CGPA of 8.2, focusing on core engineering and CS fundamentals alongside self-driven learning in Full Stack Development and AI.",
  },
  {
    degree: "Pre-University Course",
    institute: "C N C PU College",
    location: "Chitradurga, Karnataka, India",
    status: "Completed (2022)",
    description: "Scored 84.5% in PCMB.",
  },
  {
    degree: "SSLC",
    institute: "Sri Parshwanatha Education Society",
    location: "Chitradurga, Karnataka, India",
    status: "Completed (2020)",
    description: "Scored 91.52%.",
  },
];

const CERTS = [
  {
    name: "OCI Certified DevOps Professional",
    platform: "Oracle",
    date: "Oct 31, 2025",
    skills: ["DevOps", "Cloud Infrastructure", "CI/CD"],
    link: "https://drive.google.com/file/d/1qolgoX165VXK9S21LF_1-gOCQFaIP1vC/view?usp=drivesdk",
  },
  {
    name: "OCI Certified AI Foundations Associate",
    platform: "Oracle",
    date: "Oct 8, 2025",
    skills: ["Artificial Intelligence", "Cloud AI Fundamentals"],
    link: "https://drive.google.com/file/d/1gHmVHxwU0dcnKIQhtfc9m5iygLy9hyDS/view?usp=drivesdk",
  },
  {
    name: "Python for Data Science",
    platform: "IBM",
    date: "Oct 17, 2025",
    skills: ["Python", "Data Science", "Data Analysis"],
    link: "https://drive.google.com/file/d/1a4P3KpJ9TAIt-jrMUV-Y2WKt4MFpbzVK/view?usp=drivesdk",
  },
  {
    name: "Artificial Intelligence",
    platform: "LearnFlu",
    date: "Oct 7, 2025",
    skills: ["AI Fundamentals", "Machine Learning"],
    link: "https://drive.google.com/file/d/1iosDVSH0vwS7B80E-0vuk51Xvs4iUDJY/view?usp=drivesdk",
  },
];

function useTyping(words: string[], speed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = words[idx % words.length];
    const done = !del && text === current;
    const cleared = del && text === "";
    const delay = done ? pause : cleared ? 250 : del ? speed / 2 : speed;

    const t = setTimeout(() => {
      if (done) setDel(true);
      else if (cleared) {
        setDel(false);
        setIdx((i) => i + 1);
      } else {
        setText(del ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, del, idx, words, speed, pause]);

  return text;
}

function useReveal(dependency?: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.02 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dependency]);
}

function Portfolio() {
  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <BackgroundEffects />

      <Navbar scrolled={scrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}

function Navbar({
  scrolled,
  menuOpen,
  setMenuOpen,
}: {
  scrolled: boolean;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={`glass-strong flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all ${
            scrolled
              ? "shadow-[0_10px_30px_rgba(15,98,254,0.06)] border-slate-200/80"
              : "border-slate-100"
          }`}
        >
          <a href="#top" className="flex items-center gap-2 shrink-0 group">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-display font-bold text-sm shadow-md transition-transform group-hover:scale-105">
              KR
            </span>
            <span className="hidden sm:inline font-display text-base font-semibold tracking-tight text-slate-800">
              Kushal <span className="font-serif-accent text-primary italic">R</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="relative rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:scale-[1.03]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg glass"
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-2 glass-strong rounded-2xl p-3 animate-fade-in border border-slate-200">
            <div className="flex flex-col">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-slate-100 hover:text-primary"
                >
                  {n.label}
                </a>
              ))}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative pt-36 sm:pt-40 pb-20 overflow-hidden">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="rgba(15, 98, 254, 0.12)" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-center relative z-10">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200/80 px-3 py-1.5 text-xs font-medium text-slate-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Open for opportunities
          </span>
          <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] text-slate-900 tracking-tight">
            Hi, I'm{" "}
            <span className="font-serif-accent text-primary italic font-semibold">Kushal R</span>
          </h1>

          <div className="mt-4 flex flex-col items-start gap-1">
            <span className="text-xl sm:text-2xl font-medium text-slate-500">
              I build web systems as a
            </span>
            <TypewriterEffectSmooth
              words={[
                { text: "Java" },
                { text: "Full-Stack" },
                { text: "Developer.", className: "text-primary font-bold" },
              ]}
              className="my-0 h-10 sm:h-12"
            />
          </div>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed">
            Full Stack Developer skilled in Java, React.js & Spring Boot. Passionate about building
            AI-integrated real-world applications and solving problems through code.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:scale-[1.02] hover:bg-primary/95"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition-colors"
            >
              <Mail className="h-4 w-4 text-slate-500" />
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              Bangalore, Karnataka, India
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary" />
              Web Development
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <Social href="https://github.com/kushalr222625-creator" label="GitHub">
              <Github className="h-5 w-5" />
            </Social>
            <Social href="https://www.linkedin.com/in/kushal-r25" label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </Social>
            <Social href="https://www.hackerrank.com/profile/kushal_r222625" label="HackerRank">
              <Trophy className="h-5 w-5" />
            </Social>
            <Social href="mailto:kushal.r222625@gmail.com" label="Email">
              <Mail className="h-5 w-5" />
            </Social>
          </div>
        </div>

        <div className="reveal flex justify-center lg:justify-end">
          <div className="relative group h-[320px] w-[320px] md:h-[400px] md:w-[400px]">
            {/* Background glow light (glows on hover) */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-400/20 opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100 group-hover:scale-110 pointer-events-none" />

            {/* Rotating white-blue lightning light ring around the circle (Always active) */}
            <div className="absolute inset-0 rounded-full p-[3px] overflow-hidden bg-slate-100/10">
              <div
                className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] opacity-100 transition-opacity duration-300"
                style={{
                  backgroundImage:
                    "conic-gradient(from 0deg, transparent 40%, #ffffff 70%, #00d2ff 85%, #0f62fe 100%)",
                }}
              />

              {/* Inner container to hold the image, keeping it perfectly round and borderless */}
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[#848995] shadow-lg">
                <img
                  src={PROFILE_URL}
                  alt="Kushal R"
                  className="w-full h-full object-cover object-[center_15%] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Social({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-slate-200/80 text-slate-500 shadow-sm transition-all hover:scale-110 hover:text-primary hover:border-primary/30 hover:shadow-md"
    >
      {children}
    </a>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-xs uppercase tracking-wider text-slate-500 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            {eyebrow}
          </div>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title={
        <>
          Building where{" "}
          <span className="font-serif-accent text-primary italic font-semibold">
            code meets intelligence
          </span>
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="reveal lg:col-span-2 bg-white border border-slate-200/80 rounded-3xl p-8 space-y-4 text-slate-600 leading-relaxed shadow-sm">
          <p>
            I'm an engineering student with a strong focus on{" "}
            <span className="font-serif-accent text-slate-800 font-medium">
              Full Stack Development
            </span>{" "}
            and{" "}
            <span className="font-serif-accent text-slate-800 font-medium">
              Artificial Intelligence
            </span>
            . Currently sharpening my craft as a{" "}
            <span className="text-slate-800 font-semibold">Java Full Stack Developer</span>, where
            I've built expertise in Core Java, OOPs, Collections, JDBC, and DSA, alongside
            integrating React.js frontends with Spring Boot backends.
          </p>

          <p>
            Previously, as an{" "}
            <span className="text-slate-800 font-semibold">AI Trainee at LearnFlu</span>, I
            developed a Java-based healthcare management system integrated with machine learning for
            predictive diagnostics — work that was published as a research paper in IJFMR.
          </p>
          <p>
            I enjoy building practical, real-world applications that combine solid backend
            engineering with intelligent features, and I'm actively growing in DSA and system design
            as I prepare for SDE roles at product-based companies.
          </p>
        </div>
        <div className="reveal space-y-4">
          {[
            { k: "0+", v: "Years Experience" },
            { k: "3+", v: "Projects Built" },
            { k: "5+", v: "Certifications" },
            { k: "1", v: "Research Paper (IJFMR)" },
          ].map((s) => (
            <div
              key={s.v}
              className="bg-white border border-slate-200/80 rounded-2xl p-5 flex items-center justify-between shadow-sm transition-all hover:scale-[1.01] hover:border-primary/30"
            >
              <div>
                <div className="text-3xl font-bold text-primary">{s.k}</div>
                <div className="text-sm text-slate-500 mt-1">{s.v}</div>
              </div>
              <Sparkles className="h-5 w-5 text-primary/60" />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={
        <>
          My{" "}
          <span className="font-serif-accent text-primary italic font-semibold">
            technical toolkit
          </span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="reveal relative group">
              {/* Background Light Glow on Hover */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-blue-500/25 to-cyan-400/20 opacity-0 blur-xl transition-all duration-350 group-hover:opacity-100 group-hover:scale-105 pointer-events-none -z-10" />
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm transition-all group-hover:-translate-y-0.5 group-hover:border-primary/20 group-hover:shadow-md h-full">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm transition-transform group-hover:scale-105 group-hover:rotate-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">{s.title}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <span
                      key={i}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Projects() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))],
    [],
  );
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  useReveal(filter);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={
        <>
          Selected <span className="font-serif-accent text-primary italic font-semibold">work</span>
        </>
      }
    >
      <div className="reveal mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              filter === c
                ? "bg-primary text-primary-foreground shadow-md"
                : "bg-white border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 pt-4">
        {filtered.map((p) => (
          <div key={p.title} className="reveal relative group">
            {/* Background Light Glow on Hover */}
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-blue-500/25 to-cyan-400/20 opacity-0 blur-xl transition-all duration-350 group-hover:opacity-100 group-hover:scale-105 pointer-events-none -z-10" />
            <TiltCard className="h-full">
              <article className="group relative flex flex-col h-full overflow-hidden rounded-2xl bg-white border border-slate-200/80 p-6 shadow-sm transition-all group-hover:shadow-md group-hover:border-primary/20">
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full bg-primary/10 border border-primary/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {p.category}
                  </span>
                  <span className="text-xs text-slate-400">{p.status}</span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-slate-800 tracking-tight">{p.title}</h3>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed flex-1">
                  {p.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-slate-100 border border-slate-200/60 px-2 py-0.5 text-[11px] text-slate-600 font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-4 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-550">
                  <span className="inline-flex items-center gap-1.5 cursor-not-allowed opacity-50">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </span>
                  <span className="inline-flex items-center gap-1.5 cursor-not-allowed opacity-50">
                    <Github className="h-3.5 w-3.5" />
                    Source
                  </span>
                </div>
              </article>
            </TiltCard>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={
        <>
          Academic{" "}
          <span className="font-serif-accent text-primary italic font-semibold">journey</span>
        </>
      }
    >
      <div className="relative">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary to-accent md:left-1/2 md:-translate-x-1/2" />
        <div className="space-y-8">
          {EDUCATION.map((e, i) => (
            <div
              key={e.degree}
              className={`reveal relative md:grid md:grid-cols-2 md:gap-8 ${i % 2 === 1 ? "md:[&>div]:col-start-2" : ""}`}
            >
              <div className="absolute left-4 top-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-primary shadow-sm shadow-primary/20 md:left-1/2" />
              <div className={`ml-12 md:ml-0 ${i % 2 === 1 ? "" : "md:pr-8 md:text-right"}`}>
                <div className="relative group">
                  {/* Background Light Glow on Hover */}
                  <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-blue-500/25 to-cyan-400/20 opacity-0 blur-xl transition-all duration-355 group-hover:opacity-100 group-hover:scale-105 pointer-events-none -z-10" />
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm transition-all group-hover:scale-[1.01] group-hover:border-primary/20">
                    <div className="flex items-center gap-2 text-xs text-primary font-semibold">
                      <GraduationCap className="h-4 w-4" />
                      {e.status}
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-slate-800">{e.degree}</h3>
                    <div className="text-sm text-slate-700 font-semibold">{e.institute}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{e.location}</div>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">{e.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title={
        <>
          Verified{" "}
          <span className="font-serif-accent text-primary italic font-semibold">credentials</span>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((c) => (
          <div key={c.name} className="reveal relative group">
            {/* Background Light Glow on Hover */}
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-blue-500/25 to-cyan-400/20 opacity-0 blur-xl transition-all duration-350 group-hover:opacity-100 group-hover:scale-105 pointer-events-none -z-10" />
            <a
              href={c.link}
              target="_blank"
              rel="noreferrer noopener"
              className="block bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm transition-all group-hover:-translate-y-0.5 group-hover:shadow-md group-hover:border-primary/20 h-full"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm transition-transform group-hover:rotate-6">
                  <Award className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 transition-all group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-800 leading-tight">{c.name}</h3>
              <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                <span className="text-primary font-medium">{c.platform}</span>
                <span>•</span>
                <span>{c.date}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-slate-100 border border-slate-200/85 px-2 py-0.5 text-[11px] text-slate-600 font-medium"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="reveal relative overflow-hidden rounded-3xl bg-white border border-slate-200/80 p-10 sm:p-14 text-center shadow-md">
          <div className="absolute inset-0 -z-10 bg-slate-50/50" />
          <Sparkles className="mx-auto h-8 w-8 text-primary" />
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
            Let's{" "}
            <span className="font-serif-accent text-primary italic font-semibold">
              work together
            </span>
          </h2>
          <p className="mt-4 text-slate-600 max-w-xl mx-auto">
            I'm open for internships and full-time opportunities. Have an idea or a role in mind?
            Let's build something great.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-transform hover:scale-105 hover:bg-primary/95"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
            <a
              href="whatsapp://send?phone=91XXXXXXXXXX&text=Hi%20Kushal,%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect!"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] text-white px-6 py-3 text-sm font-semibold shadow-md transition-transform hover:scale-105 hover:bg-[#20ba5a]"
            >
              <MessageSquare className="h-4 w-4" />
              WhatsApp Message
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${data.get("subject") || "Connecting with Kushal"}`,
    );
    const body = encodeURIComponent(
      `Hello Kushal,\n\n${data.get("message")}\n\nInterested in: ${data.get("interest")}\nCompany: ${data.get("company") || "N/A"}\n\n— ${data.get("name")} (${data.get("email")})`,
    );
    window.location.href = `mailto:kushal.r222625@gmail.com?subject=${subject}&body=${body}`;
    setStatus("sent");
    form.reset();
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let's <span className="font-serif-accent text-primary italic font-semibold">connect</span>
        </>
      }
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="reveal space-y-4">
          <p className="text-slate-650 leading-relaxed">
            Reach out for opportunities, collaborations, or just to say hi. I'll get back to you as
            soon as I can.
          </p>
          <ContactRow
            icon={Mail}
            label="Email"
            value="kushal.r222625@gmail.com"
            href="mailto:kushal.r222625@gmail.com"
          />
          <ContactRow
            icon={MessageSquare}
            label="WhatsApp"
            value="Chat on WhatsApp"
            href="whatsapp://send?phone=91XXXXXXXXXX&text=Hi%20Kushal,%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect!"
          />
          <ContactRow icon={MapPin} label="Location" value="Bangalore, Karnataka, India" />
          <ContactRow
            icon={Linkedin}
            label="LinkedIn"
            value="kushal-r25"
            href="https://www.linkedin.com/in/kushal-r25"
          />
          <ContactRow
            icon={Github}
            label="GitHub"
            value="kushalr222625-creator"
            href="https://github.com/kushalr222625-creator"
          />
        </div>

        <form
          onSubmit={onSubmit}
          className="reveal bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="name" label="Name" placeholder="Your name" required />
            <Field name="email" type="email" label="Email" placeholder="you@example.com" required />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              name="company"
              label="Company / Organization"
              placeholder="Google, Stripe, etc."
            />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                I'm interested in...
              </label>
              <select
                name="interest"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-primary/50 focus:bg-white focus:ring-2 focus:ring-primary/20"
              >
                <option value="Full-time opportunity">Full-time opportunity</option>
                <option value="Internship / Co-op">Internship / Co-op</option>
                <option value="Project Collaboration">Project Collaboration</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>
          </div>
          <Field name="subject" label="Subject" placeholder="What's this about?" />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Message</label>
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Tell me a bit about your project or opportunity..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-primary/50 focus:bg-white focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-transform hover:scale-[1.01] hover:bg-primary/95"
          >
            <Send className="h-4 w-4" />
            {status === "sent" ? "Opening your mail app..." : "Send Message"}
          </button>
        </form>
      </div>
    </Section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="bg-white border border-slate-200/85 rounded-2xl p-4 flex items-center gap-4 transition-all hover:-translate-y-0.5 hover:shadow-sm hover:border-primary/20">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-slate-450">{label}</div>
        <div className="truncate text-sm font-semibold text-slate-700">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer noopener"
      className="block"
    >
      {inner}
    </a>
  ) : (
    inner
  );
}

function Field({
  name,
  label,
  type = "text",
  placeholder,
  required,
}: {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-primary/50 focus:bg-white focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 mt-10 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground font-display font-bold text-[11px] shadow-sm">
            KR
          </span>
          <span className="text-sm text-slate-500">
            © {new Date().getFullYear()}{" "}
            <span className="text-slate-800 font-semibold">Kushal R</span>. All rights reserved.
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Social href="https://github.com/kushalr222625-creator" label="GitHub">
            <Github className="h-4 w-4" />
          </Social>
          <Social href="https://www.linkedin.com/in/kushal-r25" label="LinkedIn">
            <Linkedin className="h-4 w-4" />
          </Social>
          <Social href="mailto:kushal.r222625@gmail.com" label="Email">
            <Mail className="h-4 w-4" />
          </Social>
        </div>
      </div>
    </footer>
  );
}
