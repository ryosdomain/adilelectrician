import Link from 'next/link'

export function Card({ title, text, href }: { title: string; text: string; href?: string }) {
  return <div className="rounded-xl border border-white/10 bg-[#191817] p-5">
    <h3 className="text-lg font-bold">{title}</h3>
    <p className="mt-2 text-muted">{text}</p>
    {href && <Link href={href} className="mt-3 inline-block text-amber">View details</Link>}
  </div>
}
