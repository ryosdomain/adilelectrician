import PageIntro from "@/components/PageIntro";
import ServiceCarousel from "@/components/ServiceCarousel";

export default function ServicesPage() {
  return <>
    <PageIntro label="Services" title="Electrical services" description="Repairs, installations, and upgrades for homes and businesses in Austin and nearby communities."  />
    <ServiceCarousel directory />
  </>
}