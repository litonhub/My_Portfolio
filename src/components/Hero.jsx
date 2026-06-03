import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaDribbble,
  FaEnvelope,
  FaRocket,
  FaPaperPlane,
  FaDownload,
  FaUserTie,
} from "react-icons/fa6";
import { useEffect, useState } from "react";
import MyImg from '../assets/images/liton.png'
import Container from "./layouts/Container";

const texts = [
  "Full Stack Developer",
  "React & Next.js Specialist",
  "Node.js Engineer",
  "UI/UX Enthusiast",
];

const Hero = () => {
  const [currentText, setCurrentText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = texts[textIndex];

    const timeout = setTimeout(
      () => {
        setCurrentText((prev) => {
          if (!isDeleting) {
            return fullText.substring(0, prev.length + 1);
          }

          return fullText.substring(0, prev.length - 1);
        });

        if (!isDeleting && currentText === fullText) {
          setTimeout(() => {
            setIsDeleting(true);
          }, 2000);
        }

        if (isDeleting && currentText === "") {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      },
      isDeleting ? 50 : 80
    );

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, textIndex]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden py-5 md:py-39 bg-white dark:bg-[#0a0a0f] transition-colors duration-300"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(124,106,247,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(124,106,247,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Orbs */}
        <motion.div
          animate={{
            x: [0, 20, -15, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[100px] -right-[100px] w-[500px] h-[500px] rounded-full blur-[100px] opacity-35"
          style={{
            background:
              "radial-gradient(circle, #7c6af7 0%, transparent 70%)",
          }}
        />

        <motion.div
          animate={{
            x: [0, -15, 20, 0],
            y: [0, 20, -20, 0],
            scale: [1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: 8,
            delay: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-[50px] -left-[50px] w-[350px] h-[350px] rounded-full blur-[100px] opacity-35"
          style={{
            background:
              "radial-gradient(circle, #22d3ee 0%, transparent 70%)",
          }}
        />

        <motion.div
          animate={{
            x: [0, 10, -10, 0],
            y: [0, -10, 15, 0],
            scale: [1, 1.05, 0.95, 1],
          }}
          transition={{
            duration: 8,
            delay: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[40%] left-[40%] w-[250px] h-[250px] rounded-full blur-[100px] opacity-35"
          style={{
            background:
              "radial-gradient(circle, #f472b6 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Content */}
      <Container>
        <div className="relative z-10 pt-24">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-16 lg:gap-20">
          {/* Left */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#7c6af71a] border border-[#7c6af740] rounded-full px-4 py-2 text-[13px] font-medium text-[#a78bfa] mb-7"
            >
              <span className="w-[6px] h-[6px] rounded-full bg-cyan-400 animate-pulse"></span>
              Available for Freelance & Full-Time Roles
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-black dark:text-white font-black leading-[1.05] tracking-[-2px] mb-5 text-[42px] sm:text-[56px] lg:text-[64px]"
            >
              Hi, I&apos;m{" "}
              <span className="bg-linear-to-r from-[#7c6af7] via-[#22d3ee] to-[#f472b6] bg-clip-text text-transparent">
                Liton
              </span>
              <br />

              <span className="text-[#a78bfa] inline-flex items-center lg:text-[38px]">
                {currentText}
                <span className="ml-1 w-[2px] h-[50px] bg-[#7c6af7] animate-pulse"></span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-gray-600 dark:text-[#9ca3af] text-[17px] md:text-[18px] leading-[1.9] mb-9 max-w-155"
            >
              Full Stack Developer with 1+ years of experience
              crafting high-performance web applications. I turn ideas
              into elegant, scalable digital products.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#7c6af7] to-[#22d3ee] hover:scale-105 transition-all duration-300 text-white px-7 py-4 rounded-xl font-semibold shadow-[0_10px_30px_rgba(124,106,247,0.35)]"
              >
                <FaRocket />
                View My Work
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[#2b2b3f] bg-[#14141d] hover:border-[#7c6af7] hover:text-[#7c6af7] transition-all duration-300 text-white px-7 py-4 rounded-xl font-semibold"
              >
                <FaPaperPlane />
                Hire Me
              </a>

              <a
                href="#"
                className="inline-flex items-center gap-2 border border-[#2b2b3f] bg-[#14141d] hover:border-[#7c6af7] hover:text-[#7c6af7] transition-all duration-300 text-white px-7 py-4 rounded-xl font-semibold"
              >
                <FaDownload />
                Resume
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex items-center gap-4"
            >
              {[
                FaGithub,
                FaLinkedinIn,
                FaXTwitter,
                FaDribbble,
                FaEnvelope,
              ].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-11 h-11 rounded-xl border border-[#2b2b3f] bg-[#14141d] text-[#9ca3af] hover:border-[#7c6af7] hover:text-[#7c6af7] hover:-translate-y-1 hover:rotate-[-5deg] transition-all duration-300 flex items-center justify-center text-base shadow-lg"
                >
                  <Icon />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center"
          >
            <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[380px] lg:h-[380px]">
              {/* Morph BG */}
              <motion.div
                animate={{
                  borderRadius: [
                    "40% 60% 55% 45% / 45% 40% 60% 55%",
                    "55% 45% 40% 60% / 60% 55% 45% 40%",
                    "60% 40% 45% 55% / 40% 60% 55% 45%",
                    "45% 55% 60% 40% / 55% 45% 40% 60%",
                    "40% 60% 55% 45% / 45% 40% 60% 55%",
                  ],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 opacity-20"
                style={{
                  background:
                    "linear-gradient(135deg, #7c6af7 0%, #22d3ee 50%, #f472b6 100%)",
                }}
              />

              {/* Rotating Border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-[10px] rounded-[30px] border border-[#7c6af760]"
              />

              {/* Main Card */}
              <div className="absolute inset-5 rounded-[24px] bg-[#16161f] border border-[#2b2b3f] overflow-hidden flex items-end justify-center">
                <div className="relative w-full h-full bg-gradient-to-b from-[#1a1a2b] to-[#14141d] flex items-center justify-center text-[80px] text-[#a78bfa]">
                  <FaUserTie />

                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#7c6af720]">
                    <img src={MyImg} alt="" />
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-3 -right-5 bg-[#1a1a26e6] backdrop-blur-xl border border-[#2b2b3f] rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl"
              >
                <span className="text-xl">🚀</span>

                <div>
                  <h4 className="text-[#a78bfa] font-black text-lg leading-none">
                    50+
                  </h4>

                  <p className="text-[#9ca3af] text-[11px] mt-1">
                    Projects Done
                  </p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  delay: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-8 -left-7 bg-[#1a1a26e6] backdrop-blur-xl border border-[#2b2b3f] rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl"
              >
                <span className="text-xl">⭐</span>

                <div>
                  <h4 className="text-[#a78bfa] font-black text-lg leading-none">
                    4.9
                  </h4>

                  <p className="text-[#9ca3af] text-[11px] mt-1">
                    Client Rating
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      </Container>
    </section>
  );
};

export default Hero;