import { motion } from 'framer-motion';
import {
  ShieldCheckIcon,
  ClockIcon,
  UsersIcon,
  AwardIcon,
  WashingMachineIcon,
  PackageIcon,
  HardHatIcon
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { routeSeoData } from '../seo/seoConfig';
import { HeroSection } from '../components/HeroSection';
import { ServiceCard } from '../components/ServiceCard';
import { ColorCodingSystem } from '../components/ColorCodingSystem';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { AreasWeServe } from '../components/AreasWeServe';
import { BookingCTA } from '../components/BookingCTA';
export function HomePage() {
  return (
    <>
      <SEOHead data={routeSeoData['/']} />


      {/* Hero */}
      <HeroSection
        title="Professional Cleaning Services in Piliyandala and Nearby Areas"
        subtitle="NKP Cleaners provides reliable cleaning for homes, apartments, offices, and commercial properties across Piliyandala, Colombo, Panadura, Horana, and nearby areas. Tell us what needs cleaning and where you are located, and we’ll provide a tailored quotation."
        showBookingButtons
        backgroundVariant="gradient" />


      {/* Services Overview */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true,
              margin: '-50px'
            }}
            transition={{
              duration: 0.5
            }}
            className="text-center mb-14">

            <span className="inline-block text-brand-primary text-sm font-medium tracking-wide uppercase mb-2">
              What We Offer
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cleaning Services for Homes and Businesses
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Choose the service that matches your property, then contact our
              team for availability across the Piliyandala–Colombo–Panadura corridor.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard
              title="House & Apartment Deep Cleaning"
              description="Compare packages for lived-in or long-vacant homes."
              icon={PackageIcon}
              link="/home-cleaning#home-cleaning-choices" />
            <ServiceCard
              title="Post-Construction Cleaning"
              description="Cleaning after building or renovation, from floor-only work to a full cleanup."
              icon={HardHatIcon}
              link="/post-construction-cleaning#post-construction-packages" />
            <ServiceCard
              title="Individual Cleaning Services"
              description="Need one thing cleaned? Browse services for sofas, carpets, floors, windows, washrooms and more."
              icon={WashingMachineIcon}
              link="/services#individual-services" />
          </div>
        </div>
      </section>

      {/* Stats / Trust */}
      <section className="bg-brand-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.4
              }}
              className="text-center">

              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <ClockIcon className="w-6 h-6 text-brand-primary" />
              </div>
              <p className="font-heading text-3xl font-bold text-white">2+</p>
              <p className="text-gray-400 text-sm mt-1">Years Experience</p>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.4,
                delay: 0.1
              }}
              className="text-center">

              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <UsersIcon className="w-6 h-6 text-brand-primary" />
              </div>
              <p className="font-heading text-3xl font-bold text-white">500+</p>
              <p className="text-gray-400 text-sm mt-1">Happy Clients</p>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.4,
                delay: 0.2
              }}
              className="text-center">

              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <AwardIcon className="w-6 h-6 text-brand-primary" />
              </div>
              <p className="font-heading text-3xl font-bold text-white">
                1,200+
              </p>
              <p className="text-gray-400 text-sm mt-1">Projects Completed</p>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.4,
                delay: 0.3
              }}
              className="text-center">

              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <ShieldCheckIcon className="w-6 h-6 text-brand-primary" />
              </div>
              <p className="font-heading text-3xl font-bold text-white">100%</p>
              <p className="text-gray-400 text-sm mt-1">Satisfaction Rate</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Color Coding System */}
      <ColorCodingSystem />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Areas We Serve */}
      <AreasWeServe />

      {/* Booking CTA */}
      <BookingCTA />
    </>);

}
