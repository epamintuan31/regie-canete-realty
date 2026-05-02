'use client';

export const dynamic = 'force-dynamic';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import toast from 'react-hot-toast';
import { MessageCircle, Facebook, Phone, Mail, MapPin, Send } from 'lucide-react';

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '639XXXXXXXXX';
const MESSENGER = process.env.NEXT_PUBLIC_MESSENGER_USERNAME || 'regiecanete';
const AGENT_PHONE = process.env.NEXT_PUBLIC_AGENT_PHONE || '+63 9XX XXX XXXX';
const AGENT_EMAIL = process.env.NEXT_PUBLIC_AGENT_EMAIL || 'regie@regiecanete.com';
const AGENT_LOCATION = process.env.NEXT_PUBLIC_AGENT_LOCATION || 'Angeles City, Pampanga';

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'inquiries'), {
        ...data,
        createdAt: Timestamp.now(),
      });
      toast.success('Message sent! Regie will get back to you soon.');
      reset();
    } catch {
      toast.error('Failed to send. Please try WhatsApp or call directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-neutral-50 pt-[var(--nav-height)]">
        <div className="bg-brand-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-brand-200 text-sm font-medium tracking-widest uppercase mb-3">Get in Touch</div>
            <h1 className="font-heading text-4xl font-bold">Contact Us</h1>
            <p className="text-brand-200 mt-2">Ready to find your dream property? Let's talk.</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-2xl font-bold mb-2">Reach Out Directly</h2>
                <p className="text-neutral-600">The fastest way to get a response is through WhatsApp or Messenger.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 rounded-2xl transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#25D366] rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <MessageCircle size={22} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">WhatsApp</div>
                    <div className="text-sm text-neutral-500">Chat instantly</div>
                  </div>
                </a>

                <a
                  href={`https://m.me/${MESSENGER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-[#0084FF]/10 hover:bg-[#0084FF]/20 border border-[#0084FF]/30 rounded-2xl transition-colors group"
                >
                  <div className="w-12 h-12 bg-[#0084FF] rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Facebook size={22} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">Messenger</div>
                    <div className="text-sm text-neutral-500">Message on FB</div>
                  </div>
                </a>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Phone, label: 'Phone', value: AGENT_PHONE, href: `tel:${AGENT_PHONE}` },
                  { icon: Mail, label: 'Email', value: AGENT_EMAIL, href: `mailto:${AGENT_EMAIL}` },
                  { icon: MapPin, label: 'Location', value: AGENT_LOCATION, href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-neutral-100 shadow-sm">
                    <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-brand-600" />
                    </div>
                    <div>
                      <div className="text-xs text-neutral-500 font-medium">{label}</div>
                      {href ? (
                        <a href={href} className="font-medium text-neutral-900 hover:text-brand-600 transition-colors">{value}</a>
                      ) : (
                        <span className="font-medium text-neutral-900">{value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl p-8 shadow-card border border-neutral-100">
              <h2 className="font-heading text-2xl font-bold mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="label">Full Name *</label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    placeholder="Your full name"
                    className="input"
                  />
                  {errors.name && <p className="text-rose-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="label">Email *</label>
                  <input
                    type="email"
                    {...register('email', { required: 'Email is required' })}
                    placeholder="your@email.com"
                    className="input"
                  />
                  {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="label">Phone Number</label>
                  <input
                    {...register('phone')}
                    placeholder="+63 9XX XXX XXXX"
                    className="input"
                  />
                </div>

                <div>
                  <label className="label">Message *</label>
                  <textarea
                    {...register('message', { required: 'Message is required' })}
                    placeholder="Tell us what property you're looking for..."
                    rows={5}
                    className="input resize-none"
                  />
                  {errors.message && <p className="text-rose-500 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                  ) : (
                    <Send size={17} />
                  )}
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
