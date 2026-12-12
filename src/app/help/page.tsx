import Link from "next/link";
import { helpGroups, helpGuides, helpPath } from "@/lib/help";
import { contactEmail, pageMetadata } from "@/lib/site";

const description = "Find step-by-step guides for Shoptype Checkout, seller integrations, and running a market.";

export const metadata = pageMetadata("Help Center", description, "/help/");

export default function HelpCenter() {
  return (
    <>
      <header className="max-w-3xl">
        <h1 className="font-display text-5xl leading-tight tracking-tight md:text-6xl">Shoptype Help Center</h1>
        <p className="section-copy">{description}</p>
      </header>
      <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2">
        {helpGroups.map((group) => (
          <section key={group}>
            <h2 className="font-display text-2xl">{group}</h2>
            <ul className="mt-4 space-y-3">
              {helpGuides.filter((guide) => guide.group === group).map((guide) => (
                <li key={guide.slug}>
                  <Link
                    className="block rounded-2xl border border-line bg-canvas-raised/50 p-5 transition-colors hover:bg-canvas-raised"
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
