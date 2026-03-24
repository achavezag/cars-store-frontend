import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { getMovements } from "@/lib/api/inventory";
import MovementsClient from "./movements-client";

export default async function MovementsPage() {
  const queryClient = new QueryClient();

  const from = undefined;
  const to = undefined;

  await queryClient.prefetchQuery({
    queryKey: ["movements", { from, to}],
    queryFn: () => getMovements({ from, to }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MovementsClient />
    </HydrationBoundary>
  );
}