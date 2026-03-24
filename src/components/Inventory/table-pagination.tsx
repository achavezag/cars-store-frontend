"use client";

import { Table } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { ArrowLeftBold } from "@/icons/ArrowLeftBold";
import { ArrowLeftOutline } from "@/icons/ArrowLeftOutline";
import { ArrowRightOutline } from "@/icons/ArrowRightOutline";
import { ArrowRightBold } from "@/icons/ArrowRightBold";

type PaginationProps<TData> = {
  table: Table<TData>
}

export default function TablePagination<TData>({
  table,
}: PaginationProps<TData>) {

  const pageIndex = table.getState().pagination.pageIndex
  const pageCount = table.getPageCount()

  return (
    <div className="flex items-center justify-center gap-3 px-4 py-3 border-t bg-gray-50">

      <Button
        variant="outline"
        size="icon"
        className="bg-white text-blue-600"
        onClick={() => table.setPageIndex(0)}
        disabled={!table.getCanPreviousPage()}
      >
        <ArrowLeftOutline className="w-4 h-4" />
      </Button>

      <Button
        variant="outline"
        size="icon"
        className="bg-white text-blue-600"
        onClick={() => table.previousPage()}
        disabled={!table.getCanPreviousPage()}
      >
        <ArrowLeftBold className="w-4 h-4" />        
      </Button>

      <div className="text-sm font-medium px-2">
        {pageIndex + 1} of {pageCount}
      </div>

      <Button
        variant="outline"
        size="icon"
        className="bg-white text-blue-600"
        onClick={() => table.nextPage()}
        disabled={!table.getCanNextPage()}
      >
        <ArrowRightBold className="w-4 h-4" />        
      </Button>

      <Button
        variant="outline"
        size="icon"
        className="bg-white text-blue-600"
        onClick={() => table.setPageIndex(pageCount - 1)}
        disabled={!table.getCanNextPage()}
      >
        <ArrowRightOutline className="w-4 h-4" />  
      </Button>

    </div>
  )
}