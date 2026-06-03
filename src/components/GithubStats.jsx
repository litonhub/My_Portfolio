

import { motion } from "framer-motion";

const GITHUB_STATS = [
  {
    icon: "📦",
    num: "84",
    label: "Repositories",
  },
  {
    icon: "⭐",
    num: "1.2K",
    label: "Total Stars",
  },
  {
    icon: "🔀",
    num: "340",
    label: "Contributions",
  },
  {
    icon: "👥",
    num: "280",
    label: "Followers",
  },
];

const LANGUAGES = [
  {
    name: "JavaScript",
    pct: "42%",
    color: "#f7df1e",
  },
  {
    name: "TypeScript",
    pct: "28%",
    color: "#3178c6",
  },
  {
    name: "Python",
    pct: "12%",
    color: "#3572A5",
  },
  {
    name: "CSS",
    pct: "10%",
    color: "#563d7c",
  },
  {
    name: "HTML",
    pct: "5%",
    color: "#e34c26",
  },
  {
    name: "Shell",
    pct: "3%",
    color: "#89e051",
  },
];

const GithubStats = () => {
  return (
    <section
      id="github"
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#0B1120] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-violet-400 font-semibold tracking-widest uppercase text-sm mb-4">
            Open Source
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            GitHub{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              Stats
            </span>
          </h2>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
          {GITHUB_STATS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
              }}
              className="group bg-white/5 border border-white/10 rounded-3xl p-7 backdrop-blur-xl hover:border-violet-500/50 transition-all duration-300 hover-target"
            >
              <div className="text-4xl mb-5">{item.icon}</div>

              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                {item.num}
              </h3>

              <p className="text-slate-400 text-sm lg:text-base">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-16 bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Most Used Languages
            </h3>

            <span className="text-slate-400 text-sm">
              GitHub Activity Breakdown
            </span>
          </div>

          <div className="space-y-5">
            {LANGUAGES.map((lang, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
              >
                {/* Top */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{
                        background: lang.color,
                      }}
                    ></span>

                    <h4 className="text-white font-medium">
                      {lang.name}
                    </h4>
                  </div>

                  <span className="text-slate-400 text-sm">
                    {lang.pct}
                  </span>
                </div>

                {/* Progress */}
                <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: lang.pct }}
                    transition={{
                      duration: 1,
                      delay: 0.2,
                    }}
                    viewport={{ once: true }}
                    className="h-full rounded-full"
                    style={{
                      background: lang.color,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GithubStats;