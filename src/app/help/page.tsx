import Link from "next/link";
import { helpGroups, helpGuides, helpPath } from "@/lib/help";
import { contactEmail, pageMetadata } from "@/lib/site";

const description = "Sell on your site, join a market or launch your own. Find setup steps, billing help and developer guides.";

export const metadata = pageMetadata("Help Center", description, "/help/");

export default function HelpCenter() {
  return (
    <>
      <header className="max-w-3xl">
        <h1 className="font-display text-5xl leading-tight tracking-tight md:text-6xl">Shoptype Help Center</h1>
        <p className="section-copy">{description}</p>
      </header>
      <nav aria-label="Choose your path" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["Sell a product", "Checkout links, embeds and subscriptions", "set-up-checkout", "M3 8h18l-2 13H5L3 8ZM8 10V6a4 4 0 0 1 8 0v4"],
          ["Run a marketplace", "Plan your launch and onboard sellers", "launch-a-market", "M2 10l3-7h14l3 7H2Zm2 1v10h16V11M9 21v-7h6v7"],
          ["Build an integration", "Signed events, APIs and coding agents", "developer-quickstart", "m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"],
        ].map(([title, detail, slug, icon]) => (
          <Link key={slug} href={helpPath(slug)} className="group rounded-2xl border border-line bg-canvas-raised p-6 hover:border-lime">
            <svg viewBox="0 0 24 24" className="mb-5 size-10 rounded-xl bg-accent p-2 text-ink" aria-hidden="true">
              <path d={icon} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            </svg>
            <span className="text-xl font-bold group-hover:text-lime">{title} →</span>
            <span className="mt-1 block text-sm text-cream-dim">{detail}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-12 space-y-9">
        {helpGroups.map((group) => (
          <section key={group} className="grid gap-4 border-t border-line pt-7 lg:grid-cols-[15rem_1fr]">
            <h2 className="font-display text-2xl">{group}</h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {helpGuides.filter((guide) => guide.group === group).map((guide) => (
                <li key={guide.slug} className="odd:last:col-span-full">
                  <Link
                    className="block h-full rounded-2xl border border-line bg-canvas-raised/50 p-5 transition-colors hover:bg-canvas-raised"
                    href={helpPath(guide.slug)}
                  >
                    <h3 className="text-link text-lg font-semibold">{guide.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-cream-dim">{guide.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-12 text-sm text-cream-dim">
        Need more help? <a className="text-link" href={`mailto:${contactEmail}`}>Contact Shoptype support</a>.
      </p>
    </>
  );
}
