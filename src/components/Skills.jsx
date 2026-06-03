import { useState } from 'react'
import { SKILLS } from '../data/data'
import { motion, AnimatePresence } from 'framer-motion'

const TABS = ['all', 'frontend', 'backend', 'database', 'tools']

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.95,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
}

function Skills() {
  const [filter, setFilter] = useState('all')

  const filteredSkills =
    filter === 'all'
      ? SKILLS
      : SKILLS.filter(skill => skill.category === filter)

  return (
    <section id='skills' className='section relative overflow-hidden bg-[#0B1120]'>

      {/* Ambient orbs */}
      <div className='absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none' />
      <div className='absolute bottom-0 left-10 w-[350px] h-[350px] bg-cyan-500/8 blur-[120px] rounded-full pointer-events-none' />

      <div className='container-custom relative z-10'>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className='mb-12'
        >
          <p className='text-violet-400 uppercase tracking-[4px] text-sm font-semibold mb-4'>
            Expertise
          </p>
          <h2 className='text-5xl font-black'>
            My{' '}
            <span className='bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent'>
              Skills
            </span>
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className='flex flex-wrap gap-3 mb-14'
        >
          {TABS.map(tab => (
            <motion.button
              key={tab}
              onClick={() => setFilter(tab)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className={`relative px-6 py-2.5 rounded-full border text-sm font-medium capitalize transition-colors duration-300 overflow-hidden ${
                filter === tab
                  ? 'bg-violet-600 border-violet-600 text-white'
                  : 'border-white/10 bg-white/4 text-zinc-400 hover:text-white hover:border-violet-500/50'
              }`}
            >
              {filter === tab && (
                <motion.div
                  layoutId='activeTab'
                  className='absolute inset-0 bg-violet-600 rounded-full -z-10'
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              {tab}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <AnimatePresence mode='wait'>
          <motion.div
            key={filter}
            variants={containerVariants}
            initial='hidden'
            animate='visible'
            exit='hidden'
            className='grid sm:grid-cols-2 lg:grid-cols-4 gap-5'
          >
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={`${skill.name}-${index}`}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className='relative group rounded-3xl p-6 border border-white/8 bg-white/4 backdrop-blur-xl overflow-hidden cursor-default'
              >
                {/* Top shine line */}
                <div className='absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent' />

                {/* Hover glow overlay */}
                <div className='absolute inset-0 bg-gradient-to-br from-violet-600/8 to-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl' />

                {/* Hover border glow */}
                <div className='absolute -inset-px rounded-3xl border border-violet-500/0 group-hover:border-violet-500/30 transition-all duration-500' />

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                  className='text-5xl mb-5 relative z-10 inline-block'
                >
                  {skill.icon}
                </motion.div>

                {/* Name */}
                <h3 className='font-bold text-lg mb-5 text-white/90 relative z-10 tracking-tight'>
                  {skill.name}
                </h3>

                {/* Progress bar */}
                <div className='relative z-10'>
                  <div className='w-full h-1.5 rounded-full bg-white/8 overflow-hidden'>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.2,
                        delay: index * 0.05 + 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className='h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 relative'
                    >
                      {/* Shimmer on bar */}
                      <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse rounded-full' />
                    </motion.div>
                  </div>

                  {/* Level label */}
                  <div className='flex items-center justify-between mt-3'>
                    <span className='text-xs text-zinc-500 capitalize tracking-wide'>
                      {skill.category}
                    </span>
                    <motion.span
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 + 0.8 }}
                      className='text-sm font-semibold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent'
                    >
                      {skill.level}%
                    </motion.span>
                  </div>
                </div>

              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}

export default Skills