"use client";

import { useEffect, useMemo, useState } from "react";

const words = [
  "real-time apps",
  "full-stack platforms",
  "AI-powered tools",
  "REST APIs",
];
type Project = {
  title: string;
  type: string;
  desc: string;
  points: string[];
  tags: string[];
  code: string;
  liveDemo?: string;
};

const projects: Project[] = [
  {
    title: "ResumeIQ",
    type: "ai fullstack",
    desc: "AI platform for resume feedback, interview prep and online assessments.",
    points: [
      "Gemini API gives personalized resume suggestions",
      "Coding questions, MCQs, timers and score tracking",
      "JWT authentication and REST APIs",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
    code: "https://github.com/codllm/ResumeIQ",
  },
  {
    title: "SyncTask",
    type: "realtime fullstack",
    desc: "Collaborative task and project manager where every change appears instantly for the team.",
    points: [
      "Socket.IO for real-time updates",
      "Assignments, deadlines, priorities and progress tracking",
      "Authentication and REST APIs",
    ],
    tags: ["React Native", "Node.js", "Socket.IO", "MongoDB"],
    code: "https://github.com/codllm/SyncTask",
    liveDemo: "https://task-project-management-omega.vercel.app",
  },
  {
    title: "Uber Clone",
    type: "realtime fullstack",
    desc: "Ride-hailing platform with live driver and rider communication.",
    points: [
      "WebSockets for live location and ride status",
      "Works across many active sessions at once",
      "Responsive UI on a scalable API",
    ],
    tags: ["Node.js", "Express", "WebSockets", "JavaScript"],
    code: "https://github.com/codllm/GoIndia",
    liveDemo: "https://go-india-two.vercel.app",
  },
  {
    title: "Airbnb Clone",
    type: "fullstack",
    desc: "Property booking platform with listings, search and reservations.",
    points: [
      "Secure login, sessions and role-based access",
      "Server-side rendering with EJS for faster first load",
    ],
    tags: ["Node.js", "Express", "EJS", "Bootstrap"],
    code: "https://github.com/codllm/rentHome",
    liveDemo: "https://renthome-1.onrender.com",
  },
];
const skillGroups = [
  ["Languages", ["C++", "JavaScript", "Python", "Java"]],
  ["Frontend", ["React", "React Native", "Next.js", "HTML5"]],
  ["Backend", ["Node.js", "Express.js", "REST APIs", "Socket.IO"]],
  ["Databases", ["MongoDB", "MySQL"]],
  ["Tools", ["Git", "GitHub", "Postman", "VS Code"]],
  [
    "Core concepts",
    ["OOP", "Operating Systems","Computer Networks", "DBMS", "Authentication", "Real-time systems","Data Mining"],
  ],
] as const;

const architectureGroups = [
  {
    title: "System Design (HLD)",
    topics: [
      "Load Balancing",
      "Rate Limiting",
      "Caching",
      "Scalability",
      "Microservices",
      "API Gateway",
      "Message Queues",
      "SQRS",
      "Consistent Hashing"
    ],
  },
  {
    title: "Infrastructure & Distributed Systems",
    topics: ["Docker", "Redis", "RabbitMQ", "Apache Kafka"],
  },
] as const;

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-lg border border-[var(--line)] bg-[var(--bg2)] px-3 py-1.5 text-sm">
      {children}
    </span>
  );
}

