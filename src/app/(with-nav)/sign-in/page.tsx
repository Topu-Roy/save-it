import { Suspense } from "react";
import { Loading } from "@/components/shared/loading";
import { RenderAuthCard } from "./_components/renderAuthCard";

//TODO: Skeleton

export default function AuthScreen() {
  return (
    <div className="flex w-full justify-center pt-20">
      <Suspense fallback={<Loading />}>
        <RenderAuthCard />
      </Suspense>
    </div>
  );
}
