import React, { useEffect, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Twitter,
  Code2,
  Layout,
  FileCode,
  Terminal,
  Figma,
  ExternalLink,
  Layers,
  Globe,
} from 'lucide-react'
import profilePic from '../images/Me.png';
import { Link } from 'react-router-dom';
import htmlImg from '../images/icons8-html-96.png';
import jsImg from '../images/icons8-js-96.png';
import reactImg from '../images/icons8-react-96.png';
import tailwindImg from '../images/icons8-tailwindcss-96.png';
import bootstrapImg from '../images/icons8-bootstrap-96.png';
import jqueryImg from '../images/icons8-jquery-96.png';
import githubImg from '../images/icons8-github-logo-96.png';
import karigarImg from '../images/karigar.png';
import presenceImg from '../images/presence.png';
import dojoTestImg from '../images/dojotest.png';
import zakatImg from '../images/zakat.png';
import desiCookingImg from '../images/desicooking.png';
import voiceToTextImg from '../images/voice-to-text.png';


function useTypewriter(
  texts: string[],
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
) {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  useEffect(() => {
    const currentText = texts[currentIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          // Typing
          if (displayText.length < currentText.length) {
            setDisplayText(currentText.slice(0, displayText.length + 1))
          } else {
            // Finished typing, pause then start deleting
            setTimeout(() => setIsDeleting(true), pauseDuration)
          }
        } else {
          // Deleting
          if (displayText.length > 0) {
            setDisplayText(currentText.slice(0, displayText.length - 1))
          } else {
            // Finished deleting, move to next text
            setIsDeleting(false)
            setCurrentIndex((prev) => (prev + 1) % texts.length)
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed,
    )
    return () => clearTimeout(timeout)
  }, [
    displayText,
    isDeleting,
    currentIndex,
    texts,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ])
  return displayText
}
// Animation Variants
const container = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}
const item = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 50,
    },
  },
}
const fadeInUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}
// Data
const technologies = [
  { name: 'HTML', image: htmlImg },
  { name: 'JavaScript', image: jsImg },
  { name: 'React', image: reactImg },
  { name: 'Tailwind CSS', image: tailwindImg },
  { name: 'Bootstrap', image: bootstrapImg },
  { name: 'jQuery', image: jqueryImg },
  { name: 'GitHub', image: githubImg },
]

const projects = [
  {
    title: 'Dojo Karigar (Service Booking Platform)',
    description:
      'A service booking platform connecting users with skilled professionals for on-demand services. Integrated Google Maps and secure Google Sign-In for a smooth user experience.',
    tags: ['React', 'Google Maps', 'Auth'],
    link: 'https://dojo-karigar.netlify.app/',
    image: karigarImg,
  },
  {
    title: 'Dojo Presence (Attendance Management System)',
    description:
      'A web-based attendance management system for institutes and organizations. Features Google Sign-In with role-based access and a clean tracking dashboard.',
    tags: ['React', 'Auth', 'Dashboard'],
    link: 'https://dojo-presence.netlify.app/',
    image: presenceImg,
  },
  {
    title: 'Dojo Test (Online Test Management System)',
    description:
      'An online test management system for creating and conducting digital exams. Supports automated evaluation and real-time result tracking.',
    tags: ['JavaScript', 'Jquery(Plugins)', 'Tailwind CSS'],
    link: 'https://dojotest.netlify.app/',
    image: dojoTestImg,
  },
  {
    title: 'Voice to Text Converter',
    description:
      'A speech-to-text web app that converts real-time voice input into written text. Built using the Web Speech API with a clean, responsive interface.',
    tags: ['JavaScript', 'Web Speech API', 'Speech Recognition'],
    link: 'https://voice-to-text-convertor.netlify.app/',
    image: voiceToTextImg,
  },
  {
    title: 'Zakat & Fitr Calculator',
    description:
      'An Islamic calculator to accurately compute Zakat and Fitr based on user inputs. Simple, fast, and easy-to-use interface for daily use.',
    tags: ['JavaScript', 'Calculator', 'Islamic Site'],
    link: 'https://zakat-fitr.netlify.app/',
    image: zakatImg,
  },
  {
    title: 'Desi Cooking (Recipe Platform)',
    description:
      'A recipe platform featuring traditional desi dishes and food ideas. Browse step-by-step recipes with a clean and engaging UI.',
    tags: ['HTML', 'BOOTSTRAP', 'UI'],
    link: 'https://dev-desi-cooking.netlify.app/',
    image: desiCookingImg,
  },
]

