import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import MyImg from '../assets/images/liton.png'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

const stats = [
  { value: '50+', label: 'Projects Completed' },
  { value: '30+', label: 'Happy Clients' },
  { value: '5+',  label: 'Years Experience' },
]

const tags = [
  'Problem Solver',
  'Team Player',
  'Clean Code',
  'Fast Learner',
  'Responsive Design',
  'Open Source',
]

function About() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const floatY     = useTransform(scrollYProgress, [0, 1], [-20, 20])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.45, 0.2])

  return (
    <section
      ref={sectionRef}
      id='about'
      className='section relative overflow-hidden bg-[#0B1120]'
    >
      {/* ── Ambient orbs ── */}
      <div className='absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none' />
      <div className='absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/8 blur-[130px] rounded-full pointer-events-none' />
      <div className='absolute top-1/2 left-0 w-[300px] h-[300px] bg-violet-800/10 blur-[100px] rounded-full pointer-events-none' />

      <div className='container-custom relative z-10'>
        <div className='grid lg:grid-cols-2 gap-20 items-center'>

          {/* ── LEFT — Image ── */}
          <motion.div
            variants={fadeLeft}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, margin: '-80px' }}
            className='flex justify-center'
          >
            <motion.div style={{ y: floatY }} className='relative'>

              {/* Rotating gradient ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className='absolute -inset-[3px] rounded-[44px] opacity-70'
                style={{
                  background:
                    'conic-gradient(from 0deg, #7c3aed, #06b6d4, #7c3aed)',
                  borderRadius: '44px',
                  filter: 'blur(2px)',
                }}
              />

              {/* Outer glow */}
              <motion.div
                style={{ opacity: glowOpacity }}
                className='absolute -inset-6 bg-gradient-to-br from-violet-600 to-cyan-400 rounded-[50px] blur-3xl'
              />

              {/* Card */}
              <div className='relative w-[300px] md:w-[380px] h-[400px] md:h-[480px] rounded-[40px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl'>

                {/* Inner top shine */}
                <div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent' />

                {/* Photo */}
                <div className='w-full h-full flex items-end justify-center'>
                  <img
                    src={MyImg}
                    alt='Profile'
                    className='w-full h-full object-cover object-top'
                  />
                </div>

                {/* Bottom gradient overlay */}
                <div className='absolute inset-0 bg-gradient-to-t from-[#0B1120]/80 via-transparent to-transparent' />

                {/* Experience Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className='absolute bottom-6 left-6 px-5 py-4 rounded-2xl bg-black/50 backdrop-blur-2xl border border-white/10'
                >
                  <div className='absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/20 to-cyan-400/10' />
                  <h3 className='text-3xl font-black bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent relative z-10'>
                    5+
                  </h3>
                  <p className='text-xs text-zinc-400 mt-1 relative z-10 tracking-wide'>
                    Years Experience
                  </p>
                </motion.div>

                {/* Top-right floating dot accent */}
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className='absolute top-6 right-6 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.8)]'
                />
              </div>

            </motion.div>
          </motion.div>

          {/* ── RIGHT — Content ── */}
          <motion.div
            variants={containerVariants}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, margin: '-80px' }}
          >

            {/* Label */}
            <motion.div variants={fadeUp}>
              <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-400 text-sm mb-6 tracking-widest uppercase'>
                <span className='w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse' />
                About Me
              </div>
            </motion.div>

            {/* Heading */}
            <motion.div variants={fadeUp}>
              <h2 className='text-4xl md:text-6xl font-black leading-[1.1] tracking-tight'>
                Crafting Digital
                <br />
                <span className='bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent'>
                  Experiences
                </span>
              </h2>
            </motion.div>

            {/* Description */}
            <motion.div variants={fadeUp}>
              <p className='mt-8 text-zinc-400 leading-8 text-[17px]'>
                I'm a passionate Full Stack Developer specializing in building
                exceptional digital experiences. I love transforming complex
                ideas into scalable and beautiful modern web applications.
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className='mt-5 text-zinc-400 leading-8 text-[17px]'>
                With expertise in React, Next.js, Node.js, MongoDB, and modern
                UI systems, I help startups and businesses build products users
                truly love.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className='grid grid-cols-3 gap-4 mt-12'
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className='relative rounded-2xl p-5 text-center border border-white/8 bg-white/4 backdrop-blur-xl overflow-hidden group'
                >
                  {/* Hover glow */}
                  <div className='absolute inset-0 bg-gradient-to-br from-violet-600/10 to-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
                  <div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent' />

                  <h3 className='text-3xl font-black bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent relative z-10'>
                    {stat.value}
                  </h3>
                  <p className='text-zinc-500 mt-1.5 text-xs tracking-wide relative z-10'>
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Tags */}
            <motion.div
              variants={fadeUp}
              className='flex flex-wrap gap-3 mt-10'
            >
              {tags.map((tag, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.05, borderColor: 'rgba(139,92,246,0.6)' }}
                  transition={{ duration: 0.2 }}
                  className='px-4 py-2 rounded-full bg-white/4 border border-white/10 text-sm text-zinc-400 hover:text-zinc-200 cursor-default transition-colors duration-300'
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={fadeUp} className='mt-12'>
              <motion.a
                href='#contact'
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className='relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-white overflow-hidden group'
              >
                {/* Gradient bg */}
                <div className='absolute inset-0 bg-gradient-to-r from-violet-600 to-violet-500 rounded-2xl' />
                {/* Shine sweep on hover */}
                <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 rounded-2xl' />
                {/* Top edge highlight */}
                <div className='absolute top-0 left-4 right-4 h-px bg-white/30' />

                <span className='relative z-10'>Let's Collaborate</span>
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  className='relative z-10 text-lg'
                >
                  →
                </motion.span>
              </motion.a>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About;