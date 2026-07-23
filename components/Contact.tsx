"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const CONTACT = {
  intro: "Building something? Training a team? Let's talk.",
  email: "avbhaliya07@gmail.com",
  phone: "+91 9981987790",
  links: [
    { label: "GitHub", url: "https://github.com/Aviraj0714" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/aviraj-bhaliya-4483a7236" },
  ],
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<{ email?: string; message?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; message?: string } = {};
    if (!formData.email.includes("@")) newErrors.email = "Please enter a valid email.";
    if (formData.message.trim().length < 10) newErrors.message = "Message must be at least 10 characters.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStatus("success");
      setTimeout(() => {
        setStatus("idle");
        setFormData({ name: "", email: "", message: "" });
      }, 3000);
    } else {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full px-6 py-12 lg:py-16"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-accent-alt mb-4">
            &gt;_ init contact --session
          </p>
          <h2 id="contact-heading" className="font-display text-h1 font-semibold leading-[0.95] tracking-[-0.04em] text-text-primary mb-4">
            Connect
          </h2>
          <p className="text-body-lg text-text-secondary max-w-xl">{CONTACT.intro}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Info cards (5 cols) */}
          <motion.div
            className="lg:col-span-5 flex flex-col gap-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            {/* Email card */}
            <div
              className="p-6 rounded-2xl"
              style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)", backdropFilter: "blur(20px) saturate(140%)" }}
            >
              <p className="font-mono text-xs tracking-widest text-accent-alt mb-2">// email</p>
              <a href={`mailto:${CONTACT.email}`} className="text-body font-semibold text-accent break-all" data-cursor="ring">
                {CONTACT.email}
              </a>
            </div>

            {/* Phone card */}
            <div
              className="p-6 rounded-2xl"
              style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)", backdropFilter: "blur(20px) saturate(140%)" }}
            >
              <p className="font-mono text-xs tracking-widest text-accent-alt mb-2">// phone</p>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="text-body font-bold text-accent" data-cursor="ring">
                {CONTACT.phone}
              </a>
            </div>

            {/* Social */}
            <div
              className="p-6 rounded-2xl flex gap-4"
              style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)", backdropFilter: "blur(20px) saturate(140%)" }}
            >
              {CONTACT.links.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary text-sm flex-1 justify-center"
                  data-cursor="ring"
                >
                  {social.label}
                </a>
              ))}
            </div>

            {/* Availability card */}
            <div
              className="p-6 rounded-2xl"
              style={{ background: "rgba(40, 202, 65, 0.06)", border: "1px solid rgba(40, 202, 65, 0.2)", backdropFilter: "blur(20px)" }}
            >
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#28CA41] shadow-[0_0_8px_#28CA41] animate-pulse" />
                <p className="font-mono text-sm text-[#28CA41]">Available for new opportunities</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Terminal Form (7 cols) */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            {/* Terminal window */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid var(--border-glass)" }}
            >
              {/* macOS chrome */}
              <div
                className="flex items-center gap-2 px-5 py-3 border-b border-border-glass"
                style={{ background: "rgba(11,12,15,0.95)" }}
              >
                <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#28CA41]" />
                <span className="ml-3 font-mono text-xs text-text-tertiary">~/portfolio — contact.sh</span>
                <span className="ml-auto font-mono text-xs text-accent-alt animate-pulse">● LIVE</span>
              </div>

              {/* Form body */}
              <div className="p-8" style={{ background: "rgba(5,5,6,0.90)", backdropFilter: "blur(20px)" }}>
                <p className="font-mono text-sm text-text-secondary mb-8">
                  <span className="text-accent-alt">$</span> Compose your message below. All fields are encrypted.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-8" noValidate>
                  <div className="form-group">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder=" "
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="form-input"
                    />
                    <label htmlFor="name" className="form-label">Name</label>
                  </div>

                  <div className="form-group">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder=" "
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      className={`form-input ${errors.email ? "is-invalid" : ""}`}
                    />
                    <label htmlFor="email" className="form-label">Email</label>
                    {errors.email && (
                      <span className="absolute -bottom-5 left-0 text-micro text-danger">{errors.email}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <textarea
                      id="message"
                      name="message"
                      placeholder=" "
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      rows={4}
                      className={`form-input resize-none ${errors.message ? "is-invalid" : ""}`}
                    />
                    <label htmlFor="message" className="form-label">Message</label>
                    {errors.message && (
                      <span className="absolute -bottom-5 left-0 text-micro text-danger">{errors.message}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border-glass">
                    <button type="submit" className="btn btn--primary px-8" data-cursor="ring">
                      <span className="font-mono text-sm">$</span> Send Transmission
                    </button>
                    {status === "success" && (
                      <motion.span
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="font-mono text-sm text-[#28CA41]"
                      >
                        ✓ Message transmitted successfully
                      </motion.span>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
