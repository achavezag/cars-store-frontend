import { motion } from "framer-motion";
import { colors } from "@/lib/utils/colors-dictionary";
import { ColumnDef } from "@tanstack/react-table";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import { PurchaseHandlers, PurchaseRow } from "@/lib/types/@types";

export const purchaseColumns = (
  handlers: PurchaseHandlers,
  makeFactor: number,
  currentYear: number
): ColumnDef<PurchaseRow>[] => [

{
  accessorKey: "name",
  header: "Model"
},

{
  accessorKey: "modelFactor",
  header: "Factor"
},

{
  id: "year",
  header: "Year",
  cell: ({ row }) => {

    const r: PurchaseRow = row.original;

    return (
      <div className="flex items-center gap-1">

        <ChevronLeft
          size={16}
          className="cursor-pointer"
          onClick={() => handlers.changeYear(row.index, -1)}
        />

        <motion.span
          key={r.year}
          initial={{ y: -6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.15 }}
        >
          {r.year}
        </motion.span>

        <ChevronRight
          size={16}
          className="cursor-pointer"
          onClick={() => handlers.changeYear(row.index, 1)}
        />

      </div>
    )
  }
},

{
  id: "color",
  header: "Color",
  cell: ({ row }) => {

    const r: PurchaseRow = row.original;
    const color = colors[r.colorIndex];

    return (
      <div className="flex items-center gap-1">

        <ChevronLeft
          size={16}
          className="cursor-pointer"
          onClick={() => handlers.changeColor(row.index, -1)}
        />

        <motion.div
          key={color.hex}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.15 }}
          className="w-6 h-4 border rounded"
          style={{ background: color.hex }}
        />

        <ChevronRight
          size={16}
          className="cursor-pointer"
          onClick={() => handlers.changeColor(row.index, 1)}
        />

      </div>
    )
  }
},

{
  id: "quantity",
  header: "Qty",
  cell: ({ row }) => {

    const r: PurchaseRow = row.original;

    return (
      <div className="flex items-center gap-1">

        <ChevronLeft
          size={16}
          className="cursor-pointer"
          onClick={() => handlers.changeQuantity(row.index, -1)}
        />

        <motion.span
          key={r.quantity}
          initial={{ y: -6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.15 }}
        >
          {r.quantity}
        </motion.span>

        <ChevronRight
          size={16}
          className="cursor-pointer"
          onClick={() => handlers.changeQuantity(row.index, 1)}
        />

      </div>
    )
  }
},

{
  id: "mileage",
  header: "Mileage",
  cell: ({ row }) => {
    const r = row.original;

    return (
      <input
        type="number"
        min={0}
        value={r.mileage}
        onChange={(e) =>
          handlers.changeMileage(row.index, Number(e.target.value))
        }
        className="w-20 border rounded px-1 py-0.5"
      />
    );
  }
},

{
  id: "price",
  header: "Unit Price",
  cell: ({ row }) => {

    const r: PurchaseRow = row.original;
    const yearFactor = 1 - ((currentYear - r.year) * 0.02);
    let price = 10000 * makeFactor * r.modelFactor * yearFactor;
    price = Math.max(0, price - (r.mileage / 5));

    const currency = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    });

     return (
      <motion.div
        layout
        transition={{ duration: 0.2 }}
        className="font-medium"
      >
        {currency.format(price)}
      </motion.div>
    );
  }
},

{
  id: "actions",
  header: "Actions",
  cell: ({ row }) => (
    <div className="flex gap-4 justify-center">

      <Plus
        size={18}
        className="cursor-pointer text-blue-600 hover:text-blue-800"
        onClick={() => handlers.duplicateRow(row.index)}
      />

      <Trash2
        size={16}
        className="cursor-pointer text-red-500 hover:text-red-700"
        onClick={() => handlers.removeRow(row.index)}
      />

    </div>
  )
}

]