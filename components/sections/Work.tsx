import Link from "next/link";
import { Slideshow } from "@/components/Slideshow";
import { SectionHeader } from "@/components/ui";
import type { Project } from "@/data/olafenwa";

interface WorkProps {
  projects: Project[];
}

export function Work({ projects }: WorkProps) {
  const featured = projects.filter(
    (project) => project.featured && project.images?.length,
  );
  const others = projects.filter((project) => !featured.includes(project));

  return (
    <section id="work" className="mb-20 scroll-mt-20">
      <SectionHeader title="Selected Work" />
      <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2">
        {featured.map((project) => (
          <article key={project.slug} className="flex min-w-0 flex-col">
            {project.images && (
              <Slideshow
                images={project.images}
                title={project.title}
                preview
              />
            )}
            <div className="group relative mt-5 flex flex-1 flex-col">
              <div className="mb-2 flex items-baseline justify-between gap-4">
                <h3 className="work-title text-[21px] font-medium tracking-tight">
                  {project.title}
                </h3>
                <span className="font-mono text-[12px] text-[var(--color-muted)]">
                  {project.year}
                </span>
              </div>
              <p className="mb-2 flex-1 text-[15px] leading-relaxed text-[var(--color-muted)]">
                {project.description}
              </p>
              <div className="flex items-center gap-5 font-mono text-[13px]">
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`Read more about ${project.title}`}
                  className="py-3 text-[var(--color-accent)] after:absolute after:inset-0"
                >
                  Read more{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} (opens in new tab)`}
                    className="relative py-3 text-[var(--color-muted)] hover:text-[var(--color-accent)]"
                  >
                    Live ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {others.length > 0 && (
        <div className="mt-12">
          <SectionHeader title="Other Projects" className="mb-1" />
          <ul className="divide-y divide-[var(--color-line)]">
            {others.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-5"
                >
                  <h3 className="text-[17px] font-medium tracking-tight group-hover:text-[var(--color-accent)]">
                    {project.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[var(--color-accent)] transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                  <p className="col-span-full text-[15px] leading-relaxed text-[var(--color-muted)]">
                    {project.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
