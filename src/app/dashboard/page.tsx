import DashboardClient from "./components/dashboard-client";

export default async function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-headline font-bold">Your Dashboard</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Review your past crop predictions and insights.
        </p>
      </header>
      <DashboardClient />
    </div>
  );
}