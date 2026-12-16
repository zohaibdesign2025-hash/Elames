import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { COPY, type Language } from '../data/elamesData';

interface ConsultationModalProps {
  open: boolean;
  initialSubject?: string;
  language: Language;
  onClose: () => void;
}

export function ConsultationModal({
  open,
  initialSubject = '',
  language,
  onClose,
}: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [office, setOffice] = useState<'bahrain' | 'ksa'>('bahrain');
  const [subject, setSubject] = useState(initialSubject || 'Material specification');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubject(initialSubject || (language === 'ar' ? 'مواصفات المواد' : 'Material specification'));
      setError('');
      setSubmitted(false);
    }
  }, [open, initialSubject, language]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError(language === 'ar' ? 'يرجى إدخال الاسم.' : 'Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(
        language === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.',
      );
      return;
    }
    if (!/^[+\d\s()-]{7,}$/.test(trimmedPhone)) {
      setError(
        language === 'ar'
          ? 'يرجى إدخال رقم هاتف صحيح.'
          : 'Please enter a valid phone number.',
      );
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18241E]/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#FAF8F5] text-[#1A1E1C] border border-[#E0DBD1] p-6 sm:p-10 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
          className="absolute top-5 end-5 h-10 w-10 grid place-items-center text-[#5D6460] hover:text-[#25372F] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-[#755838] font-medium">
          <span className="block h-px w-8 bg-[#B69267]" aria-hidden="true" />
          <span>{COPY.beginProject.eyebrow[language]}</span>
        </div>

        <h2
          id="consultation-title"
          className="mt-4 text-2xl sm:text-3xl font-light tracking-[-0.02em] text-[#25372F]"
        >
          {COPY.cta.requestConsultation[language]}
        </h2>

        {submitted ? (
          <div className="mt-6 border border-[#E0DBD1] bg-[#EFEBE3]/60 p-6">
            <div className="flex items-center gap-3 text-[#25372F]">
              <Check className="h-5 w-5 text-[#755838]" />
              <span className="text-base font-medium">
                {language === 'ar'
                  ? 'تم استلام طلب الاستشارة بنجاح.'
                  : 'Your consultation request has been received.'}
              </span>
            </div>
            <p className="mt-3 text-sm text-[#5D6460] leading-relaxed">
              {language === 'ar'
                ? 'سيتواصل معكم فريق المبيعات والتصميم لدينا قريباً، أو يمكنكم التواصل مباشرة عبر البريد الإلكتروني sales@behzad-group.com.'
                : 'Our specification and sales team will contact you shortly. You can also reach us directly at sales@behzad-group.com or +973 1770 1166.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-6 py-3 bg-[#25372F] text-[#FAF8F5] text-[11px] uppercase tracking-[0.18em] rounded-none hover:bg-[#18241E] transition-colors"
            >
              {language === 'ar' ? 'إغلاق' : 'Close'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="border border-[#9e2a2b]/40 bg-[#9e2a2b]/5 px-4 py-3 text-xs text-[#9e2a2b]"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5D6460] mb-1.5">
                  {language === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-[#E0DBD1] bg-white px-3.5 py-2.5 text-sm text-[#1A1E1C] rounded-none focus:outline-none focus:border-[#25372F]"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5D6460] mb-1.5">
                  {language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  dir="ltr"
                  className="w-full border border-[#E0DBD1] bg-white px-3.5 py-2.5 text-sm text-[#1A1E1C] rounded-none focus:outline-none focus:border-[#25372F]"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5D6460] mb-1.5">
                  {language === 'ar' ? 'رقم الهاتف' : 'Phone'}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  dir="ltr"
                  placeholder="+973"
                  className="w-full border border-[#E0DBD1] bg-white px-3.5 py-2.5 text-sm text-[#1A1E1C] rounded-none focus:outline-none focus:border-[#25372F]"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5D6460] mb-1.5">
                  {language === 'ar' ? 'المكتب' : 'Showroom / Office'}
                </label>
                <select
                  value={office}
                  onChange={(e) => setOffice(e.target.value as 'bahrain' | 'ksa')}
                  className="w-full border border-[#E0DBD1] bg-white px-3.5 py-2.5 text-sm text-[#1A1E1C] rounded-none focus:outline-none focus:border-[#25372F]"
                >
                  <option value="bahrain">
                    {language === 'ar' ? "المعامير، البحرين" : "Ma'ameer, Bahrain"}
                  </option>
                  <option value="ksa">
                    {language === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5D6460] mb-1.5">
                {language === 'ar' ? 'الموضوع' : 'Subject'}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full border border-[#E0DBD1] bg-white px-3.5 py-2.5 text-sm text-[#1A1E1C] rounded-none focus:outline-none focus:border-[#25372F]"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#5D6460] mb-1.5">
                {language === 'ar' ? 'تفاصيل المشروع' : 'Project Details'}
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full border border-[#E0DBD1] bg-white px-3.5 py-2.5 text-sm text-[#1A1E1C] rounded-none focus:outline-none focus:border-[#25372F]"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#5D6460] tabular-nums" dir="ltr">
                {COPY.footer.email} · +973 1770 1166
              </span>

              <button
                type="submit"
                className="px-7 py-3.5 bg-[#25372F] text-[#FAF8F5] text-[11px] uppercase tracking-[0.18em] rounded-none hover:bg-[#18241E] transition-colors"
              >
                {COPY.cta.requestConsultation[language]}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
