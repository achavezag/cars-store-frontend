"use client";

import { useMemo, useState } from "react";
import InventoryFilters from "../../components/Inventory/inventory-filters";
import InventoryTable from "../../components/Inventory/inventory-table";
import { InventoryCarFilters } from "@/lib/types/inventory";
import { useQuery } from "@tanstack/react-query";
import { getInventory } from "@/lib/api/inventory";

export default function InventoryClient() {

  const { data: cars = [], isLoading } = useQuery({
    queryKey: ["inventory"],
    queryFn: getInventory,
  });

  const makeOptions = [...new Set(cars.map((c) => c.make))].sort();
  const modelOptions = [...new Set(cars.map((c) => c.model))].sort();

  const [filters, setFilters] = useState<InventoryCarFilters>({
    make: "",
    model: "",
    year: "",
    color: "",
    mileage: ""
  })

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {    
      const makeMatch = !filters.make || car.make.toLowerCase().includes(filters.make.toLowerCase());
      const modelMatch = !filters.model || car.model.toLowerCase().includes(filters.model.toLowerCase());
      const yearMatch = !filters.year || car.year.toString().includes(filters.year);
      const colorMatch = !filters.color || car.color.toString().toLowerCase().includes(filters.color.toLowerCase());
      const mileageMatch = !filters.mileage || car.mileage.toString().includes(filters.mileage);

      return (makeMatch && modelMatch && yearMatch && colorMatch && mileageMatch);
    });
  }, [cars, filters]);

  if (isLoading) {
    return <div>Loading inventory...</div>;
  }

  return (
    <div className="flex flex-col h-full">

      <div className="shrink-0 pb-2">
        <InventoryFilters
          filters={filters}
          setFilters={setFilters}
          makes={makeOptions}
          models={modelOptions}
        />
      </div>

      <div className="flex-1 overflow-hidden">
        <InventoryTable cars={filteredCars} />
      </div>

    </div>
  )
}