import { Link } from 'react-router-dom';

const largeJobCutoff = '2,000 sq. ft.';
export const largeJobPrice = (rate: number) => `Rs. ${rate} per sq. ft. for jobs over ${largeJobCutoff}`;
export const smallJobQuote = `For jobs up to ${largeJobCutoff}, request a quote.`;

const pricing = {
  recovery: ['Intensive Home Recovery Cleaning', 'From Rs. 45 per sq. ft. · Minimum Rs. 30,000', 'For long-vacant homes or heavy buildup. Includes the Premium Deep Clean + Floor Wash scope with extra cleaning effort.'],
  sofa: ['Sofa & Mattress Shampooing', 'Minimum Rs. 22,000', 'Send photos, sofa seating capacity or mattress sizes, and your location for a quote.'],
  carpet: ['Carpet Shampooing', 'From Rs. 25 per sq. ft. · Minimum Rs. 30,000', 'Final pricing depends on soiling and the type and severity of stains. Send the carpet area, photos and your location.'],
  pressure: ['Outdoor Pressure Washing', 'Minimum Rs. 30,000', 'Send the approximate area, photos of the surface and your location for a quote.'],
  floor: ['Floor Cleaning', 'From Rs. 25 per sq. ft. · Minimum Rs. 30,000', 'Send the floor type, approximate area, photos and your location.'],
  pantry: ['Pantry Cupboard Interior Cleaning', 'Per linear ft: Rs. 800 base · Rs. 1,000 wall · Rs. 1,600 both', 'The combined rate is for matching base and wall cupboard lengths. Washing glassware, dishes and other stored items is quoted separately.'],
  glass: ['Glass & Window Cleaning', 'From Rs. 22,000', 'Paint marks and hard-water stain removal are quoted separately. Send your location, floors, approximate height, photos and a short video of hard-to-reach areas. Let us know which sides need cleaning and if access may require a ladder or scaffolding.'],
  waxing: ['Floor Waxing & Buffing', 'Rs. 40 per sq. ft. · Minimum Rs. 30,000', 'We clean and dry the floor, apply your suitable wax or polish, let it dry, then buff. We do not move heavy furniture.'],
  washroom: ['Washroom Cleaning', 'Minimum Rs. 12,000', 'Send a short video of each washroom and your location. Hard-water stains on shower screens or other glass are quoted separately.'],
} as const;

type ServiceKey = keyof typeof pricing;

export function ServicePricing({ services }: { services: readonly ServiceKey[] }) {
  return (
    <section aria-label="Service pricing" className="bg-blue-50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-5 font-heading text-2xl font-bold text-gray-900">Service pricing</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((key) => {
            const [title, rate, details] = pricing[key];
            return (
              <article key={key} className="rounded-2xl border border-blue-100 bg-white p-5">
                <h3 className="font-heading text-lg font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 font-semibold text-gray-900">{rate}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{details}</p>
                <Link to="/contact" className="mt-4 inline-block font-medium text-brand-primary underline">
                  Request a quote<span className="sr-only"> for {title}</span>
                </Link>
              </article>
            );
          })}
        </div>
        <p className="mt-5 text-sm text-gray-700">Please include your location or a Google Maps pin with any quote request.</p>
      </div>
    </section>
  );
}
