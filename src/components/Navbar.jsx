import { useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { FaMoon, FaSun } from "react-icons/fa";
import { motion } from 'framer-motion'
import Container from './layouts/Container'
import { useTheme } from '../context/ThemeContext'

const links = [
  'About',
  'Skills',
  'Services',
  'Projects',
  'Timeline',
  'Contact'
]

function Navbar() {
  const [open, setOpen] = useState(false)

  const { darkMode, toggleTheme } = useTheme()

  return (
    <nav
      className='fixed top-0 left-0 w-full z-50 bg-white/70 dark:bg-black/40 backdrop-blur-xl border-b border-black/10 dark:border-white/10 transition-all duration-300'
    >
      <Container>
        <div className='h-20 flex items-center justify-between'>
          <a href='#hero' className='text-3xl font-black gradient-text'>
            Liton.dev
          </a>

          <div className='hidden lg:flex items-center gap-8'>
            {
              links.map(link => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className='relative px-3.5 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-all duration-300 after:absolute after:bottom-0.5 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-[#7c6af7] after:rounded-full after:transition-all after:duration-300 hover:after:w-[60%]'
                >
                  {link}
                </a>
              ))
            }
          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={toggleTheme}
              className="
                w-10 h-10
                rounded-[10px]
                border border-gray-200 dark:border-gray-700 shadow-lg
                dark:bg-[#16161f] bg-white
                flex items-center justify-center
                text-gray-400
                hover:text-[#7c6af7]
                hover:border-[#7c6af7]
                hover:rotate-15
                transition-all
                duration-300
              "
            >
              {darkMode ? <FaMoon /> : <FaSun />}
            </button>

          </div>

          <button
            className='lg:hidden text-3xl text-black dark:text-white'
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>

        {
          open && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className='lg:hidden bg-white dark:bg-black border-t border-black/10 dark:border-white/10'
            >
              <div className='flex flex-col p-5 gap-5'>
                {
                  links.map(link => (
                    <a
                      key={link}
                      href={`#${link}`}
                      onClick={() => setOpen(false)}
                      className='capitalize text-zinc-700 dark:text-zinc-300'
                    >
                      {link}
                    </a>
                  ))
                }
              </div>
            </motion.div>
          )
        }
      </Container>
    </nav>
  )
}

export default Navbar;