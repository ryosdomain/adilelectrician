"use client";

import { Eyebrow } from "@/components/Eyebrow";
import ProductGrid from "@/components/ProductGrid";
import ServiceCarousel from "@/components/ServiceCarousel";
import {
  ArrowRight,
  MoveRight,
  Zap,
  ShieldCheck,
  Clock,
  Receipt,
  MapPin,
  Navigation,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

const secondary =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/25 bg-[#181818]/70 px-5 py-2.5 text-sm font-semibold transition hover:border-amber hover:text-amber";
const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-amber px-5 py-2.5 text-sm font-bold text-[#171109] transition hover:bg-[#ffd489]";
const homeLinks = [
  {
    id: "about",
    to: "/about",
    icon: ShieldCheck,
    title: "About Us",
    description:
      "See how we work, from the first conversation to the final walkthrough.",
  },
  {
    id: "contact",
    to: "/contact",
    icon: Navigation,
    title: "Contact & directions",
    description:
      "Find our contact details, business hours, and Austin service-area map.",
  },
];
const trustIcons = {
  shield: ShieldCheck,
  clock: Clock,
  receipt: Receipt,
  pin: MapPin,
};
const trust = [
  {
    icon: "shield",
    title: "Safety comes first",
    text: "Careful work, down to the details",
  },
  {
    icon: "clock",
    title: "Flexible scheduling",
    text: "Plan a visit that works for you",
  },
  {
    icon: "receipt",
    title: "Clear estimates",
    text: "Know the scope before work begins",
  },
  {
    icon: "pin",
    title: "Austin & nearby",
    text: "For homes and local businesses",
  },
];
const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
function LegacyInquiryRedirect() {
  const search = useSearchParams();
  const router = useRouter();
  useEffect(() => {
    if (search.has("service") || search.has("product"))
      router.replace(`/contact?${search.toString()}`);
  }, [router, search]);
  return null;
}
export default function HomePage() {
  return (
    <>
      <Suspense fallback={null}>
        <LegacyInquiryRedirect />
      </Suspense>
      <section
        id="home"
        className="relative isolate overflow-hidden bg-[#191613]"
      >
        <img
          src={asset("/electrician.webp")}
          alt=""
          fetchPriority="high"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
          className="absolute inset-0 -z-30 h-full w-full object-cover object-[62%_46%] sm:object-[center_43%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,#0d0d0df5_0%,#0d0d0de8_30%,#0d0d0d8a_55%,#10101022_84%),linear-gradient(0deg,#1010109c,transparent_44%)] max-sm:bg-[linear-gradient(90deg,#0d0d0df5,#0d0d0da9)]"
        />
        <div
          className={`${wrap} relative flex min-h-133.75 flex-col justify-center py-18 lg:min-h-[555px]`}
        >
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[#936631] bg-[#231b13] px-3.5 py-2 text-sm font-semibold tracking-[.08em] text-amber">
              <span className="size-1.5 rounded-full bg-amber shadow-[0_0_12px_#ffb649]" />{" "}
              FAISALABAD, MALIKPUR · ELECTRICAL SERVICES
            </p>
            <h1 className="mt-5 max-w-[750px] font-display text-[clamp(3rem,6.25vw,6rem)] leading-[.97] font-bold tracking-[-.075em]">
              Electrical work
              <br /> <span className="text-amber">done right.</span>
            </h1>
            <p className="mt-6 max-w-[430px] text-base leading-relaxed text-[#ded9d3] sm:text-lg">
              Repairs, installations, and upgrades for homes and businesses
              across Austin.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <div className="flex w-full  min-[330px]:w-3/4 flex-col gap-3 sm:w-auto sm:flex-row">
                <Link href="/contact" className={primary}>
                  Contact & Directions
                  <MoveRight size={"16px"} />
                </Link>
                <Link href="/services" className={secondary}>
                  Explore Services
                  <MoveRight size={"16px"} />
                </Link>
              </div>
            </div>
          </div>
          <div
            className="absolute right-12 bottom-8 hidden items-center gap-3 border-l border-amber/70 bg-[#141210]/85 px-3 py-2 lg:flex"
            aria-hidden="true"
          >
            <Zap size={"16px"} />
            <span className="font-mono text-xs font-medium tracking-[.14em] text-[#e5dfd6]">
              RESIDENTIAL / COMMERCIAL
            </span>
          </div>
        </div>
      </section>

      <div className="border-y border-white/12 bg-[#171615]">
        <div
          className={`${wrap} grid grid-cols-1 gap-y-5 py-5 min-[450px]:grid-cols-2 lg:grid-cols-4 lg:gap-x-5 lg:py-6`}
        >
          {trust.map((item) => {
            const Icon = trustIcons[item.icon as keyof typeof trustIcons];

            return (
              <div
                key={item.title}
                className="flex items-center gap-3 lg:border-r lg:border-white/12 lg:last:border-r-0"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#664b2d] bg-[#282018] text-amber">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="mt-0.5 text-sm leading-snug text-muted">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ServiceCarousel />
      <section
        id="products"
        aria-labelledby="home-products-title"
        className="border-b border-white/10 bg-[#131211] py-12 sm:py-16"
      >
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow number="02">Product catalog</Eyebrow>
              <h2
                id="home-products-title"
                className="mt-3 font-display text-4xl leading-tight font-bold tracking-[-.06em] sm:text-5xl"
              >
                Electrical products<span className="text-amber">.</span>
              </h2>
              <p className="mt-2 max-w-lg text-base leading-relaxed text-muted">
                Find upgrades for your home. Select Buy for contact details and
                ask about pricing or installation.
              </p>
            </div>
            <Link href="/products" className={secondary}>
              View product catalog
              {/* <Icon name="arrow" size={17} /> */}
              <MoveRight size={"16px"} />
            </Link>
          </div>
          <ProductGrid />
        </div>
      </section>
      <section className="border-b border-white/10 bg-[#171615] py-12 sm:py-16">
        <div className={wrap}>
          <Eyebrow number="03">Explore Voltline</Eyebrow>
          <h2 className="mt-3 mb-6 font-display text-4xl font-bold tracking-[-.06em]">
            Plan your next project<span className="text-amber">.</span>
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {homeLinks.map(({ id, to, icon: Icon, title, description }) => (
              <li key={id} id={id}>
                <Link
                  href={to}
                  className="group flex h-full min-h-36 flex-col rounded-xl border border-white/12 bg-[#191817] p-5 transition-colors hover:border-amber"
                >
                  <span className="grid size-10 place-items-center rounded-lg border border-[#664b2d] bg-[#282018] text-amber">
                    <Icon size={18} />
                  </span>
                  <span className="mt-4 flex items-center justify-between gap-2 font-display text-xl font-bold tracking-tight">
                    {title}
                    <span className="text-amber">
                      {/* <Icon name="arrow" size={18} /> */}
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </span>
                  <span className="mt-1.5 text-sm leading-relaxed text-muted">
                    {description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
