import {
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaDribbble,
  FaPaperPlane,
} from "react-icons/fa6";
import Container from "./layouts/Container";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const contactItems = [
  {
    icon: <FaEnvelope />,
    title: "Email",
    value: "litonmia.dev.bd@gmail.com",
  },
  {
    icon: <FaPhone />,
    title: "Phone",
    value: "(+880) 1701054694",
  },
  {
    icon: <FaLocationDot />,
    title: "Location",
    value: "Dhanmondi, Dhaka, Bangladesh",
  },
  {
    icon: <FaGithub />,
    title: "GitHub",
    value: "github.com/litonhub",
  },
];

const socials = [FaGithub, FaLinkedinIn, FaXTwitter, FaDribbble];

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 bg-[#0B1120] scroll-mt-24"
    >
      {/* Ambient orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/8 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-violet-800/8 blur-[100px] rounded-full pointer-events-none" />

      <Container className="relative z-10">

        {/* Header */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="text-center mb-16"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/25 bg-violet-500/10 text-violet-400 text-sm font-medium mb-5 tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              Get In Touch
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl font-black mb-6 text-white"
          >
            Let's Work{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Together
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="max-w-2xl mx-auto text-zinc-400 text-lg leading-8"
          >
            Have a project in mind? I'd love to hear about it. Let's create
            something amazing together.
          </motion.p>
        </motion.div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* ── Left ── */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="space-y-8"
          >
            {contactItems.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeLeft}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex items-center gap-4 p-5 rounded-2xl border border-white/8 bg-white/4 backdrop-blur-xl overflow-hidden cursor-default"
              >
                {/* Top shine */}
                <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/8 to-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Hover border */}
                <div className="absolute -inset-px rounded-2xl border border-violet-500/0 group-hover:border-violet-500/30 transition-all duration-500" />

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  className="relative z-10 w-14 h-14 rounded-xl flex items-center justify-center text-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 flex-shrink-0 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-shadow duration-500"
                >
                  {item.icon}
                </motion.div>

                <div className="relative z-10">
                  <h4 className="font-bold text-white/90 mb-0.5 text-sm tracking-wide">
                    {item.title}
                  </h4>
                  <p className="text-zinc-400 text-sm">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Socials */}
            <motion.div variants={fadeUp} className="pt-4">
              <p className="text-xs text-zinc-500 mb-4 uppercase tracking-widest">
                Connect on socials
              </p>

              <div className="flex gap-3">
                {socials.map((Icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ y: -5, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-11 h-11 rounded-xl border border-white/8 bg-white/4 backdrop-blur-xl text-zinc-400 flex items-center justify-center hover:text-violet-400 hover:border-violet-500/40 hover:shadow-[0_0_16px_rgba(139,92,246,0.25)] transition-all duration-300 overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Icon className="relative z-10" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right — Form ── */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="relative p-7 md:p-8 rounded-3xl border border-white/8 bg-white/4 backdrop-blur-xl overflow-hidden"
          >
            {/* Top shine */}
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            {/* Corner glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />

            <h3 className="text-2xl font-bold text-white mb-8 relative z-10">
              Send a Message
            </h3>

            <form className="space-y-5 relative z-10">
              <div className="grid sm:grid-cols-2 gap-5">
                {["First Name", "Last Name"].map((label, i) => (
                  <div key={i}>
                    <label className="block mb-2 text-xs font-medium text-zinc-400 uppercase tracking-wider">
                      {label}
                    </label>
                    <input
                      type="text"
                      placeholder={i === 0 ? "John" : "Doe"}
                      className="w-full px-4 py-3 rounded-xl border border-white/8 bg-white/5 text-white placeholder-zinc-600 outline-none focus:border-violet-500/60 focus:bg-violet-500/5 transition-all duration-300 text-sm"
                    />
                  </div>
                ))}
              </div>

              {[
                { label: "Email Address", type: "email", placeholder: "john@example.com" },
                { label: "Subject", type: "text", placeholder: "Project Inquiry" },
              ].map((field, i) => (
                <div key={i}>
                  <label className="block mb-2 text-xs font-medium text-zinc-400 uppercase tracking-wider">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 rounded-xl border border-white/8 bg-white/5 text-white placeholder-zinc-600 outline-none focus:border-violet-500/60 focus:bg-violet-500/5 transition-all duration-300 text-sm"
                  />
                </div>
              ))}

              <div>
                <label className="block mb-2 text-xs font-medium text-zinc-400 uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl border border-white/8 bg-white/5 text-white placeholder-zinc-600 outline-none resize-none focus:border-violet-500/60 focus:bg-violet-500/5 transition-all duration-300 text-sm"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-violet-500 rounded-xl" />
                {/* Shine sweep */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 rounded-xl" />
                {/* Top edge highlight */}
                <div className="absolute top-0 left-4 right-4 h-px bg-white/30" />

                <motion.span
                  animate={{ rotate: [0, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10"
                >
                  <FaPaperPlane />
                </motion.span>
                <span className="relative z-10">Send Message</span>
              </motion.button>
            </form>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}

export default Contact;