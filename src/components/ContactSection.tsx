import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useState } from 'react';
import { CORPORATE_EMAIL, FORMSPREE_ENDPOINT } from '../config/corporate';
import { Language, TranslationContent } from '../i18n/translations';

interface ContactSectionProps {
  t: TranslationContent['contact'];
  lang: Language;
}

interface FormState {
  entityName: string;
  email: string;
  inquiryType: string;
  message: string;
}

type ValidationErrorKey = Exclude<
  keyof TranslationContent['contact']['form']['errors'],
  'submissionFailed'
>;

interface FormErrors {
  entityName?: ValidationErrorKey;
  email?: ValidationErrorKey;
  inquiryType?: ValidationErrorKey;
  message?: ValidationErrorKey;
}

export function ContactSection({ t, lang }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    entityName: '',
    email: '',
    inquiryType: t.form.inquiryTypes[0].value,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2600);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CORPORATE_EMAIL);
      showToast(t.copiedEmailToast);
    } catch {
      showToast(CORPORATE_EMAIL);
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(t.addressFull);
      showToast(t.copiedAddressToast);
    } catch {
      showToast(t.addressFull);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.entityName.trim()) {
      nextErrors.entityName = 'entityRequired';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'emailInvalid';
    }
    if (!form.inquiryType) {
      nextErrors.inquiryType = 'inquiryRequired';
    }
    if (form.message.trim().length < 12) {
      nextErrors.message = 'messageRequired';
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[OASIS FINTECH HOLDINGS LTD] ${form.inquiryType} — ${form.entityName || 'Corporate Inquiry'}`
    );
    const body = encodeURIComponent(
      `Entity: ${form.entityName}\nWork Email: ${form.email}\nClassification: ${form.inquiryType}\n\n${form.message}`
    );
    return `mailto:${CORPORATE_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitFailed(false);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          entityName: form.entityName.trim(),
          email: form.email.trim(),
          _replyto: form.email.trim(),
          inquiryType: form.inquiryType,
          message: form.message.trim(),
          _subject: `Corporate Inquiry (${form.inquiryType}) — ${form.entityName.trim()}`,
          targetEmail: CORPORATE_EMAIL,
          language: lang,
        }),
      });

      if (response.ok) {
        setSubmittedSuccess(true);
      } else {
        setSubmitFailed(true);
      }
    } catch {
      setSubmitFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm({
      entityName: '',
      email: '',
      inquiryType: t.form.inquiryTypes[0].value,
      message: '',
    });
    setErrors({});
    setSubmittedSuccess(false);
    setSubmitFailed(false);
  };

  return (
    <section id="contact" className="relative bg-[#F7F5F0] py-20 text-[#0B0F17] sm:py-28">
      {/* Accessible Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 end-6 z-50 flex items-center gap-2.5 rounded border border-[#C8A96E]/50 bg-[#0B0F17] px-4 py-3 text-xs font-medium text-[#F7F5F0] shadow-xl"
          >
            <Check className="h-4 w-4 shrink-0 text-[#C8A96E]" aria-hidden="true" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold tracking-wider text-[#8C6D32] sm:text-sm">
            {t.sectionKicker}
          </p>
          <h2 className="font-editorial text-balance-heading mt-3 text-3xl font-semibold tracking-tight text-[#0B0F17] sm:text-4xl lg:text-5xl">
            {t.sectionTitle}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#0B0F17]/75 sm:text-base">
            {t.sectionIntro}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Obsidian ADGM Registered Office & Direct Email Panel */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded border border-[#0B0F17]/15 bg-[#0B0F17] p-6 text-[#F7F5F0] sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#C8A96E]">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <h3>{t.officeHeading}</h3>
              </div>

              <div className="mt-6 space-y-6 border-t border-[#F7F5F0]/12 pt-6">
                <div>
                  <p className="font-editorial text-xl font-semibold text-[#F7F5F0]">
                    {t.entityName}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#F7F5F0]/65">
                    {t.legalForm} · {t.jurisdiction}
                  </p>
                </div>

                {/* Locked Official Corporate Email */}
                <div className="border-t border-[#F7F5F0]/10 pt-5">
                  <p className="text-xs font-medium text-[#C8A96E]">{t.emailLabel}</p>
                  <p className="font-mono-tabular mt-1.5 text-base font-medium text-[#F7F5F0]">
                    {CORPORATE_EMAIL}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${CORPORATE_EMAIL}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded bg-[#C8A96E] px-3.5 py-1.5 text-xs font-semibold text-[#0B0F17] transition-colors hover:bg-[#D8BD88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.sendDirectEmail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#F7F5F0]/25 bg-transparent px-3.5 py-1.5 text-xs font-medium text-[#F7F5F0] transition-colors hover:border-[#C8A96E] hover:text-[#C8A96E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.copyEmail}</span>
                    </button>
                  </div>
                </div>

                {/* Registered Office Address */}
                <div className="border-t border-[#F7F5F0]/10 pt-5">
                  <p className="text-xs font-medium text-[#F7F5F0]/55">{t.addressLabel}</p>
                  <div className="mt-1.5 flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A96E]"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-[#F7F5F0]/85">{t.addressFull}</p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-3 inline-flex min-h-[36px] items-center gap-1.5 rounded border border-[#F7F5F0]/20 bg-transparent px-3 py-1.5 text-xs font-medium text-[#F7F5F0]/80 transition-colors hover:border-[#C8A96E] hover:text-[#C8A96E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.copyAddress}</span>
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-[#F7F5F0]/12 pt-5 text-xs leading-relaxed text-[#F7F5F0]/60">
              {t.correspondenceNote}
            </p>
          </motion.div>

          {/* Right Column: Formspree Corporate Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="rounded border border-[#0B0F17]/12 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            {submittedSuccess ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col items-start justify-center py-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded border border-[#C8A96E]/40 bg-[#F7F5F0] text-[#8C6D32]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-editorial mt-5 text-2xl font-semibold text-[#0B0F17] sm:text-3xl">
                  {t.form.confirmation.title}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#0B0F17]/75">
                  {t.form.confirmation.body}
                </p>

                <div className="mt-6 rounded border border-[#0B0F17]/12 bg-[#F7F5F0] px-4 py-3">
                  <p className="font-mono-tabular text-xs font-medium text-[#0B0F17]/80">
                    {t.form.confirmation.sentToLabel}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded border border-[#0B0F17]/25 bg-white px-5 py-2.5 text-xs font-semibold text-[#0B0F17] transition-colors hover:border-[#0B0F17] hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E]"
                >
                  {t.form.confirmation.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-[#0B0F17]/10 pb-4">
                  <h3 className="font-editorial text-xl font-semibold text-[#0B0F17] sm:text-2xl">
                    {t.form.heading}
                  </h3>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Company / Entity Name */}
                  <div>
                    <label
                      htmlFor="entityName"
                      className="block text-xs font-semibold text-[#0B0F17]/80"
                    >
                      {t.form.entityLabel}
                    </label>
                    <input
                      id="entityName"
                      name="entityName"
                      type="text"
                      value={form.entityName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, entityName: e.target.value }));
                        if (errors.entityName) {
                          setErrors((prev) => ({ ...prev, entityName: undefined }));
                        }
                      }}
                      placeholder={t.form.entityPlaceholder}
                      aria-invalid={Boolean(errors.entityName)}
                      className={`mt-1.5 block min-h-[44px] w-full rounded border bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B0F17] placeholder:text-[#0B0F17]/40 focus:outline-none ${
                        errors.entityName
                          ? 'border-red-700 focus:ring-2 focus:ring-red-700/20'
                          : 'border-[#0B0F17]/20 focus:border-[#8C6D32] focus:ring-2 focus:ring-[#C8A96E]/25'
                      }`}
                    />
                    {errors.entityName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.form.errors[errors.entityName]}</span>
                      </p>
                    )}
                  </div>

                  {/* Work Email */}
                  <div>
                    <label
                      htmlFor="workEmail"
                      className="block text-xs font-semibold text-[#0B0F17]/80"
                    >
                      {t.form.emailLabel}
                    </label>
                    <input
                      id="workEmail"
                      name="email"
                      type="email"
                      dir="ltr"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder={t.form.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-1.5 block min-h-[44px] w-full rounded border bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B0F17] placeholder:text-[#0B0F17]/40 focus:outline-none ${
                        lang === 'ar' ? 'text-end' : 'text-start'
                      } ${
                        errors.email
                          ? 'border-red-700 focus:ring-2 focus:ring-red-700/20'
                          : 'border-[#0B0F17]/20 focus:border-[#8C6D32] focus:ring-2 focus:ring-[#C8A96E]/25'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{t.form.errors[errors.email]}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Inquiry Type */}
                <div>
                  <label
                    htmlFor="inquiryType"
                    className="block text-xs font-semibold text-[#0B0F17]/80"
                  >
                    {t.form.inquiryTypeLabel}
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={form.inquiryType}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, inquiryType: e.target.value }));
                      if (errors.inquiryType) {
                        setErrors((prev) => ({ ...prev, inquiryType: undefined }));
                      }
                    }}
                    className="mt-1.5 block min-h-[44px] w-full rounded border border-[#0B0F17]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B0F17] focus:border-[#8C6D32] focus:outline-none focus:ring-2 focus:ring-[#C8A96E]/25"
                  >
                    {t.form.inquiryTypes.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="inquiryMessage"
                    className="block text-xs font-semibold text-[#0B0F17]/80"
                  >
                    {t.form.messageLabel}
                  </label>
                  <textarea
                    id="inquiryMessage"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder={t.form.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-1.5 block w-full rounded border bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B0F17] placeholder:text-[#0B0F17]/40 focus:outline-none ${
                      errors.message
                        ? 'border-red-700 focus:ring-2 focus:ring-red-700/20'
                        : 'border-[#0B0F17]/20 focus:border-[#8C6D32] focus:ring-2 focus:ring-[#C8A96E]/25'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.form.errors[errors.message]}</span>
                    </p>
                  )}
                </div>

                {submitFailed && (
                  <div
                    role="alert"
                    className="rounded border border-red-700/30 bg-red-50 p-4 text-xs text-red-800"
                  >
                    <p className="flex items-start gap-2 leading-relaxed">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.form.errors.submissionFailed}</span>
                    </p>
                    <a
                      href={buildMailtoHref()}
                      className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#0B0F17] underline decoration-[#C8A96E] underline-offset-4 hover:text-[#8C6D32]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.form.fallbackMailtoLabel}</span>
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded bg-[#0B0F17] px-6 py-3 text-sm font-semibold text-[#F7F5F0] transition-colors duration-150 hover:bg-[#1A2334] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96E] sm:w-auto"
                  >
                    <Send className="h-4 w-4 text-[#C8A96E]" aria-hidden="true" />
                    <span>{isSubmitting ? t.form.submittingLabel : t.form.submitLabel}</span>
                  </button>

                  <span className="font-mono-tabular text-xs text-[#0B0F17]/55">
                    {CORPORATE_EMAIL}
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
