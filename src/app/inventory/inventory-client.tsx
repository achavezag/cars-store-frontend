"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getInventory } from "@/lib/api/inventory";
import { InventoryCarFilters } from "@/lib/types/inventory";
import InventoryTable from "../../components/Inventory/inventory-table";
import InventoryFilters from "../../components/Inventory/inventory-filters";
import InventoryTableSkeleton from "@/components/Inventory/inventory-table-squeleton";


export default function InventoryClient() {

  const { data: cars = [], isLoading } = useQuery({
    queryKey: ["inventory"],
    queryFn: getInventory,
  });

  const [filters, setFilters] = useState<InventoryCarFilters>({
    make: "",
    model: "",
    year: "",
    color: "",
    mileage: ""
  });

  const makeOptions = useMemo(
    () =>
      [...new Set(cars.map((c) => c.make))]
        .sort()
        .map((m) => ({ label: m, value: m })),
    [cars]
  );

  const modelOptions = useMemo(
    () =>
      [...new Set(cars.map((c) => c.model))]
        .sort()
        .map((m) => ({ label: m, value: m })),
    [cars]
  );

  const filteredModelOptions = useMemo(() => {
    if (!filters.make) return modelOptions;

    return modelOptions.filter((m) =>
      cars.some(
        (c) =>
          c.make === filters.make &&
          c.model === m.value
      )
    );
  }, [filters.make, modelOptions, cars]);  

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
    return <InventoryTableSkeleton />;
  }

  return (
    <div className="flex flex-col h-full">

      <div className="shrink-0 pb-2">
        <InventoryFilters
          filters={filters}
          setFilters={setFilters}
          makes={makeOptions}
          models={filteredModelOptions}
        />
      </div>

      <div className="flex-1 overflow-hidden">
        <InventoryTable cars={filteredCars} />
      </div>    

    </div>
  )
}