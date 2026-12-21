import { Link } from 'react-router-dom';

const pricing = {
  recovery: ['Intensive Home Recovery Cleaning', 'From Rs. 45 per sq. ft. · Minimum service charge: Rs. 30,000', 'For long-vacant homes or heavy buildup. Includes the Premium Deep Clean + Floor Wash scope with extra cleaning effort. Send your location, approximate floor area and photos of the rooms that need the most attention.'],
  sofa: ['Sofa & Mattress Shampooing', 'Minimum service charge: Rs. 22,000', 'The total depends on the size, condition and staining. Send photos of each sofa and mattress, including stains, the number of seats per sofa or mattress sizes, and your location.'],
  carpet: ['Carpet Shampooing', 'From Rs. 25 per sq. ft. · Minimum service charge: Rs. 30,000', 'Final pricing depends on soiling and the type and severity of stains. Send the carpet area, photos and your location.'],
  pressure: ['Outdoor Pressure Washing', 'Minimum service charge: Rs. 30,000', 'Your quote depends on the area, surface type and amount of buildup. Send your location, approximate area in sq. ft. and a few photos, including any heavily stained areas.'],
  floor: ['Floor Cleaning', 'From Rs. 25 per sq. ft. · Minimum service charge: Rs. 30,000', 'Send the floor type, approximate area, photos and your location.'],
  pantry: ['Pantry Cupboard Interior Cleaning', 'Per linear ft: Rs. 800 base · Rs. 1,000 wall · Rs. 1,600 both', 'We measure the cupboards from left to right, not by square footage. Rates cover cupboard interiors only. Washing glassware, dishes or other items stored in the cupboards is not included, but can be added for an extra charge. Send the approximate cupboard lengths, photos and your location.'],
  glass: ['Glass & Window Cleaning', 'From Rs. 22,000', 'Paint removal is quoted separately based on severity. Hard-water stain removal is quoted separately based on the condition of the glass. Send your location, number of storeys, floors to clean, approximate height of the highest window, photos and a short video of hard-to-reach areas. Tell us whether you need the inside, outside or both sides cleaned, and whether ladders or scaffolding may be needed.'],
  waxing: ['Floor Waxing', 'Rs. 40 per sq. ft. · Minimum service charge: Rs. 30,000', 'We clean and dry the floor, apply the suitable floor wax or polish you provide, let it dry, then buff. The product is not included and we do not move heavy furniture. Send your location, approximate floor area, floor type if known, and photos.'],
  washroom: ['Washroom Cleaning', 'Minimum service charge: Rs. 12,000', 'Send a short video of each washroom and your location. Hard-water stains on shower screens or other glass are quoted separately.'],
} as const;

type ServiceKey = keyof typeof pricing;

const detailLinks: Partial<Record<ServiceKey, string>> = {
  sofa: '/sofa-mattress-cleaning#sofa-pricing',
  carpet: '/carpet-cleaning#carpet-pricing',
  pressure: '/pressure-washing#pressure-washing-pricing',
  floor: '/floor-restoration#floor-cleaning',
  waxing: '/floor-restoration#floor-waxing',
};

interface ServicePricingProps {
  services: readonly ServiceKey[];
  id?: string;
  heading?: string;
  directory?: boolean;
}

export function ServicePricing({ services, id, heading = 'Service pricing', directory = false }: ServicePricingProps) {
  return (
    <section id={id} tabIndex={id ? -1 : undefined} aria-label={heading} className="scroll-mt-24 bg-blue-50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-5 font-heading text-2xl font-bold text-gray-900">{heading}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((key) => {
            const [title, rate, details] = pricing[key];
            const detailLink = directory ? detailLinks[key] : undefined;
            return (
              <article key={key} className="rounded-2xl border border-blue-100 bg-white p-5">
                <h3 className="font-heading text-lg font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 font-semibold text-gray-900">{rate}</p>
                {!detailLink && <p className="mt-2 text-sm leading-relaxed text-gray-600">{details}</p>}
                <Link to={detailLink ?? "/contact"} className="mt-4 inline-block font-medium text-brand-primary underline">
                  {detailLink ? "View details" : "Request a quote"}<span className="sr-only"> for {title}</span>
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
