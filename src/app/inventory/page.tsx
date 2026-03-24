import { getInventory } from "@/lib/api/inventory"
import InventoryClient from "./inventory-client";
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';

export default async function InventoryPage() {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey:["inventory"],
    queryFn: getInventory,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <InventoryClient />
    </HydrationBoundary>
  );
}