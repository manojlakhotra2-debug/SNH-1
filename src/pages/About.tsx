import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, HeartHandshake, Phone, CheckCircle2 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { SITE, STATS, IMAGES, DOCTORS } from '@/lib/site';

const VALUES = [
  {
    icon: HeartHandshake,
    title: 'Patient First',
    text: 'Every decision begins with what is right for the patient — never the other way around.',
  },
  {
    icon: CheckCircle2,
    title: 'Honest Medicine',
    text: 'Clear diagnoses, only the investigations that are needed, and charges explained upfront.',
  },
  {
    icon: Target,
    title: 'Clinical Excellence',
    text: 'Two senior doctors with decades of experience personally supervise all treatment.',
  },
  {
    icon: Eye,
    title: 'Dignity & Privacy',
    text: 'Comfortable wards, discreet consultations and respectful care for every family.',
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A neighbourhood nursing home with a hospital's conscience"
        description="Three decades of trusted, personal healthcare on G.T. Road, Ludhiana."
        image={IMAGES.buildingDay}
      />

      {/* Story */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-navy-900 sm:text-[2.6rem]">
              Built on trust, one family at a time
            </h2>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-navy-800/80">
              <p>
                Singla Nursing Home began with a simple conviction: that good
                medicine is personal. When Dr. Sham Sunder and Dr. (Mrs.) Anju
                Singla established the nursing home near Salem Tabri on G.T. Road,
                they promised that every patient — whether visiting for a routine
                fever or delivering a first child — would be seen, heard and
                treated by the doctors themselves.
              </p>
              <p>
                Today, that promise has grown into one of Ludhiana's most trusted
                nursing homes. Tens of thousands of patients have walked through
                our OPD; more than ten thousand babies have been delivered here.
                Many of our patients now bring their children — and their
                children's children.
              </p>
              <p>
                We remain what we were on day one: a clean, quiet, well-equipped
                nursing home where the doctor knows your name, your history and
                your family.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-5">
            <img
              src={IMAGES.clinicModern}
              alt="Modern clinic building"
              className="aspect-[3/4] w-full rounded-2xl object-cover shadow-card"
              loading="lazy"
            />
            <img
              src={IMAGES.corridor}
              alt="Clean hospital corridor"
              className="mt-10 aspect-[3/4] w-full rounded-2xl object-cover shadow-card"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-900 py-16">
        <div className="container-x grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`text-center ${i > 0 ? 'lg:border-l lg:border-white/10' : ''}`}
            >
              <p className="font-serif text-4xl font-semibold text-gold-400 sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.14em] text-white/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & values */}
      <section className="bg-surface-50 py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Our Philosophy</p>
            <h2 className="mt-4 text-4xl font-semibold text-navy-900 sm:text-[2.6rem]">
              The values we practise daily
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="h-full rounded-2xl border border-navy-100 bg-white p-8 shadow-card transition-transform duration-300 hover:-translate-y-1">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-navy-900">{v.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-navy-800/70">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Leadership</p>
            <h2 className="mt-4 text-4xl font-semibold text-navy-900 sm:text-[2.6rem]">
              The doctors who lead our home
            </h2>
          </Reveal>
          <div className="mx-auto mt-14 max-w-4xl space-y-8">
            {DOCTORS.map((doc, i) => (
              <Reveal key={doc.name} delay={i * 100}>
                <div className="flex flex-col items-start gap-7 rounded-2xl border border-navy-100 bg-white p-8 shadow-card sm:flex-row sm:items-center">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="h-36 w-36 shrink-0 rounded-2xl object-cover object-top shadow-card"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-600">
                      {doc.roles.join(' · ')}
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold text-navy-900">{doc.name}</h3>
                    <p className="mt-0.5 text-[15px] font-medium text-navy-800/60">
                      {doc.qualifications} · {doc.experience}
                    </p>
                    <p className="mt-3 text-[15px] leading-relaxed text-navy-800/75">{doc.bio}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-hero-navy">
        <div className="container-x flex flex-col items-center gap-7 py-20 text-center">
          <h2 className="max-w-2xl text-4xl font-semibold text-white sm:text-[2.6rem]">
            Come and experience the difference of personal care
          </h2>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link to="/contact" className="btn-primary bg-gold-500 text-navy-900 hover:bg-gold-400">
              Book an Appointment
            </Link>
            <a href={SITE.phonePrimaryHref} className="btn-outline-light">
              <Phone className="h-4 w-4" />
              {SITE.phonePrimary}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
