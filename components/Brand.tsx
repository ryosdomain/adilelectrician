import { Bolt, BoltIcon, Zap } from "lucide-react";
import Link from "next/link";

export default function Brand() {
  return <Link href="/" className="inline-flex min-h-12 shrink-0 items-center gap-2.5" aria-label="Voltline Electric home">
    <span className="grid size-9 place-items-center rounded-lg bg-amber text-[#171109]">
        {/* <Icon name="bolt" size={22} /> */}
        <Zap />
        </span>
    <span className="font-display text-[22px] leading-none font-bold tracking-[-.06em]">ADIL<span className="ml-1 text-amber">.</span><span className="mt-1 block text-[12px] leading-none font-semibold tracking-[.17em] text-[#c6c0b9]">ELECTRICIAN</span></span>
  </Link>
}