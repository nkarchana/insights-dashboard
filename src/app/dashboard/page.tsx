import { MetricsTable } from "@/components/MetricsTable";

type DashboardPageProps = {
  searchParams: Promise<{ page?: string }>;
};

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const { page } = await searchParams;
  const pageNumber = Math.max(1, Number.parseInt(page ?? "1", 10) || 1);

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-4 text-2xl font-semibold">Facility quality scores</h1>
      <MetricsTable page={pageNumber} />
    </main>
  );
}
