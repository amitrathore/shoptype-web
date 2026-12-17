import CopyExample from "@/components/CopyExample";
import Link from "next/link";
import { notFound } from "next/navigation";
import { helpGuides, helpPath } from "@/lib/help";
import { contactEmail, pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return helpGuides.map(({ slug }) => ({ slug }));
}

async function getGuide(params: Props["params"]) {
  const { slug } = await params;
  return helpGuides.find((guide) => guide.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const guide = await getGuide(params);
  return pageMetadata(guide.title, guide.description, helpPath(guide.slug));
}

export default async function HelpGuidePage({ params }: Props) {
  const guide = await getGuide(params);

  return (
    <>
      <header className="max-w-3xl">
        <nav aria-label="Breadcrumb">
          <Link href="/help/" className="text-link text-sm">← Help Center</Link>
        </nav>
        <h1 className="mt-6 font-display text-4xl leading-tight tracking-tight md:text-6xl">{guide.title}</h1>
        <p className="section-copy">{guide.description}</p>
      </header>
      {guide.flow && (
        <ol aria-label="How it works" className="mt-8 grid rounded-2xl border border-line bg-canvas-raised p-4 sm:grid-cols-4">
          {guide.flow.map(([actor, action], index, flow) => (
            <li key={actor} className="relative p-3 text-center">
              <strong className="text-lime">{actor}</strong>
              <span className="block text-sm text-cream-dim">{action}</span>
              {index < flow.length - 1 && (
                <span aria-hidden="true" className="absolute -bottom-3 left-1/2 rotate-90 text-coral sm:top-1/3 sm:-right-2 sm:bottom-auto sm:left-auto sm:rotate-0">→</span>
              )}
            </li>
          ))}
        </ol>
      )}
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="rounded-2xl border border-line bg-canvas-raised/50 p-5 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto">
          <h2 className="font-semibold">On this page</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed">
            <li><a href="#before-you-start" className="text-link">Before you start</a></li>
            {guide.steps.map((step, index) => (
              <li key={step.title}>
                <a href={`#step-${index + 1}`} className="text-link">{index + 1}. {step.title}</a>
              </li>
            ))}
            <li><a href="#next-steps" className="text-link">Next steps</a></li>
          </ul>
        </nav>
        <article className="min-w-0 max-w-3xl space-y-9 [overflow-wrap:anywhere] text-base leading-relaxed text-cream-dim">
          <section id="before-you-start" className="rounded-2xl border border-line bg-canvas-raised/50 p-5">
            <h2 className="font-display text-2xl text-cream">Before you start</h2>
            <p className="mt-2">{guide.before}</p>
          </section>
          {guide.steps.map((step, index) => (
            <section key={step.title} id={`step-${index + 1}`}>
              <h2 className="font-display text-2xl leading-tight text-cream md:text-3xl">
                <span className="mr-2 text-lime">{index + 1}.</span>{step.title}
              </h2>
              <p className="mt-3">{step.body}</p>
              {step.example && <CopyExample text={step.example} />}
              {step.tip && <p className="mt-4 border-l-2 border-lime pl-4 text-sm">{step.tip}</p>}
              {step.link && <p className="mt-3"><Link className="text-link" href={step.link.href}>{step.link.label}</Link></p>}
            </section>
          ))}
          <section id="next-steps" className="border-t border-line pt-6">
            <h2 className="font-display text-2xl text-cream">Next steps</h2>
            <ul className="mt-3 space-y-2">
              {guide.next.map((link) => (
                <li key={link.href}><Link className="text-link" href={link.href}>{link.label}</Link></li>
              ))}
            </ul>
            <p className="mt-6 text-sm">
              Need more help? <a className="text-link" href={`mailto:${contactEmail}`}>Contact Shoptype support</a>.
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
