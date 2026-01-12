import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Heart, Lightbulb, Target, Users, Code2, Palette, Zap, Coffee, Music, Book, Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';
const journey = [{
  year: '2024',
  title: 'Started Web Development Journey',
  description: 'Discovered my passion for creating beautiful web experiences. Learned HTML, CSS, and JavaScript fundamentals.'
}, {
  year: '2025',
  title: 'Specialized in UI/UX',
  description: 'Focused on creating responsive user pages with advanced animations and thoughtful design systems.'
}, {
  year: '2026',
  title: 'Mastered Modern Frontend',
  description: 'Dove deep into React, JavaScript XML, and modern development tools. Built my first production applications.'
}];
const values = [{
  icon: Target,
  title: 'Quality First',
  front: 'Every line of code matters',
  back: 'I believe in writing clean, maintainable code that stands the test of time. Quality over quantity, always.'
}, {
  icon: Lightbulb,
  title: 'Innovation',
  front: 'Pushing boundaries',
  back: 'Staying ahead of the curve with the latest technologies and design trends to deliver cutting-edge solutions.'
}, {
  icon: Users,
  title: 'User-Centric',
  front: 'Users come first',
  back: 'Every decision is made with the end user in mind. Beautiful design means nothing without great usability.'
}, {
  icon: Heart,
  title: 'Continuous Learning',
  front: 'Never stop growing',
  back: 'The tech world evolves rapidly. I dedicate time daily to learning new skills and improving my craft.'
}];
const skills = [{
  category: 'Frontend Development',
  items: [{
    name: 'Html',
    level: 95
  }, {
    name: 'Tailwind CSS',
    level: 90
  }, {
    name: 'JavaScript',
    level: 95
  }, {
    name: 'React.js',
    level: 85
  }]
}, {
  category: 'Design Tools',
  items: [{
    name: 'Figma',
    level: 90
  }, {
    name: 'Framer Motion',
    level: 85
  }, {
    name: 'UI/UX Design',
    level: 90
  }, {
    name: 'Responsive Design',
    level: 95
  }]
}, {
  category: 'Soft Skills',
  items: [{
    name: 'Communication',
    level: 90
  }, {
    name: 'Problem Solving',
    level: 95
  }, {
    name: 'Time Management',
    level: 85
  }, {
    name: 'Collaboration',
    level: 90
  }]
}];
const interests = [{
  icon: Code2,
  name: 'Coding',
  color: 'text-blue-400'
}, {
  icon: Palette,
  name: 'Design',
  color: 'text-purple-400'
}, {
  icon: Coffee,
  name: 'Coffee',
  color: 'text-yellow-400'
}, {
  icon: Music,
  name: 'Music',
  color: 'text-pink-400'
}, {
  icon: Book,
  name: 'Reading',
  color: 'text-green-400'
}, {
  icon: Dumbbell,
  name: 'Fitness',
  color: 'text-red-400'
}];
export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    scrollYProgress
  } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const toggleCard = (index: number) => {
    setFlippedCards(prev => prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]);
  };
  return <div ref={containerRef} className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    {/* Scroll Progress Indicator */}
    <motion.div className="fixed top-16 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 origin-left z-50" style={{
      scaleX: scrollYProgress
    }} />

    {/* Hero Section */}
    <motion.div initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} className="text-center mb-24">
      <motion.div initial={{
        scale: 0
      }} animate={{
        scale: 1
      }} transition={{
        type: 'spring',
        stiffness: 200,
        damping: 15
      }} className="w-32 h-32 mx-auto mb-8 rounded-full p-1 bg-gradient-to-tr from-blue-500 to-cyan-400">
        <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center">
          <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500">
            QA
          </span>
        </div>
      </motion.div>

      <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
        About{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
          Me
        </span>
      </h1>
      <p className="text-xl text-gray-400 max-w-2xl mx-auto">
        Frontend Developer & Creative Problem Solver
      </p>
    </motion.div>

    {/* Bio Section */}
    <motion.div initial={{
      opacity: 0,
      y: 40
    }} whileInView={{
      opacity: 1,
      y: 0
    }} viewport={{
      once: true
    }} className="max-w-3xl mx-auto mb-32">
      <div className="bg-[#111] border border-white/5 rounded-2xl p-8 md:p-12">
        <h2 className="text-3xl font-bold text-white mb-6">My Story</h2>
        <div className="space-y-4 text-gray-400 leading-relaxed">
          <p>
            Hi! I'm Qalbe Abbas, a passionate frontend developer who loves
            bringing ideas to life through code and design. My journey into
            web development started with a curiosity about how websites work,
            and it quickly became an obsession.
          </p>
          <p>
            I specialize in creating modern, responsive web applications using
            React, TypeScript, and the latest frontend technologies. What sets
            me apart is my focus on the details—smooth animations, intuitive
            interactions, and pixel-perfect designs that make users say "wow."
          </p>
          <p>
            When I'm not coding, you'll find me exploring new design trends,
            contributing to open-source projects, or enjoying a good cup of
            coffee while brainstorming the next big idea. I believe that great
            software is built at the intersection of functionality and beauty.
          </p>
        </div>
      </div>
    </motion.div>

    {/* Journey Timeline */}
    <motion.div initial={{
      opacity: 0
    }} whileInView={{
      opacity: 1
    }} viewport={{
      once: true
    }} className="mb-32">
      <h2 className="text-3xl font-bold text-white text-center mb-16">
        My Journey
      </h2>
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-500 to-transparent"></div>

        <div className="space-y-12">
          {journey.map((milestone, index) => <motion.div key={index} initial={{
            opacity: 0,
            x: index % 2 === 0 ? -50 : 50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.2
          }} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
            <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'} pl-16 md:pl-0`}>
              <div className="bg-[#111] border border-white/5 rounded-xl p-6 hover:border-blue-500/30 transition-colors">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-blue-400" />
                  <span className="text-blue-400 font-semibold">
                    {milestone.year}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {milestone.title}
                </h3>
                <p className="text-gray-400">{milestone.description}</p>
              </div>
            </div>

            {/* Timeline Dot */}
            <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-[#0a0a0a] transform -translate-x-1/2"></div>
          </motion.div>)}
        </div>
      </div>
    </motion.div>

    {/* Core Values */}
    <motion.div initial={{
      opacity: 0
    }} whileInView={{
      opacity: 1
    }} viewport={{
      once: true
    }} className="mb-32">
      <h2 className="text-3xl font-bold text-white text-center mb-16">
        Core Values
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map((value, index) => <motion.div key={index} className="relative h-64 cursor-pointer perspective-1000" onClick={() => toggleCard(index)} whileHover={{
          scale: 1.05
        }}>
          <motion.div className="relative w-full h-full" animate={{
            rotateY: flippedCards.includes(index) ? 180 : 0
          }} transition={{
            duration: 0.6
          }} style={{
            transformStyle: 'preserve-3d'
          }}>
            {/* Front */}
            <div className="absolute inset-0 bg-[#111] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center" style={{
              backfaceVisibility: 'hidden'
            }}>
              <value.icon className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                {value.title}
              </h3>
              <p className="text-gray-400 text-sm">{value.front}</p>
              <p className="text-xs text-gray-500 mt-4">
                Click to learn more
              </p>
            </div>

            {/* Back */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-6 flex items-center justify-center text-center" style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}>
              <p className="text-white">{value.back}</p>
            </div>
          </motion.div>
        </motion.div>)}
      </div>
    </motion.div>

    {/* Skills Breakdown */}
    <motion.div initial={{
      opacity: 0
    }} whileInView={{
      opacity: 1
    }} viewport={{
      once: true
    }} className="mb-32">
      <h2 className="text-3xl font-bold text-white text-center mb-16">
        Skills & Expertise
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {skills.map((category, catIndex) => <motion.div key={catIndex} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: catIndex * 0.1
        }} className="bg-[#111] border border-white/5 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">
            {category.category}
          </h3>
          <div className="space-y-4">
            {category.items.map((skill, skillIndex) => <div key={skillIndex}>
              <div className="flex justify-between mb-2">
                <span className="text-gray-300 text-sm">
                  {skill.name}
                </span>
                <span className="text-blue-400 text-sm font-semibold">
                  {skill.level}%
                </span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" initial={{
                  width: 0
                }} whileInView={{
                  width: `${skill.level}%`
                }} viewport={{
                  once: true
                }} transition={{
                  duration: 1,
                  delay: skillIndex * 0.1
                }} />
              </div>
            </div>)}
          </div>
        </motion.div>)}
      </div>
    </motion.div>

    {/* Personal Interests */}
    <motion.div initial={{
      opacity: 0
    }} whileInView={{
      opacity: 1
    }} viewport={{
      once: true
    }} className="mb-32">
      <h2 className="text-3xl font-bold text-white text-center mb-4">
        When I'm Not Coding
      </h2>
      <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
        Life is about balance. Here are some things I enjoy outside of
        development.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {interests.map((interest, index) => <motion.div key={index} initial={{
          opacity: 0,
          scale: 0
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }} transition={{
          delay: index * 0.1
        }} whileHover={{
          scale: 1.1,
          rotate: 5
        }} className="bg-[#111] border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-white/10 transition-colors">
          <interest.icon className={`w-8 h-8 ${interest.color} mb-3`} />
          <span className="text-white text-sm font-medium">
            {interest.name}
          </span>
        </motion.div>)}
      </div>
    </motion.div>

    {/* CTA Section */}
    <motion.div initial={{
      opacity: 0,
      y: 40
    }} whileInView={{
      opacity: 1,
      y: 0
    }} viewport={{
      once: true
    }} className="text-center bg-gradient-to-r from-blue-600/10 to-cyan-600/10 border border-blue-500/20 rounded-2xl p-12">
      <h2 className="text-3xl font-bold text-white mb-4">
        Let's Work Together
      </h2>
      <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
        Have a project in mind? I'm always excited to collaborate on new ideas
        and bring visions to life.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/contact">
          <motion.button whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full transition-all shadow-lg shadow-blue-900/20">
            Get In Touch
          </motion.button>
        </Link>
        <motion.a href="#" whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-medium rounded-full transition-all">
          Download Resume
        </motion.a>
      </div>
    </motion.div>
  </div>;
}