"use client";

import ManageTable from "@/components/Manage/manage-table";
import { AvailableMakes } from "@/lib/types/inventory";
import { Button } from "@/components/ui/button";
import { Plus } from 'lucide-react';
import CreateMakeModelDialog from "@/components/Inventory/make-model-dialog";
import { useState } from "react";

type ManageClientProps = {
  data: AvailableMakes[]
}

export default function ManageClient({ data }: ManageClientProps) {
  const [openAddDialog, setOpenAddDialog] = useState<boolean>(false);
  
  return (
    <div className="flex-1 overflow-hidden">
      <ManageTable data={data} />    

    {/* FLOATING BUTTON */}
    <Button
      className="fixed bottom-16 right-6 z-50 w-12 h-12 rounded-full bg-blue-600 text-white text-2xl shadow-lg hover:bg-blue-700 transition flex items-center justify-center"
      onClick={() => setOpenAddDialog(true)}
    >
      <Plus className="w-6 h-6" />
    </Button>

    <CreateMakeModelDialog
      open={openAddDialog}
      onClose={() => setOpenAddDialog(false)}
    />
    </div>
  );
}