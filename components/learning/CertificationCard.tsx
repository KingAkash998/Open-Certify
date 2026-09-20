import { Certification } from "@/types/learning";
import { Button } from "@/components/ui/Button";
import Arrow from "@/public/Arrow";
import {
  AIIcon,
  CppIcon,
  BackendIcon,
  PythonIcon,
} from "@/components/vectors/CertificationIcons";

interface CertificationCardProps {
  certification: Certification;
  onSelect?: (id: string) => void;
}
const certificationIcons: Record<string, React.FC<{ className?: string }>> = {
  "cert-ai": AIIcon,
  "cert-cpp": CppIcon,
  "cert-backend": BackendIcon,
  "cert-python" : PythonIcon,
};

export const CertificationCard: React.FC<CertificationCardProps> = ({
  certification,
  onSelect,
}) => {
  const Icon =
    certificationIcons[certification.id as keyof typeof certificationIcons];

  const isAvailable = certification.status === "available";

  return (
    <div className="flex flex-col justify-between p-6 rounded-lg border border-border bg-surface transition-all hover:border-primary/50">
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="px-2.5 py-1 rounded text-xs font-semibold bg-surface-muted text-muted-foreground border border-border">
            {certification.category}
          </span>
          <span className="text-xs text-muted-foreground">
            {certification.estimatedHours} hrs estimated
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-2 flex items-center gap-1">
          {Icon && <Icon className="h-6 w-6 text-primaryza" />}
          {certification.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          {certification.shortDescription}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-xs font-medium text-muted-foreground">
          {certification.totalModules} Modules
        </span>
        <Button
          className="hover:border-blue-500/50"
          variant={isAvailable ? "primary" : "secondary"}
          size="sm"
          disabled={!isAvailable}
          onClick={() => isAvailable && onSelect?.(certification.id)}>
          {isAvailable ? (
            <span className="flex gap-1">View Certification{<Arrow />}</span>
          ) : (
            "Coming Soon"
          )}
        </Button>
      </div>
    </div>
  );
};
