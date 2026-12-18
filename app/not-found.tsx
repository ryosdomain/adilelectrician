import PageIntro from "@/components/PageIntro";
import Link from "next/link";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-amber px-5 py-2.5 text-sm font-bold text-[#171109] transition hover:bg-[#ffd489]";
const secondary =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/25 bg-[#181818]/70 px-5 py-2.5 text-sm font-semibold transition hover:border-amber hover:text-amber";

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
export default function NotFound() {
  return (
    <>
      <PageIntro
        label="Not found"
        title="Page not found"
        description="The address may have changed. Head back to the homepage or browse our services."
      />
      <div className={`${wrap} flex flex-wrap gap-3 py-10`}>
        <Link href="/" className={primary}>
          Back to Home
          {/* <Icon name="arrow" size={17} /> */}
        </Link>
        <Link href="/services" className={secondary}>
          Browse Services
        </Link>
      </div>
    </>
  );
}
