import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Phone,
  MapPin,
  Clock,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { SITE, DOCTORS, IMAGES } from '@/lib/site';

const DEPARTMENTS = [
  'General Physician',
  'Chest Specialist',
  'Obstetrics & Gynaecology',
  'Normal Delivery',
  'Caesarean Section',
  'Infertility Clinic',
  'Vaccination',
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputClass =
  'w-full rounded-lg border border-navy-200 bg-white px-4 py-3 text-[15px] text-navy-900 placeholder:text-navy-300 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-200';

export default function Contact() {
  const location = useLocation() as { state?: { doctor?: string; department?: string } };
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const prefillDoctor = DOCTORS.some((d) => d.name === location.state?.doctor)
    ? (location.state?.doctor as string)
    : '';
  const prefillDept = DEPARTMENTS.includes(location.state?.department ?? '')
    ? (location.state?.department as string)
    : '';

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    doctor: prefillDoctor,
    department: prefillDept || 'General Physician',
    preferredDate: '',
    message: '',
  });

  useEffect(() => {
    if (prefillDoctor || (prefillDept && prefillDept !== form.department)) {
      setForm((f) => ({
        ...f,
        doctor: prefillDoctor || f.doctor,
        department: prefillDept || f.department,
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefillDoctor, prefillDept]);

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const { error } = await supabase.from('appointments').insert({
      full_name: form.fullName.trim(),
      phone: form.phone.trim(),
      doctor: form.doctor,
      department: form.department,
      preferred_date: form.preferredDate,
      message: form.message.trim() || null,
    });

    if (error) {
      setErrorMsg(
        'We could not submit your request right now. Please call us at ' +
          SITE.phonePrimary +
          ' and we will book your appointment directly.'
      );
      setStatus('error');
      return;
    }

    setStatus('success');
  }

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Book an appointment or simply say hello"
        description="Call us, walk in during OPD hours, or send a booking request below — we usually confirm within a few hours."
        image={IMAGES.corridor}
      />

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Contact details */}
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Get in Touch</p>
            <h2 className="mt-4 text-3xl font-semibold text-navy-900 sm:text-4xl">
              We are here when you need us
            </h2>

            <div className="mt-9 space-y-6">
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Phone className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-navy-900">Call Us</h3>
                  <a href={SITE.phonePrimaryHref} className="mt-1 block text-[15px] text-navy-800 hover:text-brand-600">
                    {SITE.phonePrimary}
                  </a>
                  <a href={SITE.phoneSecondaryHref} className="block text-[15px] text-navy-800 hover:text-brand-600">
                    {SITE.phoneSecondary}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <MapPin className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-navy-900">Visit Us</h3>
                  {SITE.addressLines.map((line) => (
                    <p key={line} className="text-[15px] leading-relaxed text-navy-800">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Clock className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-navy-900">OPD Hours</h3>
                  {SITE.hours.map((h) => (
                    <p key={h.day} className="text-[15px] text-navy-800">
                      <span className="font-medium">{h.day}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Mail className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-navy-900">Email</h3>
                  <a href={`mailto:${SITE.email}`} className="text-[15px] text-navy-800 hover:text-brand-600">
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-navy-100 shadow-card">
              <iframe
                title="Singla Nursing Home location — Salem Tabri, Ludhiana"
                src="https://www.google.com/maps?q=Salem%20Tabri,%20G.T.%20Road,%20Ludhiana,%20Punjab%20141008&output=embed"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          {/* Appointment form */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="rounded-2xl border border-navy-100 bg-white p-8 shadow-card-lg sm:p-10">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-16 text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
                    <CheckCircle2 className="h-10 w-10 text-emerald-600" />
                  </span>
                  <h2 className="mt-6 text-3xl font-semibold text-navy-900">Request received</h2>
                  <p className="mt-3 max-w-md text-[16px] leading-relaxed text-navy-800/75">
                    Thank you, {form.fullName.split(' ')[0] || 'there'}. Our front desk will
                    call you shortly on {form.phone} to confirm your appointment with{' '}
                    {form.doctor || form.department}.
                  </p>
                  <button
                    type="button"
                    className="btn-outline-navy mt-8"
                    onClick={() => {
                      setForm({
                        fullName: '',
                        phone: '',
                        doctor: '',
                        department: 'General Physician',
                        preferredDate: '',
                        message: '',
                      });
                      setStatus('idle');
                    }}
                  >
                    Book Another Appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h2 className="text-2xl font-semibold text-navy-900">Book an Appointment</h2>
                  <p className="mt-2 text-[15px] text-navy-800/70">
                    Fill in the details below and we will call to confirm your time slot.
                  </p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-navy-900">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        minLength={2}
                        value={form.fullName}
                        onChange={(e) => update('fullName', e.target.value)}
                        placeholder="Patient's full name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy-900">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        minLength={10}
                        value={form.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        placeholder="10-digit mobile number"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="preferredDate" className="mb-1.5 block text-sm font-medium text-navy-900">
                        Preferred Date *
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={form.preferredDate}
                        onChange={(e) => update('preferredDate', e.target.value)}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="doctor" className="mb-1.5 block text-sm font-medium text-navy-900">
                        Preferred Doctor
                      </label>
                      <select
                        id="doctor"
                        value={form.doctor}
                        onChange={(e) => update('doctor', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">No preference</option>
                        {DOCTORS.map((d) => (
                          <option key={d.name} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="department" className="mb-1.5 block text-sm font-medium text-navy-900">
                        Department / Service *
                      </label>
                      <select
                        id="department"
                        required
                        value={form.department}
                        onChange={(e) => update('department', e.target.value)}
                        className={inputClass}
                      >
                        {DEPARTMENTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy-900">
                        Message <span className="font-normal text-navy-800/50">(optional)</span>
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        placeholder="Briefly describe the reason for your visit"
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                  </div>

                  {status === 'error' && (
                    <div className="mt-6 flex items-start gap-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary mt-8 w-full text-base disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Booking Request
                      </>
                    )}
                  </button>

                  <p className="mt-4 text-[13px] leading-relaxed text-navy-800/55">
                    For medical emergencies, please call{' '}
                    <a href={SITE.phoneSecondaryHref} className="font-semibold text-brand-600">
                      {SITE.phoneSecondary}
                    </a>{' '}
                    directly or come to the nursing home — we are open 24 × 7 for indoor patients.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
