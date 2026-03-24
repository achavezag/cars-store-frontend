"use client";

import ManageTable from "@/components/Manage/manage-table";
import { AvailableMakes } from "@/lib/types/inventory";

type ManageClientProps = {
  data: AvailableMakes[]
}

export default function ManageClient({ data }: ManageClientProps) {
  return (
    <div className="flex-1 overflow-hidden">
      <ManageTable data={data} />
    </div>
  );
}