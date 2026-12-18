"use client"
import { services } from "@/app/services"
import { Eyebrow } from "@/components/Eyebrow"
import ServiceLinks from "@/components/ServiceLinks"
import Link from "next/link"
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-amber px-5 py-2.5 text-sm font-bold text-[#171109] transition hover:bg-[#ffd489]'
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`
export default function ServicePage({ service }: { service: (typeof services)[number] }) {
  const contactTo = `/contact?service=${service.slug}`

  return <>
      <section className="border-b border-white/12 bg-[#171513] pb-12 sm:pb-16 lg:pb-20">
        <div className={wrap}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 py-3.5 text-sm text-muted">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-amber">Home</Link>
            {/* <Icon name="right" size={15} /> */}
            <Link href="/services" className="inline-flex min-h-11 items-center hover:text-amber">Services</Link>
            {/* <Icon name="right" size={15} /> */}
            <span aria-current="page" className="text-amber">{service.name}</span>
          </nav>
          <div className="grid items-center gap-8 pt-4 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:pt-8">
            <div>
              <p className="flex items-center gap-3 text-sm font-bold tracking-[.14em] text-amber uppercase"><span className="h-px w-6 bg-amber/70" />{service.type}</p>
              <h1 className="mt-4 font-display text-[clamp(2.7rem,6vw,5.5rem)] leading-[.98] font-bold tracking-[-.07em]">{service.name}<span className="text-amber">.</span></h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{service.description}</p>
              <Link href={contactTo} className={`${primary} mt-7`}>Contact about this service 
              {/* <Icon name="arrow" size={18} /> */}
              </Link>
            </div>
            <div className="relative grid aspect-4/3 place-items-center overflow-hidden rounded-2xl border border-[#765732] bg-[#282018] text-amber sm:aspect-[3/2]">
              {/* <Icon name="bolt" size={45} /> */}
              <img key={service.slug} src={asset(service.image)} alt="" onError={(event) => { event.currentTarget.hidden = true }} className="absolute inset-0 size-full object-cover" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/50 to-transparent" />
            </div>
          </div>
        </div>
      </section>
      <section className="border-b border-white/12 bg-[#101010] py-12 sm:py-16">
        <div className={`${wrap} grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14`}>
          <div>
            <Eyebrow number="01">Service overview</Eyebrow>
            <h2 className="mt-3 font-display text-4xl leading-tight font-bold tracking-[-.055em]">What to expect<span className="text-amber">.</span></h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">{service.overview}</p>
            <h3 className="mt-7 font-display text-xl font-bold">{service.question}</h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">{service.answer}</p>
          </div>
          <div className="self-start rounded-xl border border-white/12 bg-[#191817] p-5 sm:p-7">
            <h3 className="font-display text-2xl font-bold tracking-tight">What we can help with</h3>
            <ul className="mt-3 divide-y divide-white/12">
              {service.scope.map((item) => <li key={item} className="flex items-start gap-3 py-4 text-base leading-snug text-muted"><span className="text-amber">
                {/* <Icon name="bolt" size={18} /> */}
                </span>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="border-b border-white/12 bg-[#171615] py-12 sm:py-14">
        <div className={wrap}>
          <h2 className="mb-4 font-display text-3xl font-bold tracking-tight">Explore other services</h2>
          <ServiceLinks items={services.filter((item) => item.slug !== service.slug)} />
        </div>
      </section>
  </>
}