import {
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaDribbble,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa6";
import Container from "./layouts/Container";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const navLinks = [
  ["Home", "#hero"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const services = [
  "Frontend Dev",
  "Full Stack Dev",
  "API Development",
  "UI/UX Design",
  "Consulting",
];

const technologies = [
  "React / Next.js",
  "Node / Express",
  "MongoDB",
  "Firebase",
  "Tailwind CSS",
];

const socials = [FaGithub, FaLinkedinIn, FaXTwitter, FaDribbble, FaEnvelope];

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#0B1120]">

      {/* Ambient orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-violet-600/8 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-cyan-500/6 blur-[120px] rounded-full pointer-events-none" />

      <Container>

        <div className="py-16">
          {/* Top section */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex justify-between w-full"
        >

          {/* Brand */}
          <motion.div variants={fadeUp} className="max-w-76">
            <h2 className="text-3xl font-black mb-5 bg-linear-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Liton.dev
            </h2>

            <p className="text-zinc-400 leading-8 mb-8 text-sm">
              Full Stack Developer crafting beautiful, performant digital
              experiences. Available for freelance & full-time opportunities.
            </p>

            <div className="flex items-center gap-3">
              {socials.map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-10 h-10 rounded-xl border border-white/8 bg-white/4 backdrop-blur-xl text-zinc-400 flex items-center justify-center hover:text-violet-400 hover:border-violet-500/40 hover:shadow-[0_0_16px_rgba(139,92,246,0.25)] transition-all duration-300 overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <Icon className="relative z-10 text-sm" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeUp}>
            <h4 className="text-sm font-semibold mb-6 text-white/90 uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map(([title, link]) => (
                <li key={title}>
                  <motion.a
                    href={link}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center gap-2 text-zinc-500 hover:text-violet-400 transition-colors duration-300 text-sm group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-violet-400 transition-all duration-300 rounded-full" />
                    {title}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeUp}>
            <h4 className="text-sm font-semibold mb-6 text-white/90 uppercase tracking-widest">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center gap-2 text-zinc-500 hover:text-violet-400 transition-colors duration-300 text-sm group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-violet-400 transition-all duration-300 rounded-full" />
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Technologies */}
          <motion.div variants={fadeUp}>
            <h4 className="text-sm font-semibold mb-6 text-white/90 uppercase tracking-widest">
              Technologies
            </h4>
            <ul className="space-y-3">
              {technologies.map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center gap-2 text-zinc-500 hover:text-violet-400 transition-colors duration-300 text-sm group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-violet-400 transition-all duration-300 rounded-full" />
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

        </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-5"
        >
          <p className="text-center sm:text-left text-zinc-500 text-sm">
            © 2026 Liton. Crafted with{" "}
            <span className="text-pink-400">♥</span> and a lot of{" "}
            <span className="text-cyan-400">☕</span>
          </p>

          <motion.a
            href="#hero"
            aria-label="Back to top"
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-10 h-10 rounded-xl text-white flex items-center justify-center overflow-hidden group shadow-[0_0_20px_rgba(139,92,246,0.3)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-violet-500 rounded-xl" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 rounded-xl" />
            <div className="absolute top-0 left-2 right-2 h-px bg-white/30" />
            <FaArrowUp className="relative z-10 text-sm" />
          </motion.a>
        </motion.div>

      </Container>
    </footer>
  );
}

export default Footer;