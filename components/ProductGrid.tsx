import Link from 'next/link'
import React from 'react'
import ProductImage from './ProductImage'
import { products } from '@/app/products'
import { MoveRight, ShoppingBagIcon } from 'lucide-react'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/25 bg-[#181818]/70 px-5 py-2.5 text-sm font-semibold transition hover:border-amber hover:text-amber'


const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`
function ProductGrid() {
  return <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => <li key={product.id} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/12 bg-[#191817]">
          <div className="relative grid aspect-[3/2] place-items-center overflow-hidden border-b border-white/12 bg-[#282018] text-amber">
           
            <ShoppingBagIcon size={32} />
            <ProductImage src={asset(product.image)} />
          </div>
          <div className="flex flex-1 flex-col p-4 xl:p-5">
            <p className="text-sm font-medium text-amber">{product.category}</p>
            <h3 className="mt-1 font-display text-xl leading-tight font-bold tracking-tight">{product.name}</h3>
            <p className="mt-2 mb-5 text-sm leading-relaxed text-muted">{product.description}</p>
            <Link href={`/contact?product=${product.id}`} aria-label={`Buy ${product.name} — contact details`} className={`${secondary} mt-auto justify-between`}>Buy
             {/* <Icon name="arrow" size={17} /> */}
             <MoveRight size={16}  />
             </Link>
          </div>
        </li>)}
  </ul>
}

export default ProductGrid