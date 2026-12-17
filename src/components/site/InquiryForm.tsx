'use client';

import { useState } from 'react';
import { ArrowRight, Check, Paperclip } from 'lucide-react';
import { submitInquiry } from '@/actions/inquiries';

type Props = {
  categories: string[];
  services: string[];
  defaults?: { machineryType?: string; requiredService?: string; productRef?: string };
};

const field = 'w-full border-0 border-b border-ink/20 bg-transparent px-0 py-3 text-[16px] text-ink placeholder:text-steel/60 focus:border-ink focus:outline-none focus:ring-0 transition-colors';
const label = 'eyebrow text-[10px] text-steel';

export default function InquiryForm({ categories, services, defaults = {} }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const [hasSupplier, setHasSupplier] = useState(Boolean(defaults.requiredService));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    const form = e.currentTarget;
    const res = await submitInquiry(new FormData(form));
    if (res.success) {
      setStatus('sent');
      form.reset();
      setFileName('');
    } else {
      setStatus('idle');
      setError(res.error || 'Something went wrong. Please email us directly.');
    }
  }

  if (status === 'sent') {
    return (
      <div className="flex min-h-[520px] flex-col items-start justify-center bg-ink p-10 text-white md:p-14">
        <div className="grid h-14 w-14 place-items-center bg-signal text-ink"><Check className="h-7 w-7" /></div>
        <h3 className="h-display mt-8 text-4xl md:text-5xl">Thank you. We have your requirements.</h3>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
          We reply within one business day (China time, GMT+8). If anything is urgent, message us on WhatsApp.
        </p>
        <button onClick={() => setStatus('idle')} className="btn-ghost-light mt-10">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="bg-white p-7 shadow-[0_30px_80px_-40px_rgba(15,20,24,0.35)] md:p-12" encType="multipart/form-data">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <input type="hidden" name="source" value="contact-page" />
      {defaults.productRef && <input type="hidden" name="productRef" value={defaults.productRef} />}

      <div className="eyebrow text-signal-deep">01 · About you</div>
      <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <label className="block"><span className={label}>Full name *</span><input name="fullName" required className={field} autoComplete="name" /></label>
        <label className="block"><span className={label}>Company *</span><input name="company" required className={field} autoComplete="organization" /></label>
        <label className="block"><span className={label}>Business email *</span><input name="email" type="email" required className={field} autoComplete="email" /></label>
        <label className="block"><span className={label}>WhatsApp / phone</span><input name="phone" className={field} autoComplete="tel" placeholder="+61 ..." /></label>
        <label className="block sm:col-span-2"><span className={label}>Country *</span><input name="country" required className={field} autoComplete="country-name" /></label>
      </div>

      <div className="eyebrow mt-12 text-signal-deep">02 · Your project</div>
      <div className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Product line</span>
          <select name="machineryType" defaultValue={defaults.machineryType || ''} className={field}>
            <option value="">Select…</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            {defaults.machineryType && !categories.includes(defaults.machineryType) && <option value={defaults.machineryType}>{defaults.machineryType}</option>}
          </select>
        </label>
        <label className="block"><span className={label}>Target budget (USD)</span><input name="budget" className={field} placeholder="e.g. 40,000 – 60,000" /></label>
        <label className="block">
          <span className={label}>Where are you in the project?</span>
          <select name="projectStage" className={field} defaultValue="">
            <option value="">Select…</option>
            <option>Just researching</option>
            <option>Ready to buy, need suppliers</option>
            <option>Comparing quotations</option>
            <option>Supplier chosen, negotiating</option>
            <option>In production</option>
            <option>Ready for test / shipment</option>
          </select>
        </label>
        <label className="block"><span className={label}>Required delivery date</span><input name="shipmentDate" type="month" className={field} /></label>
      </div>

      <label className="mt-8 flex cursor-pointer items-center gap-3 text-[15px]">
        <input type="checkbox" checked={hasSupplier} onChange={(e) => setHasSupplier(e.target.checked)} className="h-4 w-4 accent-ink" />
        I already have a supplier and need a check or inspection
      </label>
      {hasSupplier && (
        <div className="mt-6 grid gap-x-8 gap-y-7 border-l-2 border-signal pl-6 sm:grid-cols-2">
          <label className="block">
            <span className={label}>Service needed</span>
            <select name="requiredService" defaultValue={defaults.requiredService || ''} className={field}>
              <option value="">Select…</option>
              {services.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label className="block"><span className={label}>Supplier name / city</span><input name="supplierName" className={field} /></label>
          <fieldset className="block">
            <span className={label}>Deposit already paid?</span>
            <div className="mt-3 flex gap-6 text-[15px]">
              <label className="flex items-center gap-2"><input type="radio" name="depositPaid" value="yes" className="accent-ink" /> Yes</label>
              <label className="flex items-center gap-2"><input type="radio" name="depositPaid" value="no" className="accent-ink" /> No</label>
            </div>
          </fieldset>
          <fieldset className="block">
            <span className={label}>Balance still to pay?</span>
            <div className="mt-3 flex gap-6 text-[15px]">
              <label className="flex items-center gap-2"><input type="radio" name="balancePending" value="yes" className="accent-ink" /> Yes</label>
              <label className="flex items-center gap-2"><input type="radio" name="balancePending" value="no" className="accent-ink" /> No</label>
            </div>
          </fieldset>
        </div>
      )}

      <label className="mt-10 block">
        <span className={label}>What do you need? *</span>
        <textarea
          name="message"
          required
          rows={5}
          className={`${field} resize-y`}
          placeholder="Output per day or hour, material, sizes, power supply (voltage / Hz), and anything you have had trouble with before."
          defaultValue={defaults.productRef ? `I am interested in: ${defaults.productRef}\n\n` : ''}
        />
      </label>

      <label className="mt-8 flex cursor-pointer items-center gap-4 border border-dashed border-ink/25 p-5 transition hover:border-ink">
        <Paperclip className="h-5 w-5 text-steel" />
        <span className="flex-1 text-[15px]">
          {fileName || 'Attach a drawing, photo or quotation'}
          <span className="block text-xs text-steel">PDF, image, Word, Excel, DWG/DXF or ZIP · max 8 MB</span>
        </span>
        <input name="fileUpload" type="file" className="sr-only" accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.xls,.xlsx,.dwg,.dxf,.zip" onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
      </label>

      {error && <p className="mt-6 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-steel">Your details stay confidential and are never shared with manufacturers without your permission.</p>
        <button type="submit" disabled={status === 'sending'} className="btn-primary py-4 text-base disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send requirements'} <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
}
