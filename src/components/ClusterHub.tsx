import Link from "next/link";
import { slugify } from "@/lib/content";
import { LineIcon } from "@/components/icons";
import type { ClusterData, LineData } from "@/lib/siteData";

// Shared hub header + line sections for a cluster page (spec.md §4, §5).
// linkLines: render the subtitle as links to each line's detail page.
// linesLast: place the line cards after the children (tools) instead of before.
export default function ClusterHub({
  cluster,
  lines,
  linkLines = false,
  linesLast = false,
  children,
}: {
  cluster: ClusterData;
  lines: LineData[];
  linkLines?: boolean;
  linesLast?: boolean;
  children: React.ReactNode; // the tool(s) for this cluster
}) {
  const openings={protect:{title:"Understand what insurance would do for you.",body:"Start with the expense or loss you are trying to manage. Then look at what a policy would pay, what it would leave to you and whether you could keep paying for it."},grow:{title:"What are you putting money aside for?",body:"The purpose of the money affects when you may need it and how much uncertainty you can accept. Bring your existing retirement arrangements and savings into the discussion."},business:{title:"What would make your benefits useful to your team?",body:"Let’s discuss the people you employ, what they already receive and what the business can afford to maintain."}};
  const opening=openings[cluster.key];
  const lineCards = (
    <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {lines.map((line) => (
        <Link
          key={line.title}
          href={`/${cluster.key}/${line.icon || slugify(line.title)}`}
          className="group flex flex-col bg-white p-5 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          <span className="block w-full">
            <LineIcon
              slug={line.icon || slugify(line.title)}
              className="aspect-[4/3] h-auto w-full"
            />
          </span>
          <h2 className="mt-3 text-lg font-semibold text-brand">
            {line.title}
          </h2>
          <p className="mt-1 flex-1 text-sm text-slate-600">{line.blurb}</p>
          <span className="mt-3 text-sm font-medium text-brand">
            Understand this option{" "}
            <span className="inline-block" aria-hidden>
              →
            </span>
          </span>
        </Link>
      ))}
    </section>
  );

  return (
    <div className="space-y-12">
      <header>
        <h1 className="mt-2 text-3xl font-semibold text-brand sm:text-4xl">
          {opening.title}
        </h1>
        {linkLines ? (
          <p className="mt-2 text-slate-600">
            {lines.map((line, i) => (
              <span key={line.title}>
                {i > 0 ? (
                  <span aria-hidden className="text-slate-300">
                    {" "}
                    ·{" "}
                  </span>
                ) : null}
                <Link
                  href={`/${cluster.key}/${line.icon || slugify(line.title)}`}
                  className="font-medium text-brand hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded"
                >
                  {line.title}
                </Link>
              </span>
            ))}
          </p>
        ) : (
          <p className="mt-2 text-slate-600">{cluster.lines}</p>
        )}
      </header>

      <p className="max-w-2xl text-slate-600">{opening.body}</p>
      {!linesLast && lineCards}

      <section className="space-y-12">{children}</section>

      {linesLast && lineCards}
      <section className="bg-brand p-6 text-white"><h2 className="text-xl font-semibold">Talk through your options</h2><Link href="/book" className="button-gold mt-4">Start a conversation</Link></section>
    </div>
  );
}
