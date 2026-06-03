import { PROJECTS } from '../data/data'
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

function Projects() {
  return (
    <section id='projects' className='section relative overflow-hidden bg-[#0B1120]'>

      {/* Ambient orbs */}
      <div className='absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none' />
      <div className='absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/8 blur-[130px] rounded-full pointer-events-none' />

      <div className='container-custom relative z-10'>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className='mb-16'
        >
          <p className='text-violet-400 uppercase tracking-[4px] text-sm font-semibold mb-4'>
            Portfolio
          </p>
          <h2 className='text-5xl font-black'>
            Featured{' '}
            <span className='bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent'>
              Projects
            </span>
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-60px' }}
          className='grid lg:grid-cols-2 gap-6'
        >
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className='relative group rounded-[32px] border border-white/8 bg-white/4 backdrop-blur-xl overflow-hidden'
            >
              {/* Hover border glow */}
              <div className='absolute -inset-px rounded-[32px] border border-violet-500/0 group-hover:border-violet-500/30 transition-all duration-500 pointer-events-none z-10' />

              {/* Top shine */}
              <div className='absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-10' />

              {/* Hover card glow */}
              <div className='absolute inset-0 bg-gradient-to-br from-violet-600/6 to-cyan-400/4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none' />

              {/* ── Image area ── */}
              <div
                style={{ background: project.bg }}
                className='h-64 flex items-center justify-center text-8xl relative overflow-hidden'
              >
                {/* Light leak top-left */}
                <div
                  className='absolute -top-10 -left-10 w-48 h-48 rounded-full opacity-50 blur-3xl'
                  style={{ background: 'rgba(255,255,255,0.2)' }}
                />
                {/* Shadow bottom-right */}
                <div
                  className='absolute -bottom-6 -right-6 w-40 h-40 rounded-full opacity-50 blur-2xl'
                  style={{ background: 'rgba(0,0,0,0.4)' }}
                />
                {/* Bottom fade into card */}
                <div className='absolute inset-0 bg-gradient-to-t from-[#0B1120]/60 via-transparent to-transparent' />
                <div className='absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-black/20' />

                <motion.span
                  whileHover={{ scale: 1.2, rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                  className='relative z-10 drop-shadow-2xl'
                >
                  {project.emoji}
                </motion.span>
              </div>

              {/* ── Content ── */}
              <div className='p-7 relative z-10'>

                {/* Label + Stars */}
                <div className='flex items-center justify-between mb-5'>
                  <span className='text-xs px-4 py-1.5 rounded-full bg-violet-500/15 border border-violet-500/20 text-violet-400 tracking-wide font-medium'>
                    {project.label}
                  </span>
                  <span className='text-zinc-500 text-sm'>
                    {project.stars}
                  </span>
                </div>

                {/* Title */}
                <h3 className='text-2xl font-bold mb-3 text-white/90 tracking-tight'>
                  {project.title}
                </h3>

                {/* Desc */}
                <p className='text-zinc-400 leading-7 mb-6 text-[15px]'>
                  {project.desc}
                </p>

                {/* Stack tags */}
                <div className='flex flex-wrap gap-2 mb-8'>
                  {project.stack.map((tech, idx) => (
                    <span
                      key={idx}
                      className='px-3 py-1.5 rounded-full text-xs bg-white/5 border border-white/8 text-zinc-400 hover:border-violet-500/40 hover:text-zinc-200 transition-colors duration-300'
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <div className='h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6' />

                {/* Buttons */}
                <div className='flex gap-3'>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className='relative flex-1 py-3 rounded-xl font-semibold text-sm text-white overflow-hidden group/btn'
                  >
                    <div className='absolute inset-0 bg-gradient-to-r from-violet-600 to-violet-500 rounded-xl' />
                    <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 rounded-xl' />
                    <div className='absolute top-0 left-4 right-4 h-px bg-white/30' />
                    <span className='relative z-10'>Live Demo</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.04, borderColor: 'rgba(139,92,246,0.5)' }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className='flex-1 py-3 rounded-xl border border-white/10 text-sm font-semibold text-zinc-300 hover:text-white transition-colors duration-300'
                  >
                    GitHub
                  </motion.button>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}

export default Projects;