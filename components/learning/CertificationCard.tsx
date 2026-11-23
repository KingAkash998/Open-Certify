import Link from "next/link";
import type { Certification } from "@/types/learning";
import { buttonClasses } from "@/components/ui/Button";
import ArrowRight from "@/components/svg/ArrowRight";
import { AIIcon, BackendIcon, CppIcon, PythonIcon } from "@/components/svg/CertificationIcons";

type CardCertification = Pick<
  Certification,
  "id" | "slug" | "title" | "shortDescription" | "category" | "estimatedHours" | "totalModules" | "status"
>;

const certificationIcons: Record<string, React.FC<{ className?: string }>> = {
  "cert-ai": AIIcon,
  "cert-cpp": CppIcon,
  "cert-backend": BackendIcon,
  "cert-python": PythonIcon,
};

export function CertificationCard({ certification }: { certification: CardCertification }) {
  const Icon = certificationIcons[certification.id];
  const isAvailable = certification.status === "available";

  return (
    <article className="glass glass-hover flex h-full flex-col justify-between rounded-lg p-6">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded border border-border bg-surface-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
            {certification.category}
          </span>
          <span className="text-xs text-muted-foreground">{certification.estimatedHours} hrs estimated</span>
        </div>

        <h3 className="mb-2 flex items-center gap-2 text-xl font-semibold">
          {Icon && <Icon className="h-6 w-6 shrink-0 text-primary" />}
          {certification.title}
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{certification.shortDescription}</p>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4">
        <span className="text-xs font-medium text-muted-foreground">{certification.totalModules} Modules</span>

        {isAvailable ? (
          <Link
            href={`/certifications/${certification.slug}`}
            className={buttonClasses({ variant: "primary", size: "sm", className: "group gap-1" })}
          >
            View Certification
            <ArrowRight />
          </Link>
        ) : (
          <span className="rounded-md border border-border bg-surface-muted px-3 py-1.5 text-sm font-medium text-muted-foreground">
            Coming Soon
          </span>
        )}
      </div>
    </article>
  );
}
