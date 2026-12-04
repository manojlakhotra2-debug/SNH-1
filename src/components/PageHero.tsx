import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, description, image, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-30"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/80 to-navy-900/40" />
      <div className="container-x relative py-20 sm:py-24 lg:py-28">
        <nav className="flex items-center gap-2 text-[13px] text-white/60" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-white/90">{eyebrow}</span>
        </nav>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-[3.4rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{description}</p>
        )}
        {children}
      </div>
    </section>
  );
}
