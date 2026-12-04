import { Link } from 'react-router-dom';
import { Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import { SITE, SERVICES, IMAGES } from '@/lib/site';

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Medical Services"
        title="Comprehensive services for every stage of family life"
        description="Physician care, chest medicine, complete maternity services, vaccination and more — under one roof."
        image={IMAGES.consultation}
      />

      <section className="py-20 lg:py-28">
        <div className="container-x space-y-20 lg:space-y-28">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            const reversed = i % 2 === 1;
            return (
              <Reveal key={service.title}>
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className={reversed ? 'lg:order-2' : ''}>
                    <div className="overflow-hidden rounded-2xl shadow-card-lg">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className={reversed ? 'lg:order-1' : ''}>
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                        <Icon className="h-7 w-7" />
                      </span>
                      <span className="font-serif text-sm font-semibold text-navy-300">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h2 className="mt-5 text-3xl font-semibold text-navy-900 sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-[17px] leading-relaxed text-navy-800/80">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {service.points.map((p) => (
                        <li key={p} className="flex items-center gap-3 text-[15.5px] text-navy-800">
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-600" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      state={{ department: service.title }}
                      className="btn-outline-navy mt-8"
                    >
                      Book for {service.title}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-surface-50">
        <div className="container-x flex flex-col items-center gap-6 py-16 text-center">
          <h2 className="max-w-2xl text-3xl font-semibold text-navy-900 sm:text-4xl">
            Need help choosing the right service?
          </h2>
          <p className="max-w-xl text-[17px] text-navy-800/75">
            Speak to our front desk — we will help you book with the right doctor.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href={SITE.phonePrimaryHref} className="btn-primary">
              <Phone className="h-4 w-4" />
              {SITE.phonePrimary}
            </a>
            <Link to="/contact" className="btn-outline-navy">
              Book Online
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
