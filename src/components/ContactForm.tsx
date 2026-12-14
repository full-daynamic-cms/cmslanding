"use client";

import { useState } from "react";
import { Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { submitContact } from "@/lib/cms-client";
import { useLanguage } from "@/context/LanguageContext";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "General Inquiry",
  message: "",
};

export function ContactForm() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState(initialForm);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      const name = `${formData.firstName} ${formData.lastName}`.trim();
      await submitContact({
        name,
        email: formData.email,
        phone: formData.phone || undefined,
        subject: formData.subject,
        message: formData.message,
      });
      setSubmitted(true);
      setFormData(initialForm);
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="glass-panel relative rounded-3xl p-8 sm:p-10 shadow-2xl">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
        {t("common.send-message", "Send Us a Message")}
      </h3>
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6">
        Fill in your details below and our product specialists will reply within hours.
      </p>

      {submitted ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center text-emerald-400">
          <CheckCircle2 className="h-12 w-12 mb-3 text-emerald-500 animate-bounce" />
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">
            {t("form.success", "Message Delivered!")}
          </h4>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 max-w-sm">
            Thank you for reaching out. One of our specialists will be in contact with you shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-start">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                First Name *
              </label>
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Alex"
                className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white/70 dark:bg-black/30 px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Last Name *
              </label>
              <input
                type="text"
                required
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Rivera"
                className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white/70 dark:bg-black/30 px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                {t("form.email", "Work Email")} *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="alex@company.com"
                className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white/70 dark:bg-black/30 px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                {t("form.phone", "Phone Number")}
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="0500000000"
                className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white/70 dark:bg-black/30 px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-purple-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              {t("form.subject", "Inquiry Subject")}
            </label>
            <select
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white/70 dark:bg-[#070a1e] px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:border-purple-500 focus:outline-none"
            >
              <option value="General Inquiry">General Inquiry</option>
              <option value="Sales / Enterprise Demo">Sales / Enterprise Demo</option>
              <option value="Technical Support">Technical Support</option>
              <option value="Partnership Proposal">Partnership Proposal</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              {t("form.message", "Your Message")} *
            </label>
            <textarea
              rows={4}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about your team, your goals, or what you'd like to achieve..."
              className="w-full rounded-xl border border-slate-300 dark:border-white/10 bg-white/70 dark:bg-black/30 px-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-purple-500 focus:outline-none resize-none"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-500">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={sending}
            className="btn-glow-primary flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-xs font-bold text-white tracking-wide shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {sending ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>{t("common.loading", "Sending...")}</span>
              </>
            ) : (
              <>
                <span>{t("common.send-message", "Send Message")}</span>
                <Send className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
