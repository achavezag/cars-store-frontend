"use client";
import { InventoryCar } from '../../lib/types/inventory';

import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  SortingState,
  getSortedRowModel,
  getPaginationRowModel,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useState, useMemo } from 'react';
import { getInventoryColumns } from './inventory-columns';
import TablePagination from './table-pagination';
import CarDetailsDialog from './sale-dialog';
import { AnimatePresence, motion } from 'framer-motion';

type InventoryTableProps = {
  cars: InventoryCar[];
}

export default function InventoryTable({ cars }: InventoryTableProps) {

  const [sorting, setSorting] = useState<SortingState>([]);
  const [selectedCar, setSelectedCar] = useState<InventoryCar | null>(null);

  const columns = useMemo(
    () => getInventoryColumns((car) => setSelectedCar(car)),
    []
  );

  const table = useReactTable({
    data: cars,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  return (
    <div className="flex flex-col h-full rounded-md border">
      <div className="flex-1 overflow-auto">

        <Table>

          <TableHeader className="bg-blue-800 sticky top-0 z-10">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="cursor-pointer font-semibold text-white"
                  > 
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            <AnimatePresence>
              {table.getRowModel().rows.map((row, index) => (
                <motion.tr
                  key={row.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className={`${
                    index % 2 === 0 ? "bg-white" : "bg-blue-100"
                  } hover:bg-blue-200 transition-colors`}
                >                 
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </motion.tr>
              ))}
            </AnimatePresence>
          </TableBody>
          
        </Table>

      </div>

      {/* PAGINACIÓN */}
      <div className="border-t bg-white mt-auto">
        <TablePagination table={table} />
      </div>

      <CarDetailsDialog 
        open={!!selectedCar}
        car={selectedCar}
        onClose={() => setSelectedCar(null)}
      />

    </div>
  )
}