import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Database,
  ShieldCheck,
  Rocket,
  Globe,
  Smartphone,
} from "lucide-react";

const SERVICES = [
  {
    id: "01",
    title: "Frontend Development",
    description:
      "Building pixel-perfect, responsive, and high-performance user interfaces using React, Next.js, and modern frontend technologies.",
    icon: Layout,
  },
  {
    id: "02",
    title: "Full Stack Development",
    description:
      "Complete end-to-end web application development from frontend interfaces to scalable backend systems.",
    icon: Code2,
  },
  {
    id: "03",
    title: "Responsive Web Design",
    description:
      "Creating fully responsive websites optimized for desktop, tablet, and mobile devices with modern UI/UX principles.",
    icon: Smartphone,
  },
  {
    id: "04",
    title: "API Development",
    description:
      "Secure and scalable REST API and backend architecture development using Node.js, Express, and MongoDB.",
    icon: Globe,
  },
  {
    id: "05",
    title: "Authentication System",
    description:
      "JWT, Firebase Authentication, OAuth2, protected routes, and role-based authentication implementation.",
    icon: ShieldCheck,
  },
  {
    id: "06",
    title: "Database Integration",
    description:
      "MongoDB, Firebase, PostgreSQL database integration, schema design, and backend optimization.",
    icon: Database,
  },
  {
    id: "07",
    title: "Performance Optimization",
    description:
      "Optimizing website speed, Lighthouse score, SEO performance, and application scalability.",
    icon: Rocket,
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative py-20 lg:py-28 bg-[#0B1120] overflow-hidden"
    >
      {/* Ambient orbs — matches all sections */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute top-20 left-10 w-[350px] h-[350px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-cyan-500/8 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-violet-400 uppercase tracking-[4px] text-sm font-semibold mb-4">
            What I Offer
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
            Professional{" "}
            <span className="bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent">
              Services
            </span>
          </h2>

          <p className="max-w-2xl mx-auto mt-6 text-slate-400 text-base md:text-lg leading-relaxed">
            From frontend interfaces to scalable backend systems, I deliver
            complete web solutions with clean code and modern user experiences.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 mt-16">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="
                  group
                  relative
                  p-8
                  rounded-[28px]
                  border
                  border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  overflow-hidden
                  transition-all
                  duration-500
                  hover:border-violet-500/40
                  hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]
                  hover-target
                "
              >
                {/* Hover Gradient */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-400/10"></div>

                {/* Number */}
                <span className="absolute top-6 right-6 text-5xl font-black text-white/5">
                  {service.id}
                </span>

                {/* Icon */}
                <div
                  className="
                    w-16
                    h-16
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    bg-gradient-to-br
                    from-violet-500/20
                    to-cyan-400/20
                    border
                    border-violet-500/20
                    mb-6
                  "
                >
                  <Icon className="w-8 h-8 text-violet-400" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4 relative z-10">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 leading-relaxed text-sm md:text-base relative z-10">
                  {service.description}
                </p>

                {/* Bottom Link */}
                <div className="mt-8 relative z-10">
                  <button
                    className="
                      inline-flex
                      items-center
                      gap-2
                      text-violet-400
                      font-semibold
                      text-sm
                      transition-all
                      duration-300
                      group-hover:gap-4
                    "
                  >
                    Learn More
                    <span>→</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;