import { Suspense } from "react";
import { Navbar } from "@/components/navbar/nav-bar";
import { Loading } from "@/components/shared/loading";
import { AuthStatus } from "./_components/signInButton";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-foreground">
        <h1 className="mb-8 bg-gradient-to-r from-primary to-secondary bg-clip-text text-center text-4xl font-bold text-transparent md:text-6xl">
          Revolt Against Dopamine Slavery
        </h1>

        <div className="flex flex-col items-center justify-center gap-2">
          <Suspense fallback={<Loading />}>
            <AuthStatus />
          </Suspense>
        </div>
      </main>
    </>
  );
}
