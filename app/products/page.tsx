import PageIntro from "@/components/PageIntro";
import ProductGrid from "@/components/ProductGrid";

const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const products = [
  { id: 'ev-charger', name: 'Wall-Mounted EV Charger', category: 'Home charging', image: '/product-0.webp', description: 'A compact charging station with a built-in cable for your garage or driveway.' },
  { id: 'duplex-outlet', name: 'Tamper-Resistant Outlet', category: 'Outlets', image: '/product-1.webp', description: 'A duplex outlet with built-in safety shutters and a clean white wall plate.' },
  { id: 'led-downlights', name: 'Slim LED Downlights', category: 'Lighting', image: '/product-2.webp', description: 'Low-profile recessed lights for kitchens, hallways, and other living spaces.' },
  { id: 'surge-protector', name: 'Whole-Home Surge Protector', category: 'Panel accessories', image: '/product-3.webp', description: 'Panel-mounted protection that helps guard appliances and electronics against power surges.' },
]
export default function ProductsPage() {
  return <>
    <PageIntro label="Product catalog" title="Electrical products" description="Find upgrades for your home. Select Buy to get contact details for pricing, availability, and installation." />
    <section aria-labelledby="catalog-title" className="border-b border-white/10 bg-[#131211] py-12 sm:py-16">
    <div className={wrap}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
        <h2 id="catalog-title" className="font-display text-2xl font-bold tracking-tight">Browse the catalog</h2>
        <span className="rounded-full border border-[#664b2d] bg-[#282018] px-3 py-1.5 text-sm font-semibold text-amber">{products.length} products</span>
      </div>
      <ProductGrid />
    </div>
    </section>
  </>
}