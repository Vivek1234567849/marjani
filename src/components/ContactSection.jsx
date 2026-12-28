import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Instagram, MapPin, MessageCircle, Send } from 'lucide-react';
import { BRAND, INSTAGRAM_GALLERY } from '../data/products';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please complete your name, email address, and message.');
      return;
    }
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="bg-[#FAF8F4] dark:bg-[#111718] py-16 sm:py-20 lg:py-24 overflow-hidden transition-colors">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Top Row: Contact Form & Direct Studio Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534] dark:text-[#E6CB93]">
              Shop at {BRAND.name}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4] text-balance leading-[1.1]">
              Orders &amp; Inquiries
            </h1>
            <p className="text-base leading-relaxed text-[#5C5852] dark:text-[#B7B0A4]">
              Questions about Velvet 3-Piece sizing, Afghani dresses, or handmade rings? Reach us directly on WhatsApp or send a message below.
            </p>

            <div className="pt-4 space-y-3.5 border-t border-[rgba(31,30,28,0.1)] dark:border-white/10 text-sm text-[#1F1E1C] dark:text-[#FAF8F4]">
              <div className="flex items-center gap-2.5 text-[#5C5852] dark:text-[#B7B0A4]">
                <MapPin className="h-4 w-4 text-[#967534] dark:text-[#E6CB93] shrink-0" strokeWidth={1.75} />
                <span>{BRAND.location}</span>
              </div>

              <div>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#1F1E1C] dark:text-[#FAF8F4] hover:text-[#967534] dark:hover:text-[#E6CB93] transition-colors font-medium"
                >
                  <MessageCircle className="h-4 w-4 text-[#967534] dark:text-[#E6CB93] shrink-0" strokeWidth={1.75} />
                  <span>WhatsApp {BRAND.whatsappDisplay}</span>
                </a>
              </div>

              <div>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#1F1E1C] dark:text-[#FAF8F4] hover:text-[#967534] dark:hover:text-[#E6CB93] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#967534] dark:text-[#E6CB93] shrink-0" strokeWidth={1.75} />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="pt-2">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#1F1E1C] dark:bg-[#C6A15B] px-6 py-3 text-sm font-medium text-white dark:text-[#141311] transition-colors hover:bg-[#34312D] dark:hover:bg-[#E4C78D]"
              >
                <MessageCircle className="h-4 w-4 text-[#C6A15B] dark:text-[#141311]" />
                <span>Chat on WhatsApp</span>
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white dark:bg-[#141A1B] border border-[rgba(31,30,28,0.1)] dark:border-white/12 rounded-sm p-6 sm:p-8 space-y-5 shadow-[0_18px_45px_-30px_rgba(31,30,28,0.2)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#1F1E1C] dark:text-[#FAF8F4]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Amina Patel"
                    className="w-full rounded-sm border border-[rgba(31,30,28,0.18)] dark:border-white/15 bg-white dark:bg-[#0E1314] px-3.5 py-2.5 text-sm text-[#1F1E1C] dark:text-[#FAF8F4] placeholder:text-[#8E8980] focus:border-[#C6A15B] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#1F1E1C] dark:text-[#FAF8F4]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-sm border border-[rgba(31,30,28,0.18)] dark:border-white/15 bg-white dark:bg-[#0E1314] px-3.5 py-2.5 text-sm text-[#1F1E1C] dark:text-[#FAF8F4] placeholder:text-[#8E8980] focus:border-[#C6A15B] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#1F1E1C] dark:text-[#FAF8F4]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us the item, color, or size you are inquiring about..."
                  className="w-full rounded-sm border border-[rgba(31,30,28,0.18)] dark:border-white/15 bg-white dark:bg-[#0E1314] px-3.5 py-2.5 text-sm text-[#1F1E1C] dark:text-[#FAF8F4] placeholder:text-[#8E8980] focus:border-[#C6A15B] focus:outline-none resize-y transition-colors"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#9F3A2F] dark:text-[#E56B60]">
                  {errorMsg}
                </p>
              )}

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="flex items-center gap-2 rounded-sm bg-[#FAF8F4] dark:bg-[#1B2425] border border-[rgba(198,161,91,0.45)] px-4 py-3 text-sm text-[#1F1E1C] dark:text-[#FAF8F4]"
                >
                  <Check className="h-4 w-4 text-[#967534] dark:text-[#E6CB93] shrink-0" />
                  <span>
                    Thank you for writing to Marjani. For immediate assistance, message us on WhatsApp at {BRAND.whatsappDisplay}.
                  </span>
                </motion.div>
              )}

              <div className="flex items-center justify-end">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#1F1E1C] dark:bg-[#C6A15B] px-6 py-3 text-sm font-medium text-white dark:text-[#141311] transition-colors hover:bg-[#34312D] dark:hover:bg-[#E4C78D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5 text-[#C6A15B] dark:text-[#141311]" />
                  <span>Send Message</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Bottom Row: Instagram Lookbook Strip */}
        <div className="pt-12 border-t border-[rgba(31,30,28,0.1)] dark:border-white/10 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#967534] dark:text-[#E6CB93]">
                Follow Along
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1F1E1C] dark:text-[#FAF8F4] mt-1">
                On Instagram {BRAND.instagramHandle}
              </h2>
            </div>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1F1E1C] dark:text-[#FAF8F4] hover:text-[#967534] dark:hover:text-[#E6CB93] transition-colors whitespace-nowrap shrink-0"
            >
              <Instagram className="h-4 w-4 text-[#967534] dark:text-[#E6CB93]" />
              <span>Follow {BRAND.instagramHandle}</span>
            </a>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {INSTAGRAM_GALLERY.map((post, idx) => (
              <motion.a
                key={post.id}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-[#F2EDE4] dark:bg-[#141A1B] border border-[rgba(31,30,28,0.08)] dark:border-white/10 hover:border-[#C6A15B] transition-colors block"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-end p-4">
                  <p className="text-xs text-white leading-snug translate-y-1 group-hover:translate-y-0 transition-transform duration-250">
                    {post.caption}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
