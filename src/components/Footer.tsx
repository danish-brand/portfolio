import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
const footerLinks = {
  quickLinks: [{
    name: 'Profile',
    path: '/'
  }, {
    name: 'About',
    path: '/about'
  }, {
    name: 'Services',
    path: '/services'
  }, {
    name: 'Contact',
    path: '/contact'
  }],
  services: ['Web Development', 'UI/UX Design', 'API Integration', 'SEO Optimization']
};
const socialLinks = [{
  icon: Github,
  href: '#',
  label: 'GitHub'
}, {
  icon: Linkedin,
  href: '#',
  label: 'LinkedIn'
}, {
  icon: Twitter,
  href: '#',
  label: 'Twitter'
}, {
  icon: Mail,
  href: 'mailto:hello@qalbeabbas.dev',
  label: 'Email'
}];
export function Footer() {
  return <footer className="bg-[#0a0a0a] border-t border-white/5 mt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-tr from-blue-600 to-cyan-500 p-1.5 rounded-lg">
                <Terminal className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-xl">Qalbe Abbas</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Frontend Developer crafting beautiful, performant web experiences
              with modern technologies and thoughtful design.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map(link => <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm group inline-flex items-center">
                    <span className="group-hover:translate-x-1 transition-transform">
                      {link.name}
                    </span>
                  </Link>
                </li>)}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map(service => <li key={service}>
                  <span className="text-gray-400 text-sm">{service}</span>
                </li>)}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4 mb-4">
              {socialLinks.map(social => <motion.a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" whileHover={{
              scale: 1.1,
              y: -2
            }} whileTap={{
              scale: 0.95
            }} aria-label={social.label}>
                  <social.icon className="w-5 h-5" />
                </motion.a>)}
            </div>
            <p className="text-gray-400 text-sm">qalbe.abbas2399@gmail.com</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Qalbe Abbas. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm">
              Built with React, TypeScript & Framer Motion
            </p>
          </div>
        </div>
      </div>
    </footer>;
}