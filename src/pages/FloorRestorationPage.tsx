import { SEOHead } from '../components/SEOHead';
import { routeSeoData } from '../seo/seoConfig';
import { HeroSection } from '../components/HeroSection';
import { BookingCTA } from '../components/BookingCTA';
import { ServicePricing } from '../components/ServicePricing';

// Keep the existing URL so links to the floor care page continue to work.
export function FloorRestorationPage() {
  return (
    <>
      <SEOHead data={routeSeoData['/floor-restoration']} />
      <HeroSection
        title="Floor Cleaning &amp; Waxing"
        subtitle="Choose floor cleaning for dirt and buildup, or waxing and buffing for a suitable floor that needs an even finish."
        backgroundVariant="gradient"
      />
      <ServicePricing id="floor-cleaning" heading="Cleaning" services={['floor']} />
      <ServicePricing id="floor-waxing" heading="Waxing and buffing" services={['waxing']} />
      <BookingCTA />
    </>
  );
}
