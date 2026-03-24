"use client";

import {
  useReactTable,
  getCoreRowModel,
  flexRender
} from "@tanstack/react-table";

import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";

import { purchaseColumns } from "./purchase-columns";
import { PurchaseHandlers, PurchaseRow } from "@/lib/types/@types";
import { useMemo } from "react";

export type PurchaseTableProps = {
  rows: PurchaseRow[];
  handlers: PurchaseHandlers;
  makeFactor: number;
}

export default function PurchaseTable({
  rows,
  handlers,
  makeFactor
}: PurchaseTableProps) {

  const currentYear = new Date().getFullYear();
  const columns = useMemo(
    () => purchaseColumns(handlers, makeFactor, currentYear),
    [handlers, makeFactor, currentYear]
  );

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel()
  })

  return (

    <Table>

      <TableHeader>
        {table.getHeaderGroups().map(hg => (
          <TableRow key={hg.id}>
            {hg.headers.map(header => (
              <TableHead key={header.id}>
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

        {table.getRowModel().rows.map(row => (

          <TableRow key={row.id}>

            {row.getVisibleCells().map(cell => (

              <TableCell key={cell.id}>
                {flexRender(
                  cell.column.columnDef.cell,
                  cell.getContext()
                )}
              </TableCell>

            ))}

          </TableRow>

        ))}

      </TableBody>

    </Table>

  )
}