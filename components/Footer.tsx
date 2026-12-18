import { ArrowDown } from "lucide-react";
import Brand from "./Brand";
import Link from "next/link";
const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
export default function Footer() {
  return (
    <footer className="bg-[#101010] py-6">
      <div
        className={`${wrap} flex flex-wrap items-center justify-between gap-4`}
      >
        <Brand />
        <p className="text-sm text-muted">
          © 2026 <Link className="text-amber hover:text-amber-400" href={"/"}>adilelectrician.com</Link> by{" "}
          <Link className="text-amber hover:text-amber-400" href={"ryosdomain.netlify.app"}>Ryo"s Domain </Link>
        </p>
        <a
          href="#main-content"
          className="flex min-h-11 items-center gap-2 rounded text-sm text-amber"
        >
          Back to top{" "}
          <span className="rotate-180">
            <ArrowDown />
          </span>
        </a>
      </div>
    </footer>
  );
}
