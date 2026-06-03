import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
} from "lucide-react";

const EXPERIENCE = [
  {
    date: "2023 — Present",
    title: "Senior Full Stack Engineer",
    org: "TechCorp Inc., San Francisco",
    desc: "Leading a team of 6 developers building scalable SaaS products serving 100K+ users worldwide.",
  },
  {
    date: "2021 — 2023",
    title: "Full Stack Developer",
    org: "StartupXYZ, Remote",
    desc: "Built a production-ready platform from scratch using Next.js, Node.js, and MongoDB.",
  },
  {
    date: "2020 — 2021",
    title: "Frontend Developer",
    org: "Digital Agency Pro",
    desc: "Delivered modern responsive websites and dashboards for international clients.",
  },
  {
    date: "2019 — 2020",
    title: "Junior Web Developer",
    org: "FreelanceHub",
    desc: "Worked on 40+ freelance projects and improved frontend architecture and performance.",
  },
];

const EDUCATION = [
  {
    date: "2015 — 2019",
    title: "B.Sc. Computer Science",
    org: "UC Berkeley",
    desc: "Specialized in software engineering and modern web technologies.",
  },
  {
    date: "2019",
    title: "Full Stack Web Development",
    org: "App Academy Bootcamp",
    desc: "Intensive full stack engineering program focused on MERN stack technologies.",
  },
  {
    date: "2022",
    title: "AWS Solutions Architect",
    org: "Amazon Web Services",
    desc: "Cloud infrastructure, deployment pipelines, and scalable architecture training.",
  },
  {
    date: "2023",
    title: "Advanced React Patterns",
    org: "Frontend Masters",
    desc: "Advanced React architecture, performance optimization, and TypeScript patterns.",
  },
];

const Timeline = () => {
  const [activeTab, setActiveTab] = useState("experience");

  const data =
    activeTab === "experience"
      ? EXPERIENCE
      : EDUCATION;

  return (
    <section
      id="timeline"
      className="relative py-20 lg:py-28 bg-[#0B1120] overflow-hidden"
    >
      {/* Blur Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full"></div>
      <div className="absolute top-20 right-10 w-[350px] h-[350px] bg-violet-600/10 blur-[130px] rounded-full"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-violet-400 uppercase tracking-[4px] text-sm font-semibold mb-4">
            My Journey
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">
            Experience &{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center justify-center gap-4 mt-12 flex-wrap">
          <button
            onClick={() => setActiveTab("experience")}
            className={`px-6 py-3 rounded-full border transition-all duration-300 font-medium ${
              activeTab === "experience"
                ? "bg-violet-600 border-violet-600 text-white"
                : "border-white/10 bg-white/5 text-slate-300 hover:border-violet-500"
            }`}
          >
            Experience
          </button>

          <button
            onClick={() => setActiveTab("education")}
            className={`px-6 py-3 rounded-full border transition-all duration-300 font-medium ${
              activeTab === "education"
                ? "bg-cyan-500 border-cyan-500 text-black"
                : "border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400"
            }`}
          >
            Education
          </button>
        </div>

        {/* Timeline */}
        <div className="relative mt-20">
          {/* Line */}
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-violet-500 to-cyan-400 -translate-x-1/2"></div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-14"
            >
              {data.map((item, index) => {
                const isEven = index % 2 === 0;

                return (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      y: 60,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.08,
                    }}
                    viewport={{ once: true }}
                    className={`
                      relative
                      flex
                      flex-col
                      md:flex-row
                      items-start
                      md:items-center
                      ${
                        isEven
                          ? "md:justify-start"
                          : "md:justify-end"
                      }
                    `}
                  >
                    {/* Timeline Dot */}
                    <div
                      className="
                        absolute
                        left-4
                        md:left-1/2
                        top-8
                        md:top-1/2
                        -translate-x-1/2
                        md:-translate-y-1/2
                        w-5
                        h-5
                        rounded-full
                        bg-gradient-to-r
                        from-violet-500
                        to-cyan-400
                        border-4
                        border-[#0B1120]
                        z-20
                      "
                    ></div>

                    {/* Card */}
                    <motion.div
                      whileHover={{
                        y: -8,
                      }}
                      className={`
                        ml-14
                        md:ml-0
                        w-full
                        md:w-[46%]
                        rounded-[28px]
                        border
                        border-white/10
                        bg-white/5
                        backdrop-blur-xl
                        p-7
                        transition-all
                        duration-500
                        hover:border-violet-500/40
                        hover:shadow-[0_0_40px_rgba(139,92,246,0.12)]
                        hover-target
                      `}
                    >
                      {/* Top */}
                      <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
                        <div className="flex items-center gap-2 text-violet-400 text-sm font-medium">
                          <CalendarDays size={16} />
                          {item.date}
                        </div>

                        <div className="w-10 h-10 rounded-full bg-violet-500/10 flex items-center justify-center border border-violet-500/20">
                          {activeTab === "experience" ? (
                            <BriefcaseBusiness
                              className="text-violet-400"
                              size={18}
                            />
                          ) : (
                            <GraduationCap
                              className="text-cyan-400"
                              size={18}
                            />
                          )}
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-bold text-white">
                        {item.title}
                      </h3>

                      {/* Organization */}
                      <p className="mt-2 text-cyan-400 font-medium">
                        {item.org}
                      </p>

                      {/* Description */}
                      <p className="mt-4 text-slate-400 leading-relaxed text-[15px]">
                        {item.desc}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Timeline;