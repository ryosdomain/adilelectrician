import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import WhatsApp from "@/components/Icons/WhatsApp";
import { ArrowRight, X } from "lucide-react";
const whatsappAgents = [
  {
    name: "Mian Muhammad Adil",
    short: "Adil",
    initials: "MA",
    role: "Owner/Electrician",
    description: "Book a visit or discuss an electrical repair.",
    phone: "923249152616", // digits only, no +
    color: "bg-[#d9eee3] text-[#184c36]",
    message: "Hi Adil, I’d like to ask about an electrical service visit.",
  },
  {
    name: "Jordan Lee",
    short: "Jordan",
    initials: "JL",
    role: "Quotes & installations",
    description: "Talk through an upgrade or request an estimate.",
    phone: "", // add a number when you have one
    color: "bg-[#f5e5cc] text-[#644217]",
    message: "Hi Jordan, I’d like a quote for an electrical installation.",
  },
];

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const widget = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const agent = whatsappAgents[selected];

  function dismiss() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus({ preventScroll: true });
    function outside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !widget.current?.contains(event.target)
      )
        setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div
      ref={widget}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:right-6 sm:bottom-6"
    >
      <button
        ref={launcher}
        type="button"
        aria-label={open ? "Close WhatsApp contacts" : "Open WhatsApp contacts"}
        aria-expanded={open}
        aria-controls="whatsapp-contacts"
        onClick={() => (open ? dismiss() : setOpen(true))}
        className="ml-auto grid size-14 place-items-center rounded-full border border-[#8cf1b1] bg-[#4ce38c] text-[#102a1d] shadow-[0_8px_30px_#0008] transition-colors hover:bg-[#89efad] focus-visible:outline-white sm:size-16"
      >
        {open ? (
          <span className="text-2xl">✕</span>
        ) : (
          <WhatsApp className="size-8" />
        )}
      </button>
      <section
        id="whatsapp-contacts"
        role="dialog"
        aria-labelledby="whatsapp-title"
        hidden={!open}
        className="absolute right-0 bottom-[calc(100%+12px)] max-h-[calc(100dvh-7rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-2xl border border-white/20 bg-[#191b19] shadow-[0_16px_50px_#000b]"
      >
        <div className="flex items-start gap-3 bg-[#154532] p-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#4ce38c] text-[#102a1d]">
            <WhatsApp className="size-6" />
          </span>
          <div className="min-w-0 flex-1">
            <h2
              id="whatsapp-title"
              className="font-display text-lg leading-tight font-bold"
            >
              Chat on WhatsApp
            </h2>
            <p className="mt-1 text-sm text-[#e1f3e8]">
              Choose the right person for your question.
            </p>
          </div>
          <button
            ref={closeButton}
            type="button"
            aria-label="Close WhatsApp contacts"
            onClick={dismiss}
            className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-white/15"
          >
            <X />
          </button>
        </div>
        <div className="p-3">
          <ul className="grid gap-1.5" aria-label="WhatsApp agents">
            {whatsappAgents.map((item, index) => (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={selected === index}
                  onClick={() => setSelected(index)}
                  className={`flex min-h-14 w-full items-center gap-3 rounded-lg border px-2.5 py-2 text-left transition-colors ${selected === index ? "border-[#6ab38c] bg-[#22362b]" : "border-white/12 bg-[#212321] hover:border-[#6ab38c]"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold ${item.color}`}
                  >
                    {item.initials}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">{item.name}</span>
                    <span className="block text-sm text-[#dedfdb]">
                      {item.role}
                    </span>
                  </span>
                  <span
                    className={
                      selected === index ? "text-[#a4efbf]" : "text-[#dedfdb]"
                    }
                  >
                    <ArrowRight />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="px-1 pt-3">
            <p
              aria-live="polite"
              className="text-sm leading-snug text-[#dedfdb]"
            >
              {agent.description}
            </p>
            {agent.phone ? (
              <a
                href={`https://wa.me/${agent.phone}?text=${encodeURIComponent(agent.message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#4ce38c] px-3 text-center text-sm font-bold text-[#102a1d] hover:bg-[#89efad]"
              >
                <WhatsApp className="size-5" />
                Talk to {agent.short}
              </a>
            ) : (
              <p className="mt-3 text-sm text-[#dedfdb]">
                {agent.short} isn’t available on WhatsApp yet.
              </p>
            )}
            <Link
              href="/contact#map"
              onClick={dismiss}
              className="mt-2 flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/25 px-3 text-center text-sm font-bold text-[#a4efbf] hover:border-[#a4efbf]"
            >
              View map &amp; directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
