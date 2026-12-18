'use client'
import { products } from "@/app/products"
import { services } from "@/app/services"
import { useSearchParams } from "next/navigation"

export default function InquiryTopic() {
  const search = useSearchParams()
  const service = services.find((item) => item.slug === search.get('service'))
  const product = products.find((item) => item.id === search.get('product'))
  const topic = product ?? service
  return topic ? <p className="mt-4 rounded-lg border border-[#664b2d] bg-[#282018] px-4 py-3 text-sm font-semibold text-amber">{product ? 'Product' : 'Service'}: {topic.name}</p> : null
}