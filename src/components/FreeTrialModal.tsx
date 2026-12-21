'use client';

import React, { useState } from 'react';
import { X, CheckCircle2, Sparkles, Loader2 } from 'lucide-react';
import { sendToWeb3Forms } from '@/lib/sendWeb3Form';

interface FreeTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: string;
}

export function FreeTrialModal({ isOpen, onClose, locale }: FreeTrialModalProps) {
  const isAr = locale === 'ar';
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'free_trial',
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          interest: '3-Day Free Trial',
          message: 'Client requested a 3-day free trial account. Please create credentials and send username/password to their email.',
        }),
      });
      if (!res.ok) throw new Error('Failed to submit');
      await sendToWeb3Forms({
        type: 'free_trial',
        name: name.trim(),
        company: company.trim(),
        email: email.trim(),
        interest: '3-Day Free Trial',
        message: 'Client requested a 3-day free trial account. Please create credentials and send username/password to their email.',
      });
      setSubmitted(true);
    } catch {
      setError(isAr ? 'حدث خطأ أثناء الإرسال، يرجى المحاولة مرة أخرى.' : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setCompany('');
    setEmail('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
      dir={isAr ? 'rtl' : 'ltr'}
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close"
          className="absolute top-4 end-4 rounded-lg p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              {isAr ? 'تم استلام طلب التجربة المجانية!' : 'Free Trial Request Received!'}
            </h3>
            <p className="text-sm text-slate-600 mb-5 leading-relaxed">
              {isAr
                ? 'تم إرسال بياناتك إلى فريقنا (info@nexiiva.com). سنقوم بإنشاء حسابك وإرسال اسم المستخدم وكلمة المرور على بريدك الإلكتروني قريباً.'
                : 'Your request has been sent to info@nexiiva.com. We will create your 3-day trial account and email your username and password shortly.'}
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full rounded-xl bg-[#0084d3] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0073b8] transition-colors"
            >
              {isAr ? 'حسناً' : 'Done'}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-[#0084d3] text-xs font-bold uppercase tracking-wider mb-1.5">
              <Sparkles className="w-4 h-4" />
              <span>{isAr ? 'تجربة مجانية لمدة 3 أيام' : '3-Day Free Trial'}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">
              {isAr ? 'اطلب حساب تجربة مجانية' : 'Request Your 3-Day Free Trial'}
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              {isAr
                ? 'أدخل بياناتك وسنرسل لك اسم المستخدم وكلمة المرور على بريدك الإلكتروني.'
                : 'Enter your details and we will email your trial username and password.'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isAr ? 'الاسم بالكامل' : 'Full Name'} *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isAr ? 'مثال: أحمد محمد' : 'e.g. Ahmed Mohamed'}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0084d3] focus:outline-none focus:ring-2 focus:ring-[#0084d3]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isAr ? 'الشركة / المصنع' : 'Company / Facility'} *
                </label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={isAr ? 'اسم الشركة' : 'Company name'}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0084d3] focus:outline-none focus:ring-2 focus:ring-[#0084d3]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {isAr ? 'البريد الإلكتروني' : 'Work Email'} *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0084d3] focus:outline-none focus:ring-2 focus:ring-[#0084d3]/20"
                />
              </div>

              {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#0084d3] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0073b8] disabled:opacity-60 transition-colors"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{isAr ? 'إرسال طلب التجربة المجانية' : 'Request 3-Day Free Trial'}</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
