import { services } from "@/app/services";
import Link from "next/link";

export default function ServiceLinks({ items }: { items: typeof services }) {
  return <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
    {items.map((item) => <li key={item.slug}>
      <Link href={`/services/${item.slug}`} className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-white/12 bg-[#181818] px-4 py-2.5 text-sm font-semibold transition hover:border-amber hover:text-amber">
        {item.name}<span className="text-amber">
            {/* <Icon name="arrow" size={17} /> */}
            </span>
      </Link>
    </li>)}
  </ul>
}