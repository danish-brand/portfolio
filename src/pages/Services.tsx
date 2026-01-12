import React, { Children } from 'react';
import { motion } from 'framer-motion';
import { Palette, Globe, Code, Zap } from 'lucide-react';
const services = [{
  icon: Globe,
  title: 'Web Development',
  description: 'Building fast, responsive, and scalable websites using modern technologies like React, Next.js, and Node.js.',
  details: 'Full-stack solutions with performance optimization, SEO best practices, and secure architecture.',
  color: 'text-blue-400',
  bg: 'bg-blue-400/10'
}, {
  icon: Palette,
  title: 'UI/UX Design',
  description: 'Creating intuitive and visually stunning user interfaces that provide seamless user experiences across all devices.',
  details: 'User research, wireframing, prototyping, and high-fidelity designs using Figma and modern design principles.',
  color: 'text-purple-400',
  bg: 'bg-purple-400/10'
}, 
{
  icon: Code,
  title: 'API & Social Integration',
  description: 'Google Sign-In (OAuth 2.0), social authentication, REST APIs, secure access tokens, and third-party integrations.',
  details: 'Google Sign-In (OAuth 2.0), social authentication, REST APIs, secure access tokens, and third-party integrations.',
  color: 'text-yellow-400',
  bg: 'bg-yellow-400/10'
}
,
{
  icon: Zap,
  title: 'Performance & Optimization',
  description: 'Building fast, efficient, and highly optimized applications focused on smooth user experience.',
  details: 'Code optimization, lazy loading, state management, caching strategies, and performance profiling.',
  color: 'text-pink-400',
  bg: 'bg-pink-400/10'
}
];
const container = {
  hidden: {
    opacity: 0
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};
const item = {
  hidden: {
    opacity: 0,
    y: 30,
    rotateX: -10
  },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      type: 'spring',
      stiffness: 50,
      damping: 15
    }
  }
};
export function Services() {
  return <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.h1 initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6,
        ease: 'easeOut'
      }} className="text-4xl md:text-5xl font-bold text-white mb-4">
          My Services
        </motion.h1>
        <motion.p initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 0.2,
        duration: 0.6
      }} className="text-xl text-gray-400 max-w-2xl mx-auto">
          Specialized frontend solutions tailored to your business needs. I
          bring your ideas to life with pixel-perfect precision.
        </motion.p>
      </div>

      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto perspective-1000">
        {services.map((service, index) => <div key={index} className="group h-[300px] perspective-1000 cursor-pointer">
            <motion.div variants={item} className="relative w-full h-full transition-all duration-500 transform-style-3d group-hover:rotate-y-180">
              <div className="absolute inset-0 backface-hidden bg-[#111] border border-white/5 rounded-2xl p-8 hover:border-white/10 hover:bg-[#161616] transition-colors overflow-hidden">
                <div className={`absolute top-0 right-0 p-32 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${service.bg.replace('/10', '')}`}></div>

                <motion.div animate={{
              y: [0, -5, 0]
            }} transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.5
            }} className={`w-14 h-14 rounded-xl ${service.bg} flex items-center justify-center mb-6`}>
                  <service.icon className={`w-7 h-7 ${service.color}`} />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  {service.description}
                </p>
                <div className="absolute bottom-8 right-8 text-sm text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  Click for details
                </div>
              </div>

              {/* Back Side */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-[#1a1a1a] to-[#111] border border-blue-500/30 rounded-2xl p-8 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {service.details}
                </p>
                <button className="mt-6 px-4 py-2 bg-blue-600/20 text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-600 hover:text-white transition-colors">
                  Learn More
                </button>
              </div>
            </motion.div>
          </div>)}
      </motion.div>
    </div>;
}