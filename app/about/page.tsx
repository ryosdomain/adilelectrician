import { Eyebrow } from "@/components/Eyebrow";
import PageIntro from "@/components/PageIntro";
const questions = [
  { title: 'What should I include in a quote request?', text: 'Tell us which service you need, where the property is, and what you’re noticing. For planned upgrades, include your preferred timing.' },
  { title: 'Do you work with both homes and businesses?', text: 'Yes. The service list covers residential work and light commercial projects for offices, shops, and similar spaces.' },
  { title: 'Can I ask about more than one service?', text: 'Yes. When you get in touch, let us know which job is most urgent and mention any other work you’d like to discuss.' },
]
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
export default function AboutPage() {
  return <>
    <PageIntro label="About" title="About Voltline Electric" description="We help Austin homeowners and businesses plan electrical repairs and upgrades, with clear estimates and a walkthrough when the work is done." />
      <section className="border-b border-white/10 bg-[#171615] py-14 sm:py-20">
        <div className={`${wrap} grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
          <div>
            <Eyebrow number="01">How it works</Eyebrow>
            <h2 className="mt-4 max-w-sm font-display text-4xl leading-[1.02] font-bold tracking-[-.06em] sm:text-5xl">From first call to final check<span className="text-amber">.</span></h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">Whether you’re fixing an issue or planning an upgrade, here’s what to expect.</p>
          </div>
          <ol className="divide-y divide-white/12 border-y border-white/12">
            {[
              ['Tell us what you need', 'Describe the issue or project and let us know your preferred timing.'],
              ['Review the estimate', 'We’ll talk through the scope and pricing before work starts.'],
              ['Walk through the work', 'We’ll explain what changed and answer your questions before wrapping up.'],
            ].map(([title, description], index) => <li key={title} className="flex items-start gap-4 py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#664b2d] bg-[#282018] font-mono text-sm text-amber">0{index + 1}</span>
              <div><h3 className="font-display text-xl font-bold tracking-tight">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{description}</p></div>
            </li>)}
          </ol>
        </div>
      </section>

      <section className="border-y border-white/12 bg-[#171615] py-14">
        <div className={`${wrap} grid gap-7 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
          <div><Eyebrow number="02">Good to know</Eyebrow><h2 className="mt-4 font-display text-4xl font-bold tracking-[-.06em]">Common questions<span className="text-amber">.</span></h2></div>
          <div className="divide-y divide-white/12 border-y border-white/12">
            {questions.map(({ title, text }) => <details key={title} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-md py-3.5 text-base font-semibold [&::-webkit-details-marker]:hidden">{title}<span className="text-amber transition-transform group-open:rotate-45">
                {/* <Icon name="plus" size={17} /> */}
                </span></summary>
              <p className="pb-4 text-sm leading-relaxed text-muted">{text}</p>
            </details>)}
          </div>
        </div>
      </section>
  </>
}