export function Profile() {
  const [isPaused, setIsPaused] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, {
    stiffness: 150,
    damping: 15,
  })
  const springY = useSpring(mouseY, {
    stiffness: 150,
    damping: 15,
  })
  const orb1X = useTransform(
    springX,
    [0, typeof window !== 'undefined' ? window.innerWidth : 1920],
    [-20, 20],
  )
  const orb1Y = useTransform(
    springY,
    [0, typeof window !== 'undefined' ? window.innerHeight : 1080],
    [-20, 20],
  )
  const orb2X = useTransform(
    springX,
    [0, typeof window !== 'undefined' ? window.innerWidth : 1920],
    [20, -20],
  )
  const orb2Y = useTransform(
    springY,
    [0, typeof window !== 'undefined' ? window.innerHeight : 1080],
    [20, -20],
  )

  const typewriterText = useTypewriter(
    [
      "Hi, I'm Danish Nadeem !",
      'Frontend Developer..!',
    ],
    120,
    80,
    2000,
  )
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden font-poppins">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <motion.div
          style={{
            x: orb1X,
            y: orb1Y,
          }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]"
        />
        <motion.div
          style={{
            x: orb2X,
            y: orb2Y,
          }}
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]"
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32"
      >
        <div className="space-y-8 order-2 lg:order-1">
          <motion.div variants={item}>
            <div className="inline-flex items-center px-3 py-1 mb-6 text-xs font-semibold tracking-wider text-cyan-400 uppercase bg-cyan-950/30 rounded-full border border-cyan-900/50">
              <span className="w-2 h-2 mr-2 bg-green-600 rounded-full animate-pulse"></span>
              Available for hire
            </div>

            {/* Typewriter Effect */}
            <div className="mb-6">
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold font-display tracking-tight leading-tight">
                <span className="gradient-text">
                  {typewriterText}
                  <span className="typewriter-cursor"></span>
                </span>
              </h1>
            </div>

            <p className="text-xl text-gray-400 max-w-lg leading-relaxed font-body">
              I’m a Frontend Web Developer who builds clean, responsive, and
              user-friendly web pages using modern technologies.
              I craft beautiful and high-performance interfaces with Html
              ,Tailwind CSS, React and smooth animations.
            </p>

          </motion.div>

          <motion.div variants={item} className="flex flex-wrap gap-4">
            <Link to="/contact">
              <motion.button
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full transition-all flex items-center group shadow-lg shadow-blue-900/20 font-body"
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
              >
                Let's Work Together
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link to="/services">
              <motion.button
                className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-medium rounded-full transition-all backdrop-blur-sm font-body"
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
              >
                View Services
              </motion.button>
            </Link>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-6 pt-4">
            {[
              {
                icon: Github,
                href: 'https://github.com/Qalbeabbas-12',
              },
              {
                icon: Linkedin,
                href: 'https://www.linkedin.com/in/qalbe-abbas-950787391',
              },

              {
                icon: Mail,
                href: 'mailto:qalb.abbas2399@gmail.com',
              },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                className="text-gray-400 hover:text-white transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{
                  scale: 1.2,
                  y: -2,
                }}
                whileTap={{
                  scale: 0.9,
                }}
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="order-1 lg:order-2 flex justify-center lg:justify-end perspective-1000"
        >
          <motion.div
            className="relative w-64 h-64 sm:w-80 sm:h-80"
            whileHover={{
              rotateY: 15,
              rotateX: 15,
              scale: 1.05,
              transition: {
                duration: 0.3,
              },
            }}
            style={{
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
            <div className="relative w-full h-full rounded-full p-1 bg-gradient-to-tr from-blue-500 to-cyan-400 shadow-2xl">
              <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent"></div>
                <span className="relative z-10 w-full h-full flex items-center justify-center">
                  <img
                    src={profilePic}
                    alt="Qalbe Abbas"
                    className="w-full h-full object-cover rounded-full ring-2 ring-cyan-400/40"
                  />
                </span>
              </div>
            </div>
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -top-4 -right-4 bg-[#1a1a1a] p-3 rounded-xl border border-white/10 shadow-xl"
            >
              <Code2 className="w-6 h-6 text-blue-400" />
            </motion.div>
            <motion.div
              animate={{
                y: [0, 10, 0],
                rotate: [0, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1,
              }}
              className="absolute bottom-4 -left-4 bg-[#1a1a1a] p-3 rounded-xl border border-white/10 shadow-xl"
            >
              <Layout className="w-6 h-6 text-purple-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Technologies Carousel */}
      <motion.div
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        viewport={{
          once: true,
        }}
        className="mb-32"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <h2 className="text-2xl font-bold text-white text-center mb-12 font-display">
          Technologies I Work With
        </h2>
        <div className="relative w-full overflow-hidden mask-gradient">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10"></div>

          <div className="flex">
            <motion.div
              animate={{
                x: isPaused ? undefined : ['0%', '-50%'],
              }}
              transition={{
                duration: 20,
                ease: 'linear',
                repeat: Infinity,
              }}
              className="flex gap-12 whitespace-nowrap py-4"
            >
              {[...technologies, ...technologies].map((tech, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col items-center gap-3 group min-w-[100px]"
                  whileHover={{
                    scale: 1.1,
                    y: -5,
                  }}
                >
                  <div className="w-16 h-16 bg-[#111] rounded-2xl flex items-center justify-center border border-white/5 group-hover:border-blue-500/50 group-hover:bg-blue-500/10 transition-all duration-300">
                    <img
                      src={tech.image}
                      alt={tech.name}
                      className="w-8 h-8 object-contain opacity-80 group-hover:opacity-100 transition-all cursor-pointer"
                    />

                  </div>
                  <span className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors font-body">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Projects Section */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{
          once: true,
          margin: '-100px',
        }}
        variants={{
          hidden: {
            opacity: 0,
          },
          show: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
        className="mb-16"
      >
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
              Featured Projects
            </h2>
            <p className="text-gray-400 max-w-xl font-body">
              A selection of my recent work, featuring modern frontend
              architectures and seamless user experiences.
            </p>
          </div>
          <Link
            to="/services"
            className="hidden md:flex items-center text-blue-400 hover:text-blue-300 transition-colors font-body"
          >
            View all services <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 40,
                  rotate: -5,
                },
                show: {
                  opacity: 1,
                  y: 0,
                  rotate: 0,
                  transition: {
                    duration: 0.6,
                    ease: 'easeOut',
                  },
                },
              }}
              whileHover={{
                y: -8,
                transition: {
                  duration: 0.2,
                },
              }}
              className="group bg-[#111] rounded-2xl border border-white/5 overflow-hidden hover:border-white/10 transition-all hover:shadow-2xl hover:shadow-blue-900/10"
            >
              <div className="h-48 relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 backdrop-blur-sm">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <motion.button
                      className="p-2 bg-white rounded-full text-black"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title="Live Demo"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.button>
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors font-display">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4 font-body leading-relaxed whitespace-pre-line text-justify">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 text-xs font-medium text-blue-300 bg-blue-900/20 rounded-md border border-blue-900/30 font-body"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link
            to="/services"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors font-body"
          >
            View all services <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
