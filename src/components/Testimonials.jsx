// src/components/Testimonials.jsx

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    text: "Alex delivered our e-commerce platform ahead of schedule with outstanding quality. His attention to performance and clean code is unmatched.",
    name: "Sarah Chen",
    role: "CTO, ShopDirect",
    initials: "SC",
  },
  {
    text: "Working with Alex was a game-changer for our startup. He transformed our MVP into a production-ready product in just 3 months.",
    name: "Marcus Johnson",
    role: "Founder, TechLaunch",
    initials: "MJ",
  },
  {
    text: "Exceptional React skills and a true professional. Alex rebuilt our dashboard and cut load time by 60%. Highly recommended!",
    name: "Emma Rodriguez",
    role: "Product Lead, DataViz Co.",
    initials: "ER",
  },
  {
    text: "Alex's full stack expertise is remarkable. He built our real-time collaboration feature seamlessly. Communication was always clear and on time.",
    name: "David Park",
    role: "Engineering Manager, CollabWork",
    initials: "DP",
  },
  {
    text: "Outstanding developer! Alex refactored our legacy codebase to Next.js, improving performance scores from 42 to 98.",
    name: "Lisa Thompson",
    role: "VP Engineering, FlowApps",
    initials: "LT",
  },
  {
    text: "The API Alex built handles 2M+ requests/day flawlessly. His Node.js and MongoDB expertise is top-tier.",
    name: "James Wilson",
    role: "Backend Lead, StreamSoft",
    initials: "JW",
  },
];

const Testimonials = () => {
  // Infinite loop এর জন্য duplicate
  const duplicatedTestimonials = [
    ...TESTIMONIALS,
    ...TESTIMONIALS,
  ];

  return (
    <section
      id="testimonials"
      className="relative py-20 lg:py-28 bg-[#0B1120] overflow-hidden"
    >
      {/* Blur Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-violet-400 uppercase tracking-[4px] text-sm font-semibold mb-4">
            Client Feedback
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">
            What Clients{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              Say
            </span>
          </h2>
        </motion.div>
      </div>

      {/* Scrolling Testimonials */}
      <div className="relative mt-16 overflow-hidden">
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-6 w-max"
        >
          {duplicatedTestimonials.map((item, index) => (
            <div
              key={index}
              className="
                w-[340px]
                md:w-[420px]
                p-8
                rounded-[30px]
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                hover:border-violet-500/40
                transition-all
                duration-500
                flex-shrink-0
                hover-target
              "
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-slate-300 leading-relaxed text-[15px] md:text-base">
                “{item.text}”
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 mt-8">
                {/* Avatar */}
                <div
                  className="
                    w-14
                    h-14
                    rounded-full
                    bg-gradient-to-br
                    from-violet-500
                    to-cyan-400
                    flex
                    items-center
                    justify-center
                    text-white
                    font-bold
                    text-lg
                  "
                >
                  {item.initials}
                </div>

                <div>
                  <h4 className="text-white font-semibold text-lg">
                    {item.name}
                  </h4>

                  <p className="text-slate-400 text-sm">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Gradient Fade Left */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-[#0B1120] to-transparent z-10"></div>

        {/* Gradient Fade Right */}
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-[#0B1120] to-transparent z-10"></div>
      </div>
    </section>
  );
};

export default Testimonials;