export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [word, setWord] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const done = !deleting && word === current;
    const empty = deleting && word === "";
    const timer = window.setTimeout(
      () => {
        if (done) setDeleting(true);
        else if (empty) {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        } else setWord((v) => current.slice(0, v.length + (deleting ? -1 : 1)));
      },
      done ? 1400 : empty ? 300 : deleting ? 35 : 70
    );
    return () => window.clearTimeout(timer);
  }, [deleting, word, wordIndex]);
  useEffect(() => {
    const moveGlow = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", moveGlow);
    return () => window.removeEventListener("pointermove", moveGlow);
  }, []);
  const visible = useMemo(
    () => projects.filter((p) => filter === "all" || p.type.includes(filter)),
    [filter]
  );
  async function copyEmail() {
    await navigator.clipboard?.writeText("nishantnikhil360@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }
  const button =
    "rounded-xl border border-[var(--line)] bg-[var(--card)] px-6 py-3 font-semibold transition hover:-translate-y-0.5";

  return (
    <div
      data-theme={theme}
      className="min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300"
    >
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(500px circle at var(--mx, 70%) var(--my, 10%), var(--glow), transparent 70%)",
        }}
      />
      <nav className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#home" className="font-display text-xl font-extrabold">
            nishant.
          </a>
          <div className="hidden gap-1 md:flex">
            {["projects", "skills", "about", "contact"].map((i) => (
              <a
                key={i}
                href={`#${i}`}
                className="rounded-xl px-3.5 py-2 text-1xl capitalize text-[var(--muted)] hover:bg-[var(--bg2)] hover:text-[var(--ink)]"
              >
                {i}
              </a>
            ))}
          </div>
          <button
            aria-label="Switch theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="h-10 w-10 rounded-xl border border-[var(--line)] bg-[var(--card)] text-lg"
          >
            {theme === "dark" ? "☾" : "☀"}
          </button>
        </div>
      </nav>

      <header
        id="home"
        className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-16 md:pt-20"
      >
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--muted)]">
              <i className="h-2.5 w-2.5 animate-ping rounded-full bg-[var(--live)]" />
              Open to internships
            </span>
            <h1 className="font-display mt-6 text-5xl font-extrabold tracking-[-.05em] sm:text-7xl lg:text-[6.2rem]">
              Nishant Nikhil
            </h1>
            <p className="font-display mt-4 min-h-11 text-xl font-semibold sm:text-2xl">
              I build <b className="text-[var(--accent)]">{word}</b>
              <span className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-[var(--accent)] align-[-.15em]" />
            </p>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--muted)]">
              Computer Science student at BIT Mesra. I make full-stack products
              that react instantly: live ride tracking, shared task boards, and
              AI tools that review your resume.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#projects"
                className={`${button} border-[var(--accent)] bg-[var(--accent)] text-[#0c1222]`}
              >
                See my projects
              </a>
              <a href="#contact" className={button}>
                Contact me
              </a>
              <a href="#" className={button}>
                Download resume
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-8 border-t border-[var(--line)] pt-6">
              {[
                ["4", "Full-stack projects"],
                ["550+", "LeetCode problems"],
                ["1,480", "Contest rating"],
              ].map(([n, l]) => (
                <div key={l}>
                  <strong className="font-display block text-3xl font-extrabold">
                    {n}
                  </strong>
                  <span className="text-sm text-[var(--muted)]">{l}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--card)] shadow-2xl">
              <div className="flex justify-between border-b border-[var(--line)] px-5 py-3 text-sm text-[var(--muted)]">
                <span className="flex gap-1.5">
                  <i className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
                  <i className="h-2.5 w-2.5 rounded-full bg-[var(--warm)]" />
                  <i className="h-2.5 w-2.5 rounded-full bg-[var(--live)]" />
                </span>
                <span>server.js</span>
                <span />
              </div>
              <pre className="overflow-x-auto p-5 text-sm leading-7 text-[var(--muted)]">
                <code>
                  <span className="text-[var(--live)]">class</span>{" "}
                  <span className="text-[var(--accent)]">SoftwareEngineer</span>
                  {" {\n"}
                  {"  name = "}
                  <span className="text-[var(--warm)]">
                    &quot;Nishant Nikhil&quot;
                  </span>
                  {";\n"}
                  {"  focus = ["}
                  <span className="text-[var(--warm)]">
                    &quot;Backend&quot;, &quot;Full Stack&quot;, &quot;DSA&quot;
                  </span>
                  {"];\n\n"}
                  {"  "}
                  <span className="text-[var(--accent)]">build</span>
                  {"() {\n"}
                  {"    "}
                  <span className="text-[var(--live)]">return</span>
                  {" {\n"}
                  {"      scalable: "}
                  <span className="text-[var(--warm)]">true</span>
                  {",\n"}
                  {"      reliable: "}
                  <span className="text-[var(--warm)]">true</span>
                  {",\n"}
                  {"      maintainable: "}
                  <span className="text-[var(--warm)]">true</span>
                  {"\n    };\n  }\n\n"}
                  {"  "}
                  <span className="text-[var(--accent)]">whileLearning</span>
                  {"() {\n"}
                  {"    "}
                  <span className="text-[var(--live)]">return</span>{" "}
                  <span className="text-[var(--warm)]">
                    &quot;Always improving.&quot;
                  </span>
                  {";\n  }\n}"}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section id="projects" className="border-t border-[var(--line)] py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <h2 className="font-display text-4xl font-extrabold sm:text-5xl">
                Projects
              </h2>
              <div className="flex flex-wrap gap-2">
                {[
                  ["all", "All"],
                  ["realtime", "Real-time"],
                  ["ai", "AI"],
                  ["fullstack", "Full-stack"],
                ].map(([k, l]) => (
                  <button
                    key={k}
                    onClick={() => setFilter(k)}
                    className={`rounded-full border px-4 py-2 text-sm ${
                      filter === k
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                        : "border-[var(--line)] text-[var(--muted)]"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {visible.map((p) => (
                <article
                  key={p.title}
                  className="flex flex-col rounded-3xl border border-[var(--line)] bg-[var(--card)] p-7 transition hover:-translate-y-1 hover:border-[var(--accent)]"
                >
                  <h3 className="font-display text-2xl font-extrabold">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[var(--muted)]">{p.desc}</p>
                  <ul className="my-4 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
                    {p.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-5 font-semibold text-[var(--accent)]">
                    {p.liveDemo && (
                      <a
                        href={p.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live demo ↗
                      </a>
                    )}
                    <a href={p.code} target="_blank" rel="noopener noreferrer">
                      Code ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="skills" className="border-t border-[var(--line)] py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display mb-8 text-4xl font-extrabold sm:text-5xl">
              Skills
            </h2>
            <p className="mb-8 max-w-3xl text-[var(--muted)]">
              Working knowledge of system design and infrastructure concepts:
              what these technologies do, why teams use them, and which
              scalability or communication problems they solve.
            </p>
            <div className="mb-5 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
              {architectureGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5"
                >
                  <h3 className="font-display text-lg font-bold leading-tight text-[var(--accent)]">
                    {group.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.topics.map((topic) => (
                      <Chip key={topic}>{topic}</Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map(([title, items]) => (
                <div
                  key={title}
                  className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6"
                >
                  <h3 className="mb-4 font-display font-bold text-[var(--accent)]">
                    {title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((i) => (
                      <Chip key={i}>{i}</Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="border-t border-[var(--line)] py-20">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2">
            <div>
              <h2 className="font-display mb-8 text-4xl font-extrabold">
                Education
              </h2>
              <div className="space-y-7 border-l-2 border-[var(--line)] pl-6">
                <div>
                  <h3 className="font-display text-xl font-bold">
                    B.E. Computer Science
                  </h3>
                  <p className="text-[var(--muted)]">
                    BIT Mesra, Ranchi · 2024–2028 · CGPA 7.5
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold">Class XII</h3>
                  <p className="text-[var(--muted)]">Senior Secondary · 81%</p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold">Class X</h3>
                  <p className="text-[var(--muted)]">Secondary · 87%</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-display mb-8 text-4xl font-extrabold">
                Problem solving
              </h2>
              <div className="font-display text-6xl font-extrabold">550+</div>
              <p className="my-3 text-[var(--muted)]">
                LeetCode problems solved in C++, with a contest rating of 1480.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Arrays & Strings",
                  "Linked Lists",
                  "Trees",
                  "Graphs",
                  "Dynamic Programming",
                  "Greedy",
                  "Sliding Window",
                  "BFS/DFS",
                  "Binary Search",
                  "Hashing",
                  "Stack & Queue",
                  "Heap / Priority Queue",
                  "Recursion & Backtracking",
                  "Two Pointers",
                  "Sorting",
                  "Shortest Path Algorithms",
                ].map((i) => (
                  <Chip key={i}>{i}</Chip>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section
          id="contact"
          className="border-t border-[var(--line)] py-24 text-center"
        >
          <div className="mx-auto max-w-3xl px-6">
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:nishantnikhil360@gmail.com"
                className={`${button} border-[var(--accent)] bg-[var(--accent)] text-[#0c1222]`}
              >
                Email me
              </a>
              <button onClick={copyEmail} className={button}>
                {copied ? "Copied" : "Copy email"}
              </button>
              <a href="https://github.com/codllm" className={button}>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/nishant-nikhil-82069a397"
                className={button}
              >
                LinkedIn
              </a>
              <a href="https://leetcode.com/u/nishantt27" className={button}>
                LeetCode
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="relative z-10 border-t border-[var(--line)] py-8 text-center text-sm text-[var(--muted)]">
        © 2026 Nishant Nikhil · Ranchi, Jharkhand · +91-9905976075
      </footer>
    </div>
  );
}
