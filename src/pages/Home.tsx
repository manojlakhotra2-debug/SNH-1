import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Phone,
  Stethoscope,
  Ribbon,
  Wind,
  Baby,
  FlaskConical,
  BedDouble,
  Pill,
  ShieldCheck,
  Clock,
  HeartHandshake,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import { SITE, DOCTORS, SERVICES, STATS, IMAGES } from '@/lib/site';

const SERVICE_ICONS = [Stethoscope, Wind, Ribbon, Baby];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900">
        <img
          src={IMAGES.heroBuilding}
          alt="Singla Nursing Home building at night"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/30" />
        <div className="container-x relative flex min-h-[86vh] items-center py-24">
          <div className="max-w-2xl">
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[12px] font-medium uppercase tracking-[0.2em] text-white/85">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
              G.T. Road, Salem Tabri, Ludhiana
            </p>
            <h1
              className="animate-fade-up mt-7 text-5xl font-semibold leading-[1.08] text-white sm:text-6xl lg:text-[4.2rem]"
              style={{ animationDelay: '120ms' }}
            >
              Advanced care.
              <br />
              <span className="text-gold-400">Family warmth.</span>
            </h1>
            <p
              className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl"
              style={{ animationDelay: '240ms' }}
            >
              For over three decades, Singla Nursing Home has cared for Ludhiana's
              families — trusted general medicine, expert chest care and one of the
              city's most reassuring maternity services.
            </p>
            <div
              className="animate-fade-up mt-9 flex flex-col gap-4 sm:flex-row"
              style={{ animationDelay: '360ms' }}
            >
              <Link to="/contact" className="btn-primary text-base">
                Book an Appointment
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={SITE.phonePrimaryHref} className="btn-outline-light text-base">
                <Phone className="h-4 w-4" />
                {SITE.phonePrimary}
              </a>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative border-t border-white/10 bg-navy-950/60 backdrop-blur">
          <div className="container-x grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`text-center lg:text-left lg:pl-10 ${i > 0 ? 'lg:border-l lg:border-white/10' : ''}`}
              >
                <p className="font-serif text-4xl font-semibold text-gold-400">{s.value}</p>
                <p className="mt-1 text-sm uppercase tracking-[0.14em] text-white/60">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-2xl shadow-card-lg">
              <img
                src={IMAGES.consultation}
                alt="Doctor consulting a patient at Singla Nursing Home"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden rounded-2xl bg-brand-600 p-6 text-white shadow-card-lg sm:block lg:-right-8">
              <p className="font-serif text-3xl font-semibold">35+</p>
              <p className="mt-1 text-sm text-white/80">
                years caring for
                <br />
                Ludhiana's families
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="eyebrow">Welcome to Singla Nursing Home</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-navy-900 sm:text-[2.6rem]">
              Personal attention from doctors who know your name
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-navy-800/80">
              We are a boutique nursing home on G.T. Road — small enough to know
              every patient personally, equipped enough for safe deliveries,
              surgery and indoor care. Dr. Sham Sunder and Dr. (Mrs.) Anju Singla
              personally oversee every treatment plan.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                [ShieldCheck, 'Senior physicians directly involved in your care — always'],
                [Clock, 'Same-day OPD consultations with minimal waiting'],
                [HeartHandshake, 'Honest advice and affordable, transparent charges'],
              ].map(([Icon, text]) => {
                const I = Icon as typeof ShieldCheck;
                return (
                  <li key={text as string} className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <I className="h-5 w-5" />
                    </span>
                    <span className="pt-2 text-[15.5px] text-navy-800">{text as string}</span>
                  </li>
                );
              })}
            </ul>
            <Link to="/about" className="btn-outline-navy mt-9">
              Our Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface-50 py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Medical Services</p>
            <h2 className="mt-4 text-4xl font-semibold text-navy-900 sm:text-[2.6rem]">
              Complete care under one roof
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-navy-800/75">
              From everyday fevers to the day your baby is born — our two senior
              doctors cover the specialties families need most.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.slice(0, 4).map((s, i) => {
              const Icon = SERVICE_ICONS[i];
              return (
                <Reveal key={s.title} delay={i * 90}>
                  <Link
                    to="/services"
                    className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-lg"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy-900 text-gold-400 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </span>
                    <h3 className="mt-6 text-xl font-semibold text-navy-900">{s.title}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-navy-800/70">
                      {s.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-10 text-center">
            <Link to="/services" className="btn-outline-navy">
              View All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Maternity feature */}
      <section className="relative overflow-hidden bg-navy-900 py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow text-gold-400">Maternity &amp; Women's Care</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-[2.6rem]">
              Bringing thousands of Ludhiana's babies safely into the world
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-white/70">
              Under Dr. (Mrs.) Anju Singla (MBBS, DGO), our maternity programme
              supports mothers through every stage — antenatal checkups, normal
              delivery, C-sections and a dedicated infertility clinic, all in a
              calm and private setting.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {['Dedicated labour room', 'Safe Caesarean Section', 'Antenatal classes & scans', 'Infertility evaluation'].map(
                (item) => (
                  <div key={item} className="flex items-center gap-3 text-[15px] text-white/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                    {item}
                  </div>
                )
              )}
            </div>
            <Link
              to="/maternity"
              className="mt-9 inline-flex items-center gap-2 rounded-md bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-900 transition-all hover:bg-gold-400"
            >
              Explore Maternity Care
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={140} className="relative">
            <div className="overflow-hidden rounded-2xl shadow-card-lg">
              <img
                src={IMAGES.motherNewborn}
                alt="Mother holding her newborn baby"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 left-6 rounded-xl bg-white p-5 shadow-card-lg lg:-left-8">
              <p className="font-serif text-3xl font-semibold text-navy-900">10,000+</p>
              <p className="mt-0.5 text-sm text-navy-800/70">safe deliveries &amp; counting</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Doctors preview */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Our Doctors</p>
              <h2 className="mt-4 max-w-xl text-4xl font-semibold text-navy-900 sm:text-[2.6rem]">
                Meet the specialists behind our care
              </h2>
            </div>
            <Link to="/doctors" className="btn-outline-navy shrink-0">
              All Doctors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {DOCTORS.map((doc, i) => (
              <Reveal key={doc.name} delay={i * 120}>
                <div className="group overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-shadow hover:shadow-card-lg">
                  <div className="overflow-hidden">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-8">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-600">
                      {doc.roles.join(' · ')}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-navy-900">{doc.name}</h3>
                    <p className="mt-1 text-[15px] font-medium text-navy-800/60">
                      {doc.qualifications}
                    </p>
                    <p className="mt-4 text-[15px] leading-relaxed text-navy-800/75">{doc.bio}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities strip */}
      <section className="bg-surface-50 py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Hospital Facilities</p>
            <h2 className="mt-4 text-4xl font-semibold text-navy-900 sm:text-[2.6rem]">
              Everything your treatment needs, on site
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              [FlaskConical, 'Laboratory', 'Fast in-house pathology — most reports the same day.'],
              [BedDouble, 'Patient Wards', 'Clean, comfortable indoor facility with 24×7 nursing.'],
              [Pill, 'Medical Store', 'Genuine medicines available instantly, day and night.'],
            ].map(([Icon, title, text], i) => {
              const I = Icon as typeof FlaskConical;
              return (
                <Reveal key={title as string} delay={i * 100}>
                  <div className="h-full rounded-2xl border border-navy-100 bg-white p-8 text-center shadow-card">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <I className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-navy-900">{title as string}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-navy-800/70">
                      {text as string}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/facilities" className="btn-outline-navy">
              Explore Facilities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-hero-navy">
        <div className="container-x flex flex-col items-center gap-8 py-20 text-center lg:py-24">
          <Reveal>
            <Award className="mx-auto h-10 w-10 text-gold-400" />
            <h2 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight text-white sm:text-[2.6rem]">
              Your family's health deserves experienced hands
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
              Walk in during OPD hours, or book ahead and skip the wait.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="btn-primary bg-gold-500 text-navy-900 hover:bg-gold-400">
                Book an Appointment
              </Link>
              <a href={SITE.phoneSecondaryHref} className="btn-outline-light">
                <Phone className="h-4 w-4" />
                {SITE.phoneSecondary}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
