import Link from "next/link";

import { GitHubIcon } from "@/components/ui/icons";
import worksData from "@/content/works/works.json";
import type { WorkCta, WorkItem } from "@/types/works";

const projects = worksData as WorkItem[];

function getProjectLinks(project: WorkItem): WorkCta[] {
  if (project.popup?.ctas?.length) {
    return project.popup.ctas;
  }

  return [
    {
      label: project.linkType === "article" ? "Read Guide" : "View Project",
      url: project.link,
      type: project.linkType ?? "demo",
    },
  ];
}

export function WorksShowcase() {
  return (
    <section aria-label="Selected Works" className="mt-8">
      <div className="divide-y divide-[var(--line)]">
        {projects.map((project) => {
          const links = getProjectLinks(project);
          const summary = project.shortDescription ?? project.popup?.oneLiner ?? project.subtitle;

          return (
            <article className="py-5" key={project.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-base sm:text-lg font-bold tracking-tight text-[var(--foreground)] leading-snug">
                  {project.title}
                </h2>
                <span className="tag shrink-0 text-xs text-[var(--muted)]">{project.category}</span>
              </div>

              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{summary}</p>

              {links.length ? (
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm">
                  {links.map((cta) => {
                    const isExternal =
                      cta.url.startsWith("http://") ||
                      cta.url.startsWith("https://") ||
                      cta.url.startsWith("mailto:");

                    if (isExternal) {
                      return (
                        <a
                          key={cta.url}
                          className="inline-flex items-center gap-1.5 font-medium text-[var(--foreground)] underline underline-offset-4 hover:opacity-75"
                          href={cta.url}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          {cta.type === "github" ? <GitHubIcon className="size-3.5" /> : null}
                          <span>{cta.label}</span>
                          <span aria-hidden="true">↗</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      );
                    }

                    return (
                      <Link
                        key={cta.url}
                        className="inline-flex items-center gap-1 font-medium text-[var(--foreground)] underline underline-offset-4 hover:opacity-75"
                        href={cta.url}
                      >
                        <span>{cta.label}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
