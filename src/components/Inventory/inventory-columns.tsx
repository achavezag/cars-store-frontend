import { ColumnDef } from "@tanstack/react-table";
import { InventoryCar } from "@/lib/types/inventory";
import SortableHeader from "../../lib/utils/sortable-header";
import { getColorHex, getColorName } from "@/lib/helpers/color-helper";
import { ArrowBigRight } from "lucide-react";

export const getInventoryColumns = (
  onOpen: (car: InventoryCar) => void
): ColumnDef<InventoryCar>[] => [
  {
    accessorKey: "make",
    header: ({ column }) => (
      <SortableHeader column={column} title="Make" />
    ),
  },
  {
    accessorKey: "model",
    header: ({ column }) => (
      <SortableHeader column={column} title="Model" />
    ),
  },
  {
    accessorKey: "year",
    header: ({ column }) => (
      <SortableHeader column={column} title="Year" />
    ),
  },
  {
  accessorKey: "color",
    header: ({ column }) => (
      <SortableHeader column={column} title="Color" />
    ),
    cell: ({ row }) => {
      const color = row.getValue<string>("color");

      return (
        <div className="flex items-center gap-2">
          <div
            className="w-4 h-4 rounded border"
            style={{ background: getColorHex(color) }}
          />
          {getColorName(color)}
        </div>
      );
    },
  },
  {
    accessorKey: "mileage",
    header: ({ column }) => (
      <SortableHeader column={column} title="Mileage" />
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const car = row.original;

      return (
        <button
          onClick={() => onOpen(car)}
          className="cursor-pointer pl-2"
        >
          <ArrowBigRight className="w-4 h-4 text-chart-2" />
        </button>
      );
    },
  }
]