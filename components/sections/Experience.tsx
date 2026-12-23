import Link from "next/link";
import { SectionHeader } from "@/components/ui";
import { portfolio, type Experience as ExperienceType } from "@/data/olafenwa";

interface ExperienceProps {
  experience: ExperienceType[];
}

export function Experience({ experience }: ExperienceProps) {
  const recent = experience.filter((item) => item.description);
  const earlier = experience.filter((item) => !item.description);

  return (
    <section id="experience" className="mb-20 scroll-mt-20">
      <SectionHeader title="Experience" />
      <div className="space-y-8">
        {recent.map((item) => {
          const project = portfolio.projects.find(
            (entry) => entry.slug === item.projectSlug,
          );
          return (
            <article key={item.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                <h3 className="text-[18px] font-medium tracking-tight">
                  {project ? (
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-[var(--color-accent)]"
                    >
                      {item.company}{" "}
                      <span className="text-sm text-[var(--color-accent)]">
                        →
                      </span>
                    </Link>
                  ) : (
                    item.company
                  )}
                </h3>
                <span className="font-mono text-[12px] text-[var(--color-muted)]">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-[15px] font-medium">{item.role}</p>
              <p className="mt-2 max-w-[66ch] text-[16px] leading-relaxed text-[var(--color-muted)]">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
      {earlier.length > 0 && (
        <details className="mt-8 border-y border-[var(--color-line)] text-[15px]">
          <summary className="cursor-pointer py-4 font-medium hover:text-[var(--color-accent)]">
            Earlier roles ({earlier.length})
          </summary>
          <ul className="space-y-3 pb-5">
            {earlier.map((item) => (
              <li
                key={item.company}
                className="flex items-baseline justify-between gap-4"
              >
                <span>
                  {item.company}{" "}
                  <span className="text-[var(--color-muted)]">
                    · {item.role}
                  </span>
                </span>
                <span className="font-mono text-[12px] text-[var(--color-muted)]">
                  {item.period}
                </span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
