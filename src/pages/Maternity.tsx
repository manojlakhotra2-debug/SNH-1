import { Link } from 'react-router-dom';
import { Phone, ArrowRight, CheckCircle2, CalendarHeart, ShieldCheck, Baby } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { SITE, IMAGES, DOCTORS } from '@/lib/site';

const JOURNEY = [
  {
    icon: CalendarHeart,
    title: 'Antenatal Care',
    text: 'Scheduled checkups, scans and guidance through each trimester — with time for every question.',
  },
  {
    icon: Baby,
    title: 'Delivery',
    text: 'Safe normal deliveries and Caesarean sections in a dedicated labour room with an experienced team.',
  },
  {
    icon: ShieldCheck,
    title: 'After Birth',
    text: 'Newborn checks, feeding support, vaccination planning and postnatal follow-up for the mother.',
  },
];

const WOMENS_HEALTH = [
  'Adolescent gynaecological care',
  'Infertility evaluation & counselling',
  'Menstrual & hormonal disorders',
  'Menopause management',
  'Well-woman health checkups',
  'Cervical & breast health screening advice',
];

export default function Maternity() {
  const anju = DOCTORS[1];
  return (
    <>
      <PageHero
        eyebrow="Maternity & Women's Care"
        title="Safe hands for mothers — before, during and after birth"
        description="Led by Dr. (Mrs.) Anju Singla, our maternity wing has welcomed over 10,000 babies into Ludhiana families."
        image={IMAGES.ultrasound}
      />

      {/* Feature split */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our Maternity Programme</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-navy-900 sm:text-[2.6rem]">
              A calm, private place to welcome your baby
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-navy-800/80">
              Pregnancy should be a journey of joy, not anxiety. At Singla
              Nursing Home, Dr. Anju Singla personally follows mothers from the
              first confirmation through antenatal visits, delivery and
              postnatal care — supported by our nursing team, in-house
              laboratory and pharmacy.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Dedicated labour room',
                'Normal delivery & C-section',
                'Newborn care & weighing',
                'Lactation & feeding guidance',
                'Vaccination from day one',
                'Emergency obstetric care',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15.5px] text-navy-800">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/contact" state={{ department: 'Maternity & Women Care' }} className="btn-primary mt-9">
              Plan Your Delivery With Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-5">
            <img
              src={IMAGES.motherNewborn}
              alt="Mother holding her newborn"
              className="aspect-[3/4] w-full rounded-2xl object-cover shadow-card"
              loading="lazy"
            />
            <img
              src={IMAGES.newbornCheck}
              alt="Newborn examination"
              className="mt-10 aspect-[3/4] w-full rounded-2xl object-cover shadow-card"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-surface-50 py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">The Journey With Us</p>
            <h2 className="mt-4 text-4xl font-semibold text-navy-900 sm:text-[2.6rem]">
              Caring for you at every step
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {JOURNEY.map((step, i) => (
              <Reveal key={step.title} delay={i * 100}>
                <div className="relative h-full rounded-2xl border border-navy-100 bg-white p-8 shadow-card">
                  <span className="absolute right-7 top-7 font-serif text-5xl font-semibold text-navy-50">
                    {i + 1}
                  </span>
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <step.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-navy-900">{step.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-navy-800/70">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Women's health */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Gynaecology &amp; Fertility</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-navy-900 sm:text-[2.6rem]">
              Complete women's health, beyond pregnancy
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-navy-800/80">
              From a young woman's first visit to menopause care, and from
              fertility questions to hormonal concerns — our gynaecology OPD
              offers confidential, unhurried consultations.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {WOMENS_HEALTH.map((item) => (
                <li key={item} className="flex items-center gap-3 text-[15.5px] text-navy-800">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-2xl bg-navy-900 p-10 text-white shadow-card-lg">
              <img
                src={anju.image}
                alt={anju.name}
                className="h-28 w-28 rounded-2xl object-cover object-top"
                loading="lazy"
              />
              <p className="mt-6 font-serif text-3xl font-semibold">{anju.name}</p>
              <p className="mt-1 text-sm text-gold-400">{anju.qualifications}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">{anju.bio}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link to="/contact" state={{ doctor: anju.name }} className="btn-primary bg-gold-500 text-navy-900 hover:bg-gold-400">
                  Book a Consultation
                </Link>
                <a href={SITE.phoneSecondaryHref} className="btn-outline-light">
                  <Phone className="h-4 w-4" />
                  {SITE.phoneSecondary}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
