"use client";
import { AvailableMakes } from '../../lib/types/inventory';

import {
  useReactTable,
  getCoreRowModel,
  SortingState,
  getSortedRowModel,
  flexRender
} from "@tanstack/react-table"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useState } from 'react';
import { manageColumns } from './manage-columns';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import ModelsContent from './models-dialog';

type ManageTableProps = {
  data: AvailableMakes[];
}

export default function ManageTable({ data }: ManageTableProps) {

  const [sorting, setSorting] = useState<SortingState>([]);
  const [selectedMakeId, setSelectedMakeId] = useState<string | null>(null);
  const [open, setOpen] = useState<boolean>(false);

  const table = useReactTable({
    data: data,
    columns: manageColumns({
      onOpenModels: (makeId: string) => {
        setSelectedMakeId(makeId);
        setOpen(true);
      }
    }),
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const selectedMake = data.find(i => i.id === selectedMakeId);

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
            {table.getRowModel().rows.map((row, index) => (
              <TableRow 
                  key={row.id}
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
              </TableRow>
            ))}
          </TableBody>
          
        </Table>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="min-w-3xl">
            <DialogHeader>
              <DialogTitle>Available models for { selectedMake?.name }</DialogTitle>
            </DialogHeader>

            {selectedMake && (
              <ModelsContent makeId={selectedMake.id} makeFactor={selectedMake.factor} onClose={() => setOpen(false)} />
            )}
        
          </DialogContent>
        </Dialog>

      </div>
    </div>
  );
}