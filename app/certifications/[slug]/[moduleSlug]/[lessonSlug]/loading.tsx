import Loader from "@/components/svg/Loader";

// Shown inside the lesson area while the next lesson loads, so the menu and title stay in place.
export default function LessonLoading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <Loader size={64} />
    </div>
  );
}
