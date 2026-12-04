import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
                <path
                  d="M12 21s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.6 4.5 4.5 0 0 1 19.5 11c0 5.4-7.5 10-7.5 10Z"
                  fill="#e3b458"
                />
                <path d="M10.5 9h3v2h2v3h-2v2h-3v-2h-2V11h2V9Z" fill="#142B45" />
              </svg>
            </span>
            <span>
              <span className="block font-serif text-xl font-semibold">Singla Nursing Home</span>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-white/60">
                Ludhiana, Punjab
              </span>
            </span>
          </div>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/70">
            A trusted name in family healthcare on G.T. Road, Ludhiana — combining
            personal attention from senior doctors with modern facilities for
            general medicine, chest care and maternity.
          </p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-400">
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-[15px] text-white/75">
            {[
              ['/', 'Home'],
              ['/about', 'About Us'],
              ['/doctors', 'Our Doctors'],
              ['/services', 'Medical Services'],
              ['/facilities', 'Facilities'],
              ['/maternity', "Maternity & Women's Care"],
              ['/contact', 'Book Appointment'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="transition-colors hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-400">
            Contact
          </h3>
          <ul className="mt-5 space-y-4 text-[15px] text-white/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <span>
                Plot No. B-25/297, Near Amar Sweet,
                <br />
                G.T. Road / Salem Tabri, Ludhiana – 141008, Punjab
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <span>
                <a href={SITE.phonePrimaryHref} className="hover:text-white">
                  {SITE.phonePrimary}
                </a>
                {' / '}
                <a href={SITE.phoneSecondaryHref} className="hover:text-white">
                  {SITE.phoneSecondary}
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-400">
            OPD Hours
          </h3>
          <ul className="mt-5 space-y-4 text-[15px] text-white/75">
            {SITE.hours.map((h) => (
              <li key={h.day} className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
                <span>
                  <span className="block text-white">{h.day}</span>
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-[13px] text-white/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Singla Nursing Home, Ludhiana. All rights reserved.</p>
          <p>Compassionate care, trusted by families for decades.</p>
        </div>
      </div>
    </footer>
  );
}
