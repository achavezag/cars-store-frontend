"use client";

import { Input } from "@/components/ui/input";
import { InventoryCarFilters } from "@/lib/types/inventory";
import { SearchableSelect } from "../ui/searchable-select";

type Option = {
  label: string;
  value: string;
};

type InventoryFiltersProps = {
  filters: InventoryCarFilters;
  setFilters: React.Dispatch<React.SetStateAction<InventoryCarFilters>>;
  makes: Option[];
  models: Option[];
};

export default function InventoryFilters({ filters, setFilters, makes, models }: InventoryFiltersProps) {
  return (    
    <div className="grid grid-cols-5 gap-4">

      <SearchableSelect
        placeholder="Select make"
        value={filters.make}
        options={makes}
        onChange={(value) =>
          setFilters((f) => ({ 
            ...f, 
            make: value || "",
            model: "", 
          }))
        }
      />

      <SearchableSelect
        placeholder="Select model"
        value={filters.model}
        options={models}
        onChange={(value) =>
          setFilters((f) => ({
            ...f,
            model: value || "",
          }))
        }
      />

      <Input
        placeholder="Year"
        value={filters.year}
        onChange={(e) =>
          setFilters((f) => ({ ...f, year: e.target.value }))
        }
      />

      <Input
        placeholder="Color"
        value={filters.color}
        onChange={(e) =>
          setFilters((f) => ({ ...f, color: e.target.value }))
        }
      />

      <Input
        placeholder="Mileage"
        value={filters.mileage}
        onChange={(e) =>
          setFilters((f) => ({ ...f, mileage: e.target.value }))
        }
      />

    </div>    
  )
}