import { SectionHeader } from "@/components/ui";

interface ContactProps {
  email: string;
  twitter: string;
}

export function Contact({ email, twitter }: ContactProps) {
  return (
    <section id="contact" className="mb-20 scroll-mt-20">
      <SectionHeader title="Contact" />

      <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-card)] p-6 sm:p-9">
        <h3 className="mb-3 text-[clamp(24px,4vw,32px)] font-medium tracking-tight">
          Have a product in mind?
        </h3>
        <p className="mb-6 max-w-[550px] text-[16px] leading-relaxed text-[var(--color-muted)]">
          I&apos;m available for full-time engineering roles, freelance projects
          and technical collaborations. Let&apos;s discuss what you&apos;re
          building.
        </p>
        <div className="flex flex-row flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={`mailto:${email}`}
            className="font-mono py-2 text-[14px] text-[var(--color-accent)] hover:underline"
          >
            {email} ↗
          </a>
          <a
            href={twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter profile (opens in new tab)"
            className="font-mono py-2 text-[14px] text-[var(--color-accent)] hover:underline"
          >
            Twitter ↗
          </a>
        </div>
      </div>
    </section>
  );
}
