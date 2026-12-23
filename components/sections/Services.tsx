import Link from "next/link";
import { SectionHeader } from "@/components/ui";
import { portfolio } from "@/data/olafenwa";

const services = [
  {
    title: "Web and mobile products",
    description:
      "I build the screens people use and the systems behind them, from a teacher’s video player to a headteacher’s progress report.",
    project: "atlas",
  },
  {
    title: "APIs and integrations",
    description:
      "I connect existing software to payment gateways and reporting services so teams can keep working in the tools they already use.",
    project: "layer-21",
  },
  {
    title: "Automation and recovery",
    description:
      "I build background jobs that check what finished before retrying a task, so an interrupted payment or app session doesn’t mean starting over.",
    project: "agent-cfo",
  },
];

export function Services() {
  return (
    <section id="services" className="mb-20 scroll-mt-20">
      <SectionHeader title="What I Do" />
      <div className="space-y-7">
        {services.map((service) => {
          const example = portfolio.projects.find(
            (project) => project.slug === service.project,
          );
          return (
            <div
              key={service.title}
              className="grid items-baseline gap-x-8 gap-y-1 sm:grid-cols-[180px_1fr]"
            >
              <h3 className="text-[17px] font-medium tracking-tight">
                {service.title}
              </h3>
              <div>
                <p className="text-[16px] leading-relaxed text-[var(--color-muted)]">
                  {service.description}
                </p>
                {example && (
                  <Link
                    href={`/work/${example.slug}`}
                    className="inline-block py-2 font-mono text-[13px] text-[var(--color-accent)] hover:underline"
                  >
                    {example.title} →
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
