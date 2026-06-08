import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import type { IconType } from 'react-icons';
import SectionHeader from '../components/SectionHeader';
import { personal } from '../data/portfolioData';

type AnyIcon = React.ElementType | IconType;

const contactInfo: { icon: AnyIcon; label: string; value: string; href: string; color: string }[] = [
  { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}`, color: 'blue' },
  { icon: Phone, label: 'Mobile', value: personal.phone, href: `tel:+63${personal.phone.slice(1)}`, color: 'purple' },
  { icon: FaGithub, label: 'GitHub', value: 'ypauljake-dev', href: personal.github, color: 'cyan' },
  { icon: FaLinkedin, label: 'LinkedIn', value: 'paul-jake-yuson', href: personal.linkedin, color: 'blue' },
  { icon: FaFacebook, label: 'Facebook', value: 'pauljake.yuson.2024', href: personal.facebook, color: 'purple' },
];

const colorMap: Record<string, { border: string; icon: string; bg: string }> = {
  blue: { border: 'border-blue-500/20 hover:border-blue-400/40', icon: 'text-blue-400', bg: 'bg-blue-500/10' },
  purple: { border: 'border-purple-500/20 hover:border-purple-400/40', icon: 'text-purple-400', bg: 'bg-purple-500/10' },
  cyan: { border: 'border-cyan-500/20 hover:border-cyan-400/40', icon: 'text-cyan-400', bg: 'bg-cyan-500/10' },
};

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email';
    if (!form.subject.trim()) newErrors.subject = 'Subject is required';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    else if (form.message.trim().length < 20) newErrors.message = 'Message must be at least 20 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 1800));
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  const inputClass = (field: keyof FormState) =>
    `w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm text-slate-700 placeholder-slate-400
     outline-none transition-all duration-200 focus:ring-1 focus:bg-white
     ${errors[field]
      ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20'
      : 'border-slate-200 focus:border-blue-500 focus:ring-blue-500/20 hover:border-slate-300'}`;

  return (
    <section id="contact" className="relative pt-8 pb-16 md:pt-10 md:pb-20 bg-slate-50 overflow-hidden">
      <div className="bg-blob w-96 h-96 bg-blue-100 top-0 left-0" />
      <div className="bg-blob w-72 h-72 bg-purple-100 bottom-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Get In Touch"
          subtitle="Have a project in mind or want to collaborate? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left — contact info */}
          <div className="lg:col-span-2 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-5">
                <h3 className="text-lg font-bold text-slate-800 mb-2">Let's Connect</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  I'm currently open to internship opportunities, research collaborations, and freelance projects.
                  Feel free to reach out — I usually respond within 24 hours.
                </p>
              </div>

              {/* Contact cards */}
              <div className="space-y-3">
                {contactInfo.map((item, i) => {
                  const Icon = item.icon;
                  const c = colorMap[item.color];
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target={item.label !== 'Email' && item.label !== 'Mobile' ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className={`flex items-center gap-3 bg-white rounded-xl p-4 border transition-all duration-200 hover:-translate-y-0.5 group shadow-sm hover:shadow-soft ${c.border}`}
                    >
                      <div className={`w-9 h-9 rounded-lg ${c.bg} border border-transparent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={c.icon} size={15} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-slate-500 font-medium">{item.label}</div>
                        <div className="text-sm text-slate-800 font-bold truncate group-hover:text-blue-600 transition-colors">
                          {item.value}
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right — contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-6">Send a Message</h3>

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 text-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
                      <CheckCircle2 className="text-green-600" size={32} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-800 mb-1">Message Sent!</h4>
                      <p className="text-slate-600 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    noValidate
                  >
                    {/* Name + Email row */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-slate-600 mb-1.5 font-bold">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className={inputClass('name')}
                        />
                        {errors.name && (
                          <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                            <AlertCircle size={11} /> {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs text-slate-600 mb-1.5 font-bold">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className={inputClass('email')}
                        />
                        {errors.email && (
                          <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                            <AlertCircle size={11} /> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-xs text-slate-600 mb-1.5 font-bold">
                        Subject <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="What's this about?"
                        className={inputClass('subject')}
                      />
                      {errors.subject && (
                        <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                          <AlertCircle size={11} /> {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs text-slate-600 mb-1.5 font-bold">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Tell me about your project, opportunity, or just say hello..."
                        className={`${inputClass('message')} resize-none`}
                      />
                      <div className="flex justify-between items-center mt-1.5">
                        {errors.message ? (
                          <p className="text-red-400 text-xs flex items-center gap-1">
                            <AlertCircle size={11} /> {errors.message}
                          </p>
                        ) : (
                          <span />
                        )}
                        <span className="text-xs text-slate-600">{form.message.length} chars</span>
                      </div>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'sending' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
