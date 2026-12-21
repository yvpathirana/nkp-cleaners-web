import { HardHatIcon, HomeIcon, SparklesIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { routeSeoData } from '../seo/seoConfig';
import { HeroSection } from '../components/HeroSection';
import { ServiceCard } from '../components/ServiceCard';
import { BookingCTA } from '../components/BookingCTA';

const packageChoices = [
  {
    title: 'Home Deep Cleaning',
    description: 'For a lived-in home that needs a thorough clean. Compare Essential, Premium with Floor Wash, and Steam & High-Touch Cleaning.',
    icon: HomeIcon,
    link: '/deep-cleaning-packages',
  },
  {
    title: 'Intensive Home Recovery Cleaning',
    description: 'For a home that has been vacant for a long time or has heavy buildup and needs more work than a standard deep clean.',
    icon: SparklesIcon,
    link: '/deep-cleaning-packages#home-recovery',
  },
  {
    title: 'Post-Construction Cleaning',
    description: 'For dust and residue after building or renovation. Compare floor-only cleaning, dust and finish cleaning, and the combined package.',
    icon: HardHatIcon,
    link: '/post-construction-cleaning',
  },
];

export function PackagesPage() {
  return (
    <>
      <SEOHead data={routeSeoData['/packages']} />
      <HeroSection
        title="House & Apartment Deep Cleaning Packages"
        subtitle="Is your home lived in, long-vacant, or newly renovated? Start with the option that fits."
        backgroundVariant="gradient"
      />
      <section className="bg-white py-12" aria-label="Choose a cleaning package">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {packageChoices.map((item) => <ServiceCard key={item.title} {...item} />)}
          </div>
          <p className="mt-8 text-center text-gray-700">
            Only need a sofa, washroom, floor or something else cleaned?{' '}
            <Link to="/services#individual-services" className="font-semibold text-brand-primary underline">
              See individual services
            </Link>.
          </p>
        </div>
      </section>
      <BookingCTA />
    </>
  );
}
