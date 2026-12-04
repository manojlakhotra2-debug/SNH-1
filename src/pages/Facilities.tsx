import { Link } from 'react-router-dom';
import { Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { SITE, FACILITIES, IMAGES } from '@/lib/site';

const COMFORTS = [
  '24 × 7 nursing support',
  'Attendant stay with patients',
  'Hygienic, air-ventilated wards',
  'Emergency care at all hours',
  'In-house pathology reporting',
  'Instant medicine availability',
];

export default function Facilities() {
  return (
    <>
      <PageHero
        eyebrow="Hospital Facilities"
        title="Modern facilities in a calm, caring environment"
        description="Diagnostics, comfortable indoor wards and a stocked medical store — everything close at hand."
        image={IMAGES.ward}
      />

      <section className="py-20 lg:py-28">
        <div className="container-x space-y-20 lg:space-y-28">
          {FACILITIES.map((facility, i) => {
            const Icon = facility.icon;
            const reversed = i % 2 === 1;
            return (
              <Reveal key={facility.title}>
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={reversed ? 'lg:order-2' : ''}>
                    <div className="overflow-hidden rounded-2xl shadow-card-lg">
                      <img
                        src={facility.image}
                        alt={facility.title}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className={reversed ? 'lg:order-1' : ''}>
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                      <Icon className="h-7 w-7" />
                    </span>
                    <h2 className="mt-5 text-3xl font-semibold text-navy-900 sm:text-4xl">
                      {facility.title}
                    </h2>
                    <p className="mt-4 text-[17px] leading-relaxed text-navy-800/80">
                      {facility.description}
                    </p>
                    <Link
                      to="/contact"
                      className="btn-outline-navy mt-8"
                      state={{ department: facility.title }}
                    >
                      Enquire About This Facility
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Comforts */}
      <section className="bg-navy-900 py-20 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-gold-400">Patient Comfort</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-[2.6rem]">
              The details that make stays easier
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-white/70">
              Being admitted is never a happy occasion — so we keep everything
              else simple, clean and close to home for patients and their
              attendants.
            </p>
            <a href={SITE.phonePrimaryHref} className="btn-primary mt-8 bg-gold-500 text-navy-900 hover:bg-gold-400">
              <Phone className="h-4 w-4" />
              Talk to Our Team
            </a>
          </Reveal>
          <Reveal delay={120}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {COMFORTS.map((c) => (
                <li
                  key={c}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-[15px] text-white/85"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-400" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface-50">
        <div className="container-x flex flex-col items-center gap-6 py-16 text-center">
          <h2 className="max-w-2xl text-3xl font-semibold text-navy-900 sm:text-4xl">
            Planning a visit or admission?
          </h2>
          <p className="max-w-xl text-[17px] text-navy-800/75">
            Call ahead and our team will guide you through timings, paperwork
            and what to bring.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href={SITE.phonePrimaryHref} className="btn-primary">
              <Phone className="h-4 w-4" />
              {SITE.phonePrimary}
            </a>
            <a href={SITE.phoneSecondaryHref} className="btn-outline-navy">
              {SITE.phoneSecondary}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
