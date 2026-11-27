import Loader from "@/components/svg/Loader";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <Loader size={84} />
      <p className="text-sm text-muted-foreground">Loading…</p>
    </div>
  );
}
