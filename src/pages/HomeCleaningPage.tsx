import { HardHatIcon, HomeIcon, SparklesIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { routeSeoData } from '../seo/seoConfig';
import { HeroSection } from '../components/HeroSection';
import { ServiceCard } from '../components/ServiceCard';
import { BookingCTA } from '../components/BookingCTA';

const packageChoices = [
  {
    title: 'Home & Apartment Deep Cleaning',
    description: 'Your home is in regular use and needs a thorough clean.',
    icon: HomeIcon,
    link: '/deep-cleaning-packages#home-deep-cleaning',
  },
  {
    title: 'Intensive Home Recovery Cleaning',
    description: 'Your home has been vacant for a long time or has heavy dust, dirt or grime buildup.',
    icon: SparklesIcon,
    link: '/deep-cleaning-packages#home-recovery',
  },
  {
    title: 'Post-Construction Cleaning',
    description: 'Your home needs cleaning after building or renovation work.',
    icon: HardHatIcon,
    link: '/post-construction-cleaning#post-construction-packages',
  },
];

export function HomeCleaningPage() {
  return (
    <>
      <SEOHead data={routeSeoData['/home-cleaning']} />
      <HeroSection
        title="House & Apartment Deep Cleaning"
        subtitle="Which best describes your home?"
        backgroundVariant="gradient"
      />
      <section id="home-cleaning-choices" tabIndex={-1} className="scroll-mt-24 bg-white py-12" aria-label="Choose a cleaning package">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {packageChoices.map((item) => <ServiceCard key={item.title} {...item} />)}
          </div>
          <p className="mt-8 text-center text-gray-700">Not sure? Send us a few photos and we’ll help you choose.</p>\n          <p className="mt-3 text-center text-gray-700">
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
