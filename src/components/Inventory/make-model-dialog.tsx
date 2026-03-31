"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Plus, Trash2 } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createMake, createModel, getAvailables } from "@/lib/api/inventory";
import { SearchableSelect } from "../ui/searchable-select";
import { toast } from 'sonner';
import { makeSchema, modelSchema } from "@/lib/schemas/schemas";
import { motion, AnimatePresence } from 'framer-motion';
import { AvailableMakes, ModelsByMake } from "@/lib/types/inventory";

type Props = {
  open: boolean;
  onClose: () => void;
};

type MakeRow = {
  make: string;
  country: string;
  factor: number | "";
};

type ModelRow = {
  makeId: string;
  model: string;
  factor: number | "";
};

export default function CreateMakeModelDialog({ open, onClose }: Props) {
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<"make" | "model">("make");

  const [makeRows, setMakeRows] = useState<MakeRow[]>([
    { make: "", country: "", factor: "" },
  ]);

  const [modelRows, setModelRows] = useState<ModelRow[]>([
    { makeId: "", model: "", factor: "" },
  ]);

  const isMake = mode === "make";

  const { data: makes = [] } = useQuery({
    queryKey: ["makes"],
    queryFn: getAvailables,
  });

  const makeMutation = useMutation({
    mutationFn: createMake,

    onMutate: async (newMake) => {
      await queryClient.cancelQueries({ queryKey: ["makes"] });

      const previous = queryClient.getQueryData(["makes"]);

      queryClient.setQueryData(["makes"], (old: AvailableMakes[] = []) => [
        ...old,
        {
          id: crypto.randomUUID(),
          name: newMake.name,
          country: newMake.country,
          factor: newMake.factor,
        },
      ]);

      return { previous };
    },

    onError: (_err, _newMake, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["makes"], context.previous);
      }
      toast.error("Error creating makes");
    },
  });
  
  const modelMutation = useMutation({
    mutationFn: createModel,

    onMutate: async (newModel) => {
      await queryClient.cancelQueries({ queryKey: ["models"] });

      const previous = queryClient.getQueryData(["models"]);

      queryClient.setQueryData(["models"], (old: ModelsByMake[] = []) => [
        ...old,
        {
          id: crypto.randomUUID(),
          makeId: newModel.makeId,
          make: "",
          name: newModel.name,
          factor: newModel.factor,
        },
      ]);

      return { previous };
    },

    onError: (_err, _newModel, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["models"], context.previous);
      }
      toast.error("Error creating models");
    },
  });

  function addRow() {
    if (isMake) {
      setMakeRows((prev) => [...prev, { make: "", country: "", factor: "" }]);
    } else {
      setModelRows((prev) => [...prev, { makeId: "", model: "", factor: "" }]);
    }
  };

  function removeMakeRow(index: number) {
    setMakeRows((prev) => prev.filter((_, i) => i !== index));
  }

  function removeModelRow(index: number) {
    setModelRows((prev) => prev.filter((_, i) => i !== index));
  }

  function updateMakeRow<K extends keyof MakeRow>(
    index: number,
    field: K,
    value: MakeRow[K]
  ) {
    setMakeRows((prev) => {
      const copy = [...prev];
      copy[index][field] = value;
      return copy;
    });
  };

  function updateModelRow<K extends keyof ModelRow>(
    index: number,
    field: K,
    value: ModelRow[K]
  ) {
    setModelRows((prev) => {
      const copy = [...prev];
      copy[index][field] = value;
      return copy;
    });
  };

  const hasEmptyMake = makeRows.some(
    (r) => !r.make || !r.country || r.factor === "" || r.factor === null || r.factor === undefined
  );

  const hasEmptyModel = modelRows.some(
    (r) => !r.makeId || !r.model || r.factor === "" || r.factor === null || r.factor === undefined
  );

  async function handleSubmit() {
    try {
      if (isMake) {
        const validRows = makeRows.map((row) => {
          const parsed = makeSchema.safeParse({
            name: row.make,
            country: row.country,
            factor: Number(row.factor),
          });
          
          if (!parsed.success) {
            throw new Error("Invalid make data");            
          }

          return parsed.data;
        });
        console.log("VR", validRows);
        await Promise.all(validRows.map((r) => makeMutation.mutateAsync(r)));
        
        await queryClient.invalidateQueries({ queryKey: ["makes"] });        
        toast.success("Makes created");
      
      } else {
        const validRows = modelRows.map((row) => {
          const parsed = modelSchema.safeParse({
            makeId: row.makeId,
            name: row.model,
            factor: Number(row.factor),
          });
          
          if (!parsed.success) {
            throw new Error("Invalid model data");            
          }

          return parsed.data;
        });
        
        await Promise.all(validRows.map((r) => modelMutation.mutateAsync(r)));

        await queryClient.invalidateQueries({ queryKey: ["inventory"] });
        await queryClient.invalidateQueries({ queryKey: ["models"] });        
        toast.success("Models created");
      }
      
      handleClose();

    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }     
  };

  function handleClose() {
    setMakeRows([{ make: "", country: "", factor: "" }]);
    setModelRows([{ makeId: "", model: "", factor: "" }]);
    setMode("make");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="min-w-xl">

        {/* HEADER */}
        <DialogHeader>
          <div className="flex items-center justify-between w-full border-b pb-2">
            <DialogTitle className="pl-2">
              {isMake ? "Add Make" : "Add Model"}
            </DialogTitle>

            <div className="flex items-center gap-2 text-sm pr-12">
              <span className={!isMake ? "text-gray-400" : ""}>Make</span>

              <Switch
                checked={!isMake}
                onCheckedChange={(checked) =>
                  setMode(checked ? "model" : "make")
                }
              />

              <span className={isMake ? "text-gray-400" : ""}>Model</span>
            </div>
          </div>
        </DialogHeader>

        {/* TABLE HEADER */}
        <div className="flex gap-2 px-2 text-sm font-semibold text-gray-600">
          {isMake ? (
            <>
              <span className="w-[40%]">Make</span>
              <span className="w-[40%]">Country</span>
              <span className="w-[20%]">Factor</span>
            </>
          ) : (
            <>
              <span className="w-[40%]">Make</span>
              <span className="w-[40%]">Model</span>
              <span className="w-[20%]">Factor</span>
            </>
          )}
        </div>

        {/* ROWS */}
        <div className="space-y-2 max-h-[50vh] overflow-auto border rounded-lg p-2">

          {isMake
            ? <AnimatePresence>            
              {makeRows.map((row, i) => (
                  <motion.div
                    key={i}
                    layout
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="flex gap-2 items-center"
                  >
                    <Input
                      className="w-[40%]"
                      placeholder="Make"
                      value={row.make}
                      onChange={(e) =>
                        updateMakeRow(i, "make", e.target.value)
                      }
                    />

                    <Input
                      className="w-[40%]"
                      placeholder="Country"
                      value={row.country}
                      onChange={(e) =>
                        updateMakeRow(i, "country", e.target.value)
                      }
                    />

                    <Input
                      className="w-[20%]"
                      type="number"
                      placeholder="Factor"
                      value={row.factor}
                      onChange={(e) =>
                        updateMakeRow(i, "factor", Number(e.target.value))
                      }
                    />

                    {makeRows.length > 1 && (
                      <div className="flex items-center">
                        <Trash2
                          className="w-4 h-4 text-red-500 cursor-pointer"
                          onClick={() => removeMakeRow(i)}
                        />
                      </div>
                    )}

                  </motion.div>
                ))}
              </AnimatePresence>
            : <AnimatePresence>
              {modelRows.map((row, i) => (
                <motion.div
                  key={i}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex gap-2 items-center"
                >
                  <div className="w-[40%]">
                    <SearchableSelect
                      options={makes.map((m) => ({
                        label: m.name,
                        value: m.id,
                      }))}
                      value={row.makeId}
                      onChange={(value) => updateModelRow(i, "makeId", value || "")}
                      placeholder="Select make"
                    />
                  </div>

                  <Input
                    className="w-[40%]"
                    placeholder="Model"
                    value={row.model}
                    onChange={(e) =>
                      updateModelRow(i, "model", e.target.value)
                    }
                  />

                  <Input
                    className="w-[20%]"
                    type="number"
                    placeholder="Factor"
                    value={row.factor}
                    onChange={(e) =>
                      updateModelRow(i, "factor", Number(e.target.value))
                    }
                  />

                  {modelRows.length > 1 && (
                    <div className="flex items-center">
                      <Trash2
                        className="w-4 h-4 text-red-500 cursor-pointer"
                        onClick={() => removeModelRow(i)}
                      />
                    </div>
                  )}

                </motion.div>
              ))}
              </AnimatePresence>
          }

        </div>

        {/* ADD ROW */}
        <div className="flex justify-center">
          <button
            onClick={addRow}
            className="flex items-center justify-center w-10 h-10 rounded-full border hover:bg-gray-100 transition"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* FOOTER */}
        <DialogFooter>
          <Button 
            variant="outline"
            className="border px-3 py-1 rounded cursor-pointer" 
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            className="bg-blue-600 text-white px-3 py-1 rounded cursor-pointer w-16" 
            onClick={handleSubmit}
            disabled={(isMake ? hasEmptyMake : hasEmptyModel) || makeMutation.isPending || modelMutation.isPending}
          >
            {makeMutation.isPending || modelMutation.isPending ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}