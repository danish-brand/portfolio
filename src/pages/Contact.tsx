import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Mail, MapPin, Phone, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = 'Name is required';
    if (!formState.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formState.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
  
      return;
    }
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: {
          y: 0.6
        },
        colors: ['#3b82f6', '#06b6d4', '#ffffff']
      });
      setFormState({
        name: '',
        email: '',
        message: ''
      });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };
  return <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        <motion.div initial={{
        opacity: 0,
        x: -50
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.5
      }}>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Work Together
          </h1>
          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            Have a project in mind? I'm always open to discussing new projects,
            creative ideas or opportunities to be part of your visions.
          </p>

          <div className="space-y-8 ">
            {[{
            icon: Mail,
            title: 'Email',
            value: 'qalbe.abbas2399@gmail.com',
            color: 'text-blue-400',
            bg: 'bg-blue-500/10'
          }, {
            icon: MapPin,
            title: 'Location',
            value: 'Lahore , Pakistan',
            color: 'text-purple-400',
            bg: 'bg-purple-500/10'
          }, {
            icon: Phone,
            title: 'Phone',
            value: '+92 322 4994273',
            color: 'text-green-400',
            bg: 'bg-green-500/10'
          }].map((item, index) => <motion.div key={index} whileHover={{
            x: 10
          }} className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/5 transition-colors cursor-default">
                <div className={`${item.bg} p-3 rounded-lg`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">{item.value}</p>
                </div>
              </motion.div>)}
          </div>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        x: 50
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.5,
        delay: 0.2
      }} className="bg-[#111] p-8 rounded-2xl border border-white/5 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <motion.label htmlFor="name" className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === 'name' || formState.name ? '-top-2.5 text-xs bg-[#111] px-1 text-blue-400' : 'top-3.5 text-gray-400'}`}>
                Name
              </motion.label>
              <input type="text" id="name" value={formState.name} onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)} onChange={e => setFormState({
              ...formState,
              name: e.target.value
            })} className={`w-full bg-[#1a1a1a] border rounded-lg px-4 py-3 text-white focus:outline-none transition-all ${errors.name ? 'border-red-500' : focusedField === 'name' ? 'border-blue-500 shadow-[0_0_0_1px_rgba(59,130,246,0.5)]' : 'border-white/10'}`} />
              <AnimatePresence>
                {errors.name && <motion.p initial={{
                opacity: 0,
                y: -10
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0,
                y: -10
              }} className="mt-1 text-sm text-red-500 flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1" /> {errors.name}
                  </motion.p>}
              </AnimatePresence>
            </div>

            <div className="relative">
              <motion.label htmlFor="email" className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === 'email' || formState.email ? '-top-2.5 text-xs bg-[#111] px-1 text-blue-400' : 'top-3.5 text-gray-400'}`}>
                Email
              </motion.label>
              <input type="email" id="email" value={formState.email} onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)} onChange={e => setFormState({
              ...formState,
              email: e.target.value
            })} className={`w-full bg-[#1a1a1a] border rounded-lg px-4 py-3 text-white focus:outline-none transition-all ${errors.email ? 'border-red-500' : focusedField === 'email' ? 'border-blue-500 shadow-[0_0_0_1px_rgba(59,130,246,0.5)]' : 'border-white/10'}`} />
              <AnimatePresence>
                {errors.email && <motion.p initial={{
                opacity: 0,
                y: -10
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0,
                y: -10
              }} className="mt-1 text-sm text-red-500 flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1" /> {errors.email}
                  </motion.p>}
              </AnimatePresence>
            </div>

            <div className="relative">
              <motion.label htmlFor="message" className={`absolute left-4 transition-all duration-200 pointer-events-none ${focusedField === 'message' || formState.message ? '-top-2.5 text-xs bg-[#111] px-1 text-blue-400' : 'top-3.5 text-gray-400'}`}>
                Message
              </motion.label>
              <textarea id="message" rows={4} value={formState.message} onFocus={() => setFocusedField('message')} onBlur={() => setFocusedField(null)} onChange={e => setFormState({
              ...formState,
              message: e.target.value
            })} className={`w-full bg-[#1a1a1a] border rounded-lg px-4 py-3 text-white focus:outline-none transition-all resize-none ${errors.message ? 'border-red-500' : focusedField === 'message' ? 'border-blue-500 shadow-[0_0_0_1px_rgba(59,130,246,0.5)]' : 'border-white/10'}`} />
              <AnimatePresence>
                {errors.message && <motion.p initial={{
                opacity: 0,
                y: -10
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0,
                y: -10
              }} className="mt-1 text-sm text-red-500 flex items-center">
                    <AlertCircle className="w-3 h-3 mr-1" /> {errors.message}
                  </motion.p>}
              </AnimatePresence>
            </div>

            <motion.button type="submit" disabled={status === 'submitting' || status === 'success'} whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} className={`w-full py-4 rounded-lg font-medium text-white flex items-center justify-center transition-all ${status === 'success' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'} disabled:opacity-70 disabled:cursor-not-allowed shadow-lg shadow-blue-900/20`}>
              {status === 'submitting' ? <Loader2 className="w-6 h-6 animate-spin" /> : status === 'success' ? <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Message Sent!
                </> : <>
                  Send Message
                  <Send className="w-4 h-4 ml-2" />
                </>}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>;
}