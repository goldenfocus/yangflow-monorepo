import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <main className="max-w-2xl text-center space-y-6">
        <h1 className="text-4xl font-bold tracking-tight">
          YangFlow - Project Management
        </h1>
        <p className="text-lg text-muted-foreground">
          A multi-tenant project management platform with workflows, tasks, and team collaboration.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/dashboard"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md"
          >
            Go to Dashboard
          </Link>
          <Link
            href="https://github.com/goldenfocus/yangflow"
            className="px-4 py-2 border border-input bg-background rounded-md hover:bg-accent"
          >
            View on GitHub
          </Link>
        </div>
      </main>
    </div>
  );
}