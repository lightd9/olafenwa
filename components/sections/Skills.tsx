import { Tag, SectionHeader } from "@/components/ui";
import type { PortfolioData } from "@/data/olafenwa";

interface SkillsProps {
  skills: PortfolioData["skills"];
}

export function Skills({ skills }: SkillsProps) {
  return (
    <section id="skills" className="mb-20 scroll-mt-20">
      <SectionHeader title="Stack" />
      <dl className="space-y-5">
        {Object.entries(skills).map(([group, tools]) => (
          <div
            key={group}
            className="grid items-baseline gap-2 sm:grid-cols-[145px_1fr]"
          >
            <dt className="text-[15px] font-medium">{group}</dt>
            <dd className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <Tag key={tool} label={tool} />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
