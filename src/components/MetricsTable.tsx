"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { MetricsPage } from "@/types/metrics";

type State = { page: number; data?: MetricsPage; error?: string };

export function MetricsTable({ page }: { page: number }) {
  const [state, setState] = useState<State | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/metrics?page=${page}&pageSize=10`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok)
          throw new Error(`Request failed (${response.status})`);
        return (await response.json()) as MetricsPage;
      })
      .then((data) => setState({ page, data }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        setState({
          page,
          error:
            error instanceof Error ? error.message : "Something went wrong",
        });
      });

    return () => controller.abort();
  }, [page]);

  if (state?.page !== page) return <p role="status">Loading...</p>;
  if (state.error) return <p role="alert">{state.error}</p>;
  const data = state.data;
  if (!data) return null;

  return (
    <>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          Quality scores by facility and year
        </caption>
        <thead>
          <tr className="border-b">
            <th scope="col" className="p-2">
              Facility
            </th>
            <th scope="col" className="p-2">
              Region
            </th>
            <th scope="col" className="p-2">
              Program
            </th>
            <th scope="col" className="p-2">
              Year
            </th>
            <th scope="col" className="p-2">
              Score
            </th>
          </tr>
        </thead>
        <tbody>
          {data.items.map((row) => (
            <tr key={row.id} className="border-b">
              <td className="p-2">{row.facility}</td>
              <td className="p-2">{row.region}</td>
              <td className="p-2">{row.program}</td>
              <td className="p-2">{row.year}</td>
              <td className="p-2">{row.qualityScore.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <nav aria-label="Pagination" className="mt-4 flex items-center gap-4">
        {data.page > 1 ? (
          <Link href={`/dashboard?page=${data.page - 1}`}>Previous</Link>
        ) : (
          <span aria-disabled="true" className="opacity-50">
            Previous
          </span>
        )}
        <span>
          Page {data.page} of {data.totalPages}
        </span>
        {data.page < data.totalPages ? (
          <Link href={`/dashboard?page=${data.page + 1}`}>Next</Link>
        ) : (
          <span aria-disabled="true" className="opacity-50">
            Next
          </span>
        )}
      </nav>
    </>
  );
}
