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

    if (!validate()) return;

    setStatus('submitting');

    setTimeout(() => {
      setStatus('success');

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#06b6d4', '#ffffff']
      });

      setFormState({ name: '', email: '', message: '' });

      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

        {/* LEFT SIDE */}
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Work Together
          </h1>

          <p className="text-xl text-gray-400 mb-12 leading-relaxed">
            Have a project in mind? I'm always open to discussing new projects,
            creative ideas or opportunities.
          </p>

          <div className="space-y-8">
            {[
              {
                icon: Mail,
                title: 'Email',
                value: 'nadeemdanish803@gmail.com',
                color: 'text-blue-400',
                bg: 'bg-blue-500/10'
              },
              {
                icon: MapPin,
                title: 'Location',
                value: 'Lahore, Pakistan',
                color: 'text-purple-400',
                bg: 'bg-purple-500/10'
              },
              {
                icon: Phone,
                title: 'Phone',
                value: '03279979983',
                color: 'text-green-400',
                bg: 'bg-green-500/10'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ x: 10 }}
                className="flex items-start space-x-4 p-4 rounded-xl hover:bg-white/5 transition-colors"
              >
                <div className={`${item.bg} p-3 rounded-lg`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT SIDE FORM */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-[#111] p-8 rounded-2xl border border-white/5 shadow-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* NAME */}
            <div className="relative">
              <input
                type="text"
                placeholder="Name"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white"
              />
            </div>

            {/* EMAIL */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white"
              />
            </div>

            {/* MESSAGE */}
            <div className="relative">
              <textarea
                placeholder="Message"
                rows={4}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white resize-none"
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium"
            >
              Send Message
            </button>

          </form>
        </motion.div>

      </div>
    </div>
  );
}