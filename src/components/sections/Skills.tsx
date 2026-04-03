import { useState } from "react";
import { Code2, Server, Layers, Database, Wrench, Braces } from "lucide-react";
import { Shuffle } from "@/components/animations";
import { skills } from "@/data/skill";

// ── Devicon stylesheet ────────────────────────────────────────────────────────
// Add this once in your root layout / _app if not already present:
// <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />

// ── Per-category visual config ────────────────────────────────────────────────
interface CategoryStyle {
  Icon: React.ComponentType<{className?: string}>;
  iconColor: string;
  accentBg: string;
  openBorder: string;
  deviconMap: Record<string, string>;
}

// Shared open-state border — matches the indigo/blue theme used across the portfolio
const OPEN_BORDER = "border-indigo-300/80 shadow-md shadow-indigo-100/60";
// Shared hover accent for every skill row — consistent with project-card indigo
const ROW_HOVER = "hover:bg-indigo-50/70 hover:border-indigo-200/60 hover:shadow-sm";

const categoryStyles: Record<string, CategoryStyle> = {
  Languages: {
    Icon: Braces,
    iconColor: "text-violet-500",
    accentBg: ROW_HOVER,
    openBorder: OPEN_BORDER,
    deviconMap: {
      JavaScript: "devicon-javascript-plain colored",
      TypeScript: "devicon-typescript-plain colored",
      SQL: "devicon-azuresqldatabase-plain colored",
    },
  },
  Frontend: {
    Icon: Code2,
    iconColor: "text-sky-500",
    accentBg: ROW_HOVER,
    openBorder: OPEN_BORDER,
    deviconMap: {
      "React.js": "devicon-react-original colored",
      Redux: "devicon-redux-original colored",
      "Shadcn UI": "devicon-react-original colored",
      "Tailwind CSS": "devicon-tailwindcss-plain colored",
      Bootstrap: "devicon-bootstrap-plain colored",
    },
  },
  Backend: {
    Icon: Server,
    iconColor: "text-emerald-500",
    accentBg: ROW_HOVER,
    openBorder: OPEN_BORDER,
    deviconMap: {
      "Node.js": "devicon-nodejs-plain colored",
      "REST APIs": "",
      Authentication: "",
      Middleware: "",
      "MVC Architecture": "",
    },
  },
  Frameworks: {
    Icon: Layers,
    iconColor: "text-indigo-500",
    accentBg: ROW_HOVER,
    openBorder: OPEN_BORDER,
    deviconMap: {
      "Next.js": "devicon-nextjs-plain",
      "Express.js": "devicon-express-original",
    },
  },
  Databases: {
    Icon: Database,
    iconColor: "text-amber-500",
    accentBg: ROW_HOVER,
    openBorder: OPEN_BORDER,
    deviconMap: {
      MongoDB: "devicon-mongodb-plain colored",
    },
  },
  Tools: {
    Icon: Wrench,
    iconColor: "text-slate-500",
    accentBg: ROW_HOVER,
    openBorder: OPEN_BORDER,
    deviconMap: {
      Git: "devicon-git-plain colored",
      GitHub: "devicon-github-original",
      Postman: "devicon-postman-plain colored",
      Mongoose: "devicon-mongodb-plain colored",
    },
  },
};

