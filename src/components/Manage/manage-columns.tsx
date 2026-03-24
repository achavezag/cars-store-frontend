import { ColumnDef } from "@tanstack/react-table";
import { AvailableMakes } from "@/lib/types/inventory";
import SortableHeader from "../../lib/utils/sortable-header";
import CountryFlag from "@/lib/utils/country-flags";
import { BookIcon } from "lucide-react"; 
import { GetCountryCode } from "@/lib/utils/country-code";

type ColumnProps = {
  onOpenModels: (makeId: string) => void;
}

export const manageColumns = ({ onOpenModels }: ColumnProps): ColumnDef<AvailableMakes>[] => [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <SortableHeader column={column} title="Make" />
    ),
  },    
  {
    accessorKey: "country",
    header: ({ column }) => (
      <SortableHeader column={column} title="Country" />
    ),
    cell: ({ row }) => {
      const country = row.original.country
      const countryCode = GetCountryCode(row.original.country.toLowerCase())

      return (
        <div className="flex items-center gap-2">
          <CountryFlag code={countryCode} />
          <span>{country}</span>
        </div>
      )
    }
  },
  {
    accessorKey: "factor",
    header: ({ column }) => (
      <SortableHeader column={column} title="Factor" />
    ),
  },
  {
    id: "models",
    header: "Models",
    cell: ({ row }) => {
      const makeId = row.original.id;
      return (
        <div className="flex justify-start pl-2">
          <BookIcon 
            size={18} 
            className="text-blue-700 cursor-pointer hover:text-blue-900"
            onClick={() => {
              onOpenModels(makeId);
            }}
          />
        </div>
      )
    }
  },
]