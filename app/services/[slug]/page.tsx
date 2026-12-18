// app/services/[slug]/page.tsx
import { notFound } from "next/navigation"
import { services } from "@/app/services"
import ServicePage from "@/components/ServicePage"
import { Suspense } from "react"

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

// 1. Keep Page synchronous so it renders the Suspense shell immediately
export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <ServiceContent params={params} />
    </Suspense>
  )
}

// 2. Unwrap params and trigger notFound() inside the Suspense boundary
async function ServiceContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) notFound()

  return <ServicePage service={service} />
}
