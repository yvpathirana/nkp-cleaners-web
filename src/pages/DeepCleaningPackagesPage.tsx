import { ServicePricing } from '../components/ServicePricing';
import { largeJobPrice, smallJobQuote } from '../utils/packagePricing';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  CheckCircleIcon,
  SparklesIcon,
  ShieldCheckIcon,
  HomeIcon,
  DropletIcon,
  SprayCanIcon,
  ThermometerIcon,
  BedDoubleIcon,
  GemIcon
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { routeSeoData } from '../seo/seoConfig';
import { HeroSection } from '../components/HeroSection';
import { BookingCTA } from '../components/BookingCTA';

interface CleaningPackageProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  price: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
}

function CleaningPackage({
  icon: Icon,
  title,
  subtitle,
  price,
  features,
  highlight,
  badge
}: CleaningPackageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`bg-white rounded-2xl p-6 md:p-8 border relative h-full ${
        highlight ? 'border-2 border-brand-primary shadow-xl shadow-brand-primary/10' : 'border-gray-100'
      }`}
    >
      {(badge || highlight) && (
        <span className="absolute -top-3 left-6 bg-brand-primary text-white text-xs font-semibold px-3 py-1 rounded-full">
          {badge || 'Popular Choice'}
        </span>
      )}
      <div className="w-14 h-14 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-5">
        <Icon className="w-7 h-7 text-brand-primary" />
      </div>
      <h3 className="font-heading font-bold text-gray-900 text-xl mb-2">
        {title}
      </h3>
      <p className="text-brand-primary font-medium text-sm mb-4">{subtitle}</p>
      <p className="text-gray-900 font-bold text-2xl mb-5">{price}</p>
      <ul className="space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-gray-600 text-sm">
            <CheckCircleIcon className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function DeepCleaningPackagesPage() {
  return (
    <>
      <SEOHead data={routeSeoData['/deep-cleaning-packages']} />

      <HeroSection
        title="Deep Cleaning Packages"
        subtitle="Choose the level of care your space needs. Our deep cleaning packages are designed for enhanced home hygiene, full floor washing, steam and high-touch cleaning, and meticulous home detailing."
        showBookingButtons
        backgroundVariant="gradient"
      />



      {/* Packages */}
      <section id="home-deep-cleaning" tabIndex={-1} className="scroll-mt-24 bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Deep Cleaning Packages
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Choose the cleaning scope that suits your home, from essential cleaning to detailed surfaces and upholstery shampooing.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
            <CleaningPackage
              icon={HomeIcon}
              title="Package 1"
              subtitle="Essential Home Deep Clean"
              price={largeJobPrice(22)}
              features={[
                'Cobweb removal',
                'Washroom cleaning',
                'Dusting of all exterior surfaces',
                'Ceiling lights exterior cleaning',
                'Fan exterior cleaning',
                'Bed & sofa vacuuming',
                'Kitchen external surface cleaning',
                'Glass & window cleaning',
                'Floor mopping'
              ]}
            />
            <CleaningPackage
              icon={DropletIcon}
              title="Package 2"
              subtitle="Premium Deep Clean + Floor Wash"
              price={largeJobPrice(35)}
              highlight
              badge="Most Popular"
              features={[
                'Everything in Package 1',
                'Full floor washing'
              ]}
            />
            <CleaningPackage
              icon={ShieldCheckIcon}
              title="Package 3"
              subtitle="Deep Clean + Steam & High-Touch Cleaning"
              price={largeJobPrice(55)}
              features={[
                'Everything in Package 2',
                'Steam cleaning of suitable mattresses, sofas and upholstery',
                'Wipe-down of high-touch areas such as switches and handles',
                'High-temperature floor cleaning on suitable surfaces'
              ]}
            />
            <CleaningPackage
              icon={GemIcon}
              title="Package 4"
              subtitle="Precision Home Detailing"
              price="From Rs. 80 per sq. ft."
              badge="Site Inspection Required"
              features={[
                'Everything in Package 2',
                'Dedicated brush cleaning of corners, edges and skirting boards',
                'Detailed cleaning of door frames, handles, hinges and window tracks',
                'Removal of small, safely removable paint marks and residue from glass',
                'Interior cleaning of safely detachable light covers',
                'Detailed cleaning of furniture exteriors, gaps and joints',
                'Targeted scrubbing of stubborn removable buildup in kitchens, washrooms and floors',
                'Detailed kitchen cupboard exterior cleaning and accessible washroom grout cleaning',
                'Sofa, mattress and suitable upholstery shampooing',
                'Supervisor-led final inspection',
                'Final pricing determined by our supervisor after a site inspection'
              ]}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 bg-blue-50 border border-blue-100 rounded-2xl p-6 md:p-8"
          >
            <h3 className="font-heading font-semibold text-gray-900 text-center mb-4">
              Important Notes
            </h3>
            <ul className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
              <li>
                <strong className="text-gray-900">Standard cleaning (Packages 1–3):</strong>{' '}
                Surface wiping, vacuuming of accessible gaps and standard scrubbing in kitchens and washrooms are included. Additional brush detailing is performed only if time permits and is not guaranteed.
              </li>
              <li>
                <strong className="text-gray-900">Window glass:</strong>{' '}
                Professional glass washing and squeegee cleaning are included. Minor, easily removable paint marks and residue are addressed under Packages 1–3 only if time permits. Package 4 includes targeted removal where safe.
              </li>
              <li>
                <strong className="text-gray-900">Extensive glass areas:</strong>{' '}
                Properties with unusually large glass areas, old hardened paint deposits or full glass scraping requirements are quoted separately based on the additional time and labour required.
              </li>
              <li>
                <strong className="text-gray-900">Specialist services:</strong>{' '}
                Hard water stain removal, extensive paint and adhesive removal, specialist stain removal, scratch repairs and pantry cupboard interior cleaning are quoted separately. Permanent stains, discoloration and surface damage may remain after cleaning.
              </li>
              <li>
                <strong className="text-gray-900">Light fittings:</strong>{' '}
                Packages 1–3 cover exterior cleaning only. Package 4 includes cleaning inside safely detachable covers with power isolated. Electrical wiring work is not included.
              </li>
              <li>
                <strong className="text-gray-900">Pricing:</strong>{' '}
                Packages 1–3: {smallJobQuote} Final pricing may vary based on property condition and work required. Package 4 requires a supervisor’s site inspection before the quotation is finalized.
              </li>
              <li>
                <strong className="text-gray-900">To get a quote:</strong>{' '}
                Please send your location, approximate floor area, preferred package and a few photos or videos, especially of large glass areas or heavy buildup. For Package 4, request a supervisor’s visit. We’ll confirm one total before booking, including standard transport within our service area.
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Add-ons / Related Services */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Paired With Deep Cleaning
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Additional services can be requested where they are not already included in your selected package.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: SprayCanIcon,
                title: 'Sofa Cleaning',
                text: 'Deep shampooing and stain removal for fabric upholstery.'
              },
              {
                icon: BedDoubleIcon,
                title: 'Mattress Cleaning',
                text: 'Vacuuming, shampooing, and steam sanitization for better sleep.'
              },
              {
                icon: SparklesIcon,
                title: 'Floor Restoration',
                text: 'Red cement and titanium floor polishing for a renewed shine.'
              },
              {
                icon: ThermometerIcon,
                title: 'High-Touch Sanitization',
                text: 'Antiseptic wipe-down of switches, handles, rails, and furniture.'
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
                >
                  <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-brand-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <ServicePricing id="home-recovery" heading="For long-vacant homes" services={['recovery']} />
      <BookingCTA />
    </>
  );
}