// ── Component ─────────────────────────────────────────────────────────────────
const Skills = () => {
  const [openCategories, setOpenCategories] = useState<number[]>([]);

  const toggleCategory = (id: number) => {
    setOpenCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  return (
    <>
      {/* Devicon stylesheet — move to <head> / root layout if possible */}
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
      />

      <section
        id="skills"
        className="relative px-4 sm:px-6 md:px-12 lg:px-20 py-8 sm:py-9 md:py-10 lg:py-12 scroll-mt-28 md:scroll-mt-32"
      >
        <div className="w-full max-w-6xl mx-auto flex flex-col gap-4">

          {/* ── Header ───────────────────────────────────────────────────── */}
          <div className="flex flex-col items-start gap-3 mb-6 md:mb-8">
            <span className="inline-flex items-center gap-2">
              <span className="w-6 h-px bg-indigo-500" />
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500">
                Abilities
              </span>
            </span>
            <div className="text-3xl sm:text-5xl md:text-7xl font-bold text-gray-900 leading-none tracking-tight">
              <Shuffle
                text="My Skills"
                shuffleDirection="right"
                duration={0.35}
                animationMode="evenodd"
                shuffleTimes={1}
                ease="power3.out"
                stagger={0.03}
                threshold={0.1}
                triggerOnce={true}
                triggerOnHover
                respectReducedMotion={true}
                loop={false}
                loopDelay={0}
              />
            </div>
          </div>

          {/* ── Accordion ────────────────────────────────────────────────── */}
          <div className="w-full space-y-3">
            {skills.map((category) => {
              const style = categoryStyles[category.title];
              if (!style) return null;

              const { Icon, iconColor, accentBg, openBorder, deviconMap } = style;
              const isOpen = openCategories.includes(category.id);

              return (
                <div
                  key={category.id}
                  className={`w-full overflow-hidden rounded-2xl bg-white border transition-all duration-200 ${
                    isOpen
                      ? "border-indigo-300/80 shadow-md shadow-indigo-100/60"
                      : "border-gray-200/70"
                  }`}
                >
                  {/* ── Trigger ──────────────────────────────────────────── */}
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    className={`w-full flex items-center justify-between px-5 py-5 rounded-2xl transition-all duration-200 group border ${
                      isOpen
                        ? `${openBorder} bg-white`
                        : `border-transparent hover:border-gray-200/70 hover:shadow-md`
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Category icon */}
                      <div
                        className={`p-2 rounded-xl bg-gray-50 border border-gray-100 transition-colors group-hover:border-current ${iconColor}`}
                      >
                        <Icon className={`w-4 h-4 ${iconColor}`} />
                      </div>
                      <span className="text-base font-semibold text-gray-800">
                        {category.title}
                      </span>
                    </div>

                    {/* Chevron */}
                    <svg
                      className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* ── Content ──────────────────────────────────────────── */}
                  <div
                    className={`transition-all duration-500 ease-out overflow-hidden ${
                      isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="px-4 pb-4 pt-2"
                      style={{ background: "linear-gradient(to bottom, rgba(238,242,255,0.5), rgba(239,246,255,0.2), white)" }}
                    >
                      {/* Single column — one skill per row, inline styles override any global CSS conflicts */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        {category.skills.map((skillName) => {
                          const devicon = deviconMap[skillName] ?? "";
                          return (
                            <div
                              key={skillName}
                              className={`rounded-xl border border-gray-100 bg-white/90 transition-all duration-200 cursor-default ${accentBg}`}
                              style={{
                                display: "flex",
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "flex-start",
                                gap: "12px",
                                padding: "10px 16px",
                                width: "100%",
                                boxSizing: "border-box",
                              }}
                            >
                              {/* Icon — fixed 28×28 box, inline styles guarantee centering */}
                              <span style={{
                                width: 28,
                                height: 28,
                                flexShrink: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}>
                                {devicon ? (
                                  <i className={devicon} style={{ fontSize: 22, lineHeight: 1, display: "block" }} />
                                ) : (
                                  <span style={{
                                    width: 28,
                                    height: 28,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    borderRadius: 6,
                                    background: "#f3f4f6",
                                    color: "#6b7280",
                                    fontSize: 11,
                                    fontWeight: 700,
                                    lineHeight: 1,
                                    userSelect: "none",
                                    flexShrink: 0,
                                  }}>
                                    {skillName[0].toUpperCase()}
                                  </span>
                                )}
                              </span>

                              {/* Label — left-aligned, never pushed right */}
                              <span style={{
                                fontSize: 14,
                                fontWeight: 500,
                                color: "#374151",
                                textAlign: "left",
                                flex: "0 0 auto",
                              }}>
                                {skillName}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>
    </>
  );
};

export default Skills;