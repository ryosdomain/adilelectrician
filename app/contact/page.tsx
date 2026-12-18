import InquiryTopic from "@/components/InquiryTopic";
import LocationMap from "@/components/LocationMap";

import PageIntro from "@/components/PageIntro";
import { Suspense } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactDetails = [
  { icon: Phone, text: "+92 324 9152616", label: "Phone" },
  { icon: Mail, text: "hello@voltline.example", label: "Email" },
  { icon: MapPin, text: "Malikpur, Faisalabad and nearby areas", label: "Service area" },
  { icon: Clock, text: "Mon–Fri, 8 AM–6 PM", label: "Business hours" },
];
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'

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
              {contactDetails.map(({ icon: Icon, text, label }) => (
  <div key={label} className="flex items-center gap-3">
    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#664b2d] bg-[#282018] text-amber">
      <Icon size={18} />
    </span>
    <div>
      <p className="text-sm text-muted">{label}</p>
      <p className="font-bold">{text}</p>
    </div>
  </div>
))}
            </address>
          </div>
              <LocationMap />
          
        </div>
      </section>

  </>
}