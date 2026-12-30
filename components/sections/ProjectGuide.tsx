import Link from "next/link";
import { Container } from "@/components/ui/Container";

const steps = [
  ["Your needs", "Tell us who your customers are and what they should be able to do. We agree on what to build, what it will cost and when it will be ready."],
  ["Design", "Review the page layout and the steps a customer takes to call, book or buy."],
  ["Building", "We build the pages and connect the tools you need, such as WhatsApp, payments or a booking calendar."],
  ["Testing", "Try a preview on your phone and computer. We check forms, links and key actions together."],
  ["Going live", "We set up your web address, check the site and show you how to sign in and make changes."],
];

const packages = [
  ["Landing page", "A single page for one offer, with a way to call or message you."],
  ["Business website", "Service pages, your work, location and contact forms."],
  ["Online store", "Show products, take payments and track orders."],
  ["Custom software", "Manage bookings, staff or bills in one place."],
];

const questions = [
  ["What affects the price?", "The price depends on how many pages you need, who writes the text and what visitors can do. Your web address and the service that keeps your site online may cost extra each year."],
  ["How long will my website take?", "Share your target date and any text or photos you have ready. Once we know what you need, we’ll suggest dates for the first design, your review and the finished site."],
  ["When do I pay?", "Before we start, we agree in writing how much you’ll pay and when each payment is due."],
  ["Can I request changes?", "Yes. You can try the site before it goes live. We agree on how many rounds of changes the price includes and discuss any extra costs first."],
  ["Who owns the website?", "Your written agreement says who owns the design and code, who looks after your web address and which files and accounts you get."],
  ["Can you help once my site is online?", "Yes. Choose occasional changes or regular help. Your quote will say what’s included, how long the help lasts and what it costs."],
];

export function ProjectGuide() {
  return (
    <section className="border-b border-border bg-surface py-14 lg:py-20">
      <Container>
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">How we work</p>
        <h2 className="section-title mt-4">From first call to finished site.</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([title, detail], index) => (
            <li key={title} className="border-t border-border pt-4">
              <span className="text-xs text-accent">0{index + 1}</span>
              <h3 className="mt-2 font-display text-xl font-medium text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">{detail}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-20">
          <div id="pricing" className="scroll-mt-28">
            <h2 className="section-title">Project pricing</h2>
            <p className="mt-4 text-sm leading-6">Choose the closest fit. We’ll quote based on the features you need.</p>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {packages.map(([name, detail]) => (
                <Link key={name} href={`/contact?type=${encodeURIComponent(name)}`} className="group flex items-center justify-between gap-4 py-5">
                  <div>
                    <h3 className="font-display text-lg font-medium text-ink group-hover:text-accent">{name === "Landing page" ? "One-page website" : name}</h3>
                    <p className="mt-1 text-sm leading-6">{detail}</p>
                  </div>
                  <span className="shrink-0 text-sm font-medium text-accent">Get quote →</span>
                </Link>
              ))}
            </div>
          </div>
          <div id="faq" className="scroll-mt-28">
            <h2 className="section-title">Common questions</h2>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {questions.map(([question, answer]) => (
                <details className="group" key={question}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-medium text-ink hover:text-accent">
                    {question}
                    <span aria-hidden="true" className="text-xl text-accent group-open:rotate-45">+</span>
                  </summary>
                  <p className="pb-5 text-sm leading-6">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
