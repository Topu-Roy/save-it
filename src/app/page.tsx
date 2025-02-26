import { Suspense } from "react";
import { Navbar } from "@/components/navbar/nav-bar";
import Loading from "@/components/shared/loading";
import { AuthStatus } from "./_components/signInButton";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-background text-foreground flex min-h-screen flex-col items-center justify-center p-4">
        <h1 className="from-primary to-secondary mb-8 bg-gradient-to-r bg-clip-text text-center text-4xl font-bold text-transparent md:text-6xl">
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
