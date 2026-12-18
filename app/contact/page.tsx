import InquiryTopic from "@/components/InquiryTopic";
import PageIntro from "@/components/PageIntro";
import { Suspense } from "react";
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-amber px-5 py-2.5 text-sm font-bold text-[#171109] transition hover:bg-[#ffd489]'

export default function ContactPage() {
  return <>
    <PageIntro label="Contact" title="Contact & directions" description="Serving Austin and nearby communities. The map shows the service area, not an office location." />
      <section className="bg-[#101010] py-12 sm:py-16">
        <div className={`${wrap} grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight">Business details</h2>
            <Suspense fallback={null}><InquiryTopic /></Suspense>
            <address className="mt-7 space-y-4 border-t border-white/12 pt-5 not-italic">
              <p className="text-sm font-semibold text-amber">Sample business details</p>
              {[
                ['phone', '(512) 555-0142', 'Phone'],
                ['mail', 'hello@voltline.example', 'Email'],
                ['pin', 'Austin, TX and nearby communities', 'Service area'],
                ['clock', 'Mon–Fri, 8 AM–6 PM', 'Business hours'],
              ].map(([icon, text, label]) => <div key={icon} className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#664b2d] bg-[#282018] text-amber">
                    {/* <Icon name={icon} size={18} /> */}
                </span>
                <div><p className="text-sm font-semibold">{label}</p><p className="text-sm text-muted">{text}</p></div>
              </div>)}
            </address>
          </div>
          <div id="map" className="min-w-0 self-start overflow-hidden rounded-xl border border-white/12 bg-[#191817]">
            <div className="flex items-center gap-3 p-4 sm:px-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#664b2d] bg-[#282018] text-amber">
                {/* <Icon name="pin" size={20} /> */}
              </span>
              <div><h3 className="font-display text-xl font-bold tracking-tight">Austin, Texas</h3><p className="text-sm text-muted">Service area map</p></div>
            </div>
            <iframe title="Google Maps showing Austin, Texas" src="https://maps.google.com/maps?q=Austin%2C%20TX&amp;z=11&amp;output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[300px] w-full border-y border-white/12 bg-[#242322] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-amber sm:h-[360px]" />
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
              <p className="text-sm text-muted">Directions are to Austin, not a business address.</p>
              <a href="https://www.google.com/maps/dir/?api=1&amp;destination=Austin%2C%20TX" target="_blank" rel="noopener noreferrer" className={primary}>Get Directions 
              {/* <Icon name="directions" size={17} /> */}
              <span className="sr-only"> to Austin (opens in a new tab)</span></a>
            </div>
          </div>
        </div>
      </section>

  </>
}