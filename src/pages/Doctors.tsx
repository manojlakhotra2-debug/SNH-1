import { Link } from 'react-router-dom';
import { Phone, Calendar, CheckCircle2, GraduationCap, Briefcase } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { SITE, DOCTORS, IMAGES } from '@/lib/site';

export default function Doctors() {
  return (
    <>
      <PageHero
        eyebrow="Our Doctors"
        title="Experienced specialists, personally involved in your care"
        description="Two senior doctors, decades of experience, one standard of care."
        image={IMAGES.doctorTablet}
      />

      <section className="py-20 lg:py-28">
        <div className="container-x space-y-16 lg:space-y-24">
          {DOCTORS.map((doc, idx) => (
            <Reveal key={doc.name}>
              <div
                className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-16 ${
                  idx % 2 === 1 ? 'lg:[direction:rtl]' : ''
                }`}
              >
                <div className="lg:col-span-5 lg:[direction:ltr]">
                  <div className="overflow-hidden rounded-2xl shadow-card-lg">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="aspect-[4/3] w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7 lg:[direction:ltr]">
                  <p className="eyebrow">{doc.roles.join(' · ')}</p>
                  <h2 className="mt-3 text-3xl font-semibold text-navy-900 sm:text-4xl">
                    {doc.name}
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-navy-800/70">
                    <span className="inline-flex items-center gap-2">
                      <GraduationCap className="h-4.5 w-4.5 h-5 w-5 text-brand-600" />
                      {doc.qualifications}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-brand-600" />
                      {doc.experience}
                    </span>
                  </div>
                  <p className="mt-5 text-[17px] leading-relaxed text-navy-800/80">{doc.bio}</p>

                  <div className="mt-7 rounded-2xl bg-surface-50 p-7">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-navy-900">
                      Areas of Expertise
                    </h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {doc.specialties.map((sp) => (
                        <li key={sp} className="flex items-center gap-2.5 text-[15px] text-navy-800">
                          <CheckCircle2 className="h-4.5 w-4.5 h-5 w-5 shrink-0 text-brand-600" />
                          {sp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                    <Link
                      to="/contact"
                      state={{ doctor: doc.name }}
                      className="btn-primary"
                    >
                      <Calendar className="h-4 w-4" />
                      Book with {doc.name.split(' ')[1] ? `Dr. ${doc.name.split(' ').slice(1).join(' ')}` : doc.name}
                    </Link>
                    <a href={SITE.phonePrimaryHref} className="btn-outline-navy">
                      <Phone className="h-4 w-4" />
                      Call {SITE.phonePrimary}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface-50">
        <div className="container-x flex flex-col items-center gap-6 py-16 text-center">
          <h2 className="max-w-2xl text-3xl font-semibold text-navy-900 sm:text-4xl">
            Not sure which specialist to see?
          </h2>
          <p className="max-w-xl text-[17px] text-navy-800/75">
            Call our front desk — we will guide you to the right doctor and a
            convenient time, usually on the same day.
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
