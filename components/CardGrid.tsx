import type { ReactNode } from 'react'

export function CardGrid({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mx-auto max-w-5xl px-5 py-10">
    <h2 className="mb-5 text-3xl font-bold">{title}</h2>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
  </section>
}
