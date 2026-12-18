import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
export default function PageIntro({ label, title, description }: { label: string; title: string; description: string }) {
  return <section className="border-b border-white/12 bg-[#171513] bg-[radial-gradient(ellipse_at_top_right,#382617,transparent_62%)] pb-10 sm:pb-14">
    <div className={wrap}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 py-3 text-sm text-muted">
        <Link href="/" className="inline-flex min-h-11 items-center hover:text-amber">Home</Link>
        {/* <Icon name="right" size={15} /> */}
        <ChevronRight size={"16px"} />
        <span aria-current="page" className="text-amber">{label}</span>
      </nav>
      <p className="mt-3 flex items-center gap-3 text-sm font-bold tracking-[.14em] text-amber uppercase"><span className="h-px w-6 bg-amber/70" />Voltline Electric</p>
      <h1 className="mt-3 font-display text-[clamp(2.7rem,6vw,5.5rem)] leading-[.98] font-bold tracking-[-.07em]">{title}<span className="text-amber">.</span></h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
    </div>
  </section>
}