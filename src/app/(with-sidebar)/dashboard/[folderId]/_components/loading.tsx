import { Loading as LoadingSpinner } from "@/components/shared/loading";

export default function Loading() {
  return (
    <div className="flex w-full items-center justify-center py-[10dvh]">
      <LoadingSpinner />
    </div>
  );
}
