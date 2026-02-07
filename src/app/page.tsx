import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-dvh flex flex-col items-center justify-center p-6 font-[family-name:var(--font-geist-sans)]">
      <main className="max-w-lg w-full text-center space-y-8">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold text-foreground">
            Ops Assistant
          </h1>
          <p className="text-muted-foreground">
            Turn product ideas into MVP scope, features, and next steps.
          </p>
        </div>
        <Link
          href="/chat"
          className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-lg font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Start planning
        </Link>
      </main>
    </div>
  );
}
