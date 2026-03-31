"use client";

import { Column } from "@tanstack/react-table";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

type SortableHeaderProps<TData> = {
  column: Column<TData, unknown>;
  title: string;
}

export default function SortableHeader<TData>({
  column,
  title,
}: SortableHeaderProps<TData>) {

  const sort = column.getIsSorted();

  return (
    <div
      className="flex items-center gap-1 cursor-pointer select-none"
      onClick={column.getToggleSortingHandler()}
    >
      <span>{title}</span>

      {sort === "asc" && <ArrowUp size={14} />}
      {sort === "desc" && <ArrowDown size={14} />}
      {!sort && <ArrowUpDown size={14} className="opacity-50" />}
    </div>
  );
}