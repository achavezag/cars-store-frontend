"use client";

import { createPurchase, getModels } from "@/lib/api/inventory";
import { colors } from "@/lib/utils/colors-dictionary";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import PurchaseTable from "./purchase-table";
import { usePurchaseStore } from "@/store/purchase-store";
import { toast } from "sonner";
import { groupRows } from "@/lib/helpers/purchase-group-rows";
import { purchaseSchema } from "@/lib/schemas/schemas";
import { Button } from "../ui/button";

type Props = {
  makeId: string;
  makeFactor: number;
  onClose: () => void;
}

export default function ModelsContent({ makeId, makeFactor, onClose }: Props) {

  const currentYear = new Date().getFullYear();
  const [purchaseMode, setPurchaseMode] = useState<boolean>(false);
  const [description, setDescription] = useState<string>("");
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createPurchase,
  
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["models", makeId] });
      queryClient.invalidateQueries({ queryKey: ["movements"] });
          
      toast.success("Purchase created");
      reset();
      onClose();
    },
  
    onError: () => {
      toast.error("Error creating purchase");
    }
  });

   const {
    rows,
    initialRows,
    setInitialRows,
    changeYear,
    changeColor,
    changeQuantity,
    changeMileage,
    duplicateRow,
    removeRow,
    reset
  } = usePurchaseStore();

  const { data, isLoading, isError: isQueryError } = useQuery({
    queryKey: ["models", makeId],
    queryFn: () => getModels(makeId),
    enabled: !!makeId
  });

  useEffect(() => {
    if (!data) return;

    const mapped = data.map(m => ({
      id: crypto.randomUUID(),
      modelId: m.id,
      name: m.name,
      modelFactor: m.factor,
      year: currentYear,
      mileage: 0,
      colorIndex: 0,
      quantity: 1
    }));

    setInitialRows(mapped);
  }, [data, currentYear, setInitialRows]); 
  
  const handlers = useMemo(() => ({
    changeYear,
    changeColor,
    changeQuantity,
    changeMileage,
    duplicateRow,
    removeRow,
  }), [
    changeYear,
    changeColor,
    changeQuantity,
    changeMileage,
    duplicateRow,
    removeRow
  ]);

  const total = useMemo(() => {
    return rows.reduce((sum, r) => {
      const yearFactor = 1 - ((currentYear - r.year) * 0.02);
    
      let unit = 10000 * makeFactor * r.modelFactor * yearFactor;
      unit = Math.max(0, unit - (r.mileage / 5));
    
      return sum + unit * r.quantity;
    }, 0);
  }, [rows, makeFactor, currentYear]);   

  const buildPayload = useMemo(() => {
    const grouped = groupRows(rows);

    return {
      makeId,
      description,

      cars: grouped.map(r => {
        const yearFactor = 1 - ((currentYear - r.year) * 0.02);

        const unitPrice = 10000 * makeFactor * r.modelFactor * yearFactor - (r.mileage / 5);

        return {
          modelId: r.modelId,
          year: r.year,
          color: colors[r.colorIndex].key,
          mileage: r.mileage,
          unitPrice,
          quantity: r.quantity
        };
      })
    };
  }, [rows, description, makeId, makeFactor, currentYear]);

  if (isLoading) return <div>Loading models...</div>;
  if (isQueryError) return <div>Error loading models</div>; 

  function acceptPurchase() {
    const payload = buildPayload;
    const result = purchaseSchema.safeParse(payload);

    if (!result.success) {
      console.error(result.error.format());

      toast.error("Invalid purchase data");
      return;
    }
    console.log("PURCHASE PAYLOAD", JSON.stringify(payload, null, 2));
    mutate(payload);
  };

  if (!data?.length) {
    return <div>No models found for this make</div>;
  }

  return (
    <div className="space-y-4">

      <div className="overflow-auto max-h-[55vh]">
      {purchaseMode ? (
        <PurchaseTable
          rows={rows}
          handlers={handlers}
          makeFactor={makeFactor}
        />
      ) : (
        initialRows.map(row => (
          <div
            key={row.id}
            className="flex justify-between border rounded px-2 py-1 mb-1"
          >
            <div>{row.name}</div>
            <div>{row.modelFactor}</div>
          </div>
        ))
      )}
    </div>

      {/* TOTAL */}

      {purchaseMode && (
        <div className="flex justify-between items-center pr-12 gap-4">
        
          {/* DESCRIPTION */}
          <input
            type="text"
            placeholder="Purchase description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border rounded px-2 py-1 w-full max-w-xs"
          />

          {/* TOTAL */}
          <div className="font-semibold">
            <div className="w-fit px-2 py-1 flex border justify-end border-gray-200">
              Total: {total.toFixed(2)}
            </div>
          </div>

        </div>
      )}

      {/* BUTTONS */}

      <div className="flex justify-end gap-3 pt-2">

        {!purchaseMode && (
          <>
            <Button
              variant="outline"
              className="border px-3 py-1 rounded"
              onClick={onClose}
            >
              Close
            </Button>

            <Button
              className="bg-blue-600 text-white px-3 py-1 rounded"
              onClick={() => setPurchaseMode(true)}
            >
              Create purchase
            </Button>
          </>
        )}

        {purchaseMode && (
          <>
            <Button
              className="border px-3 py-1 rounded"
              onClick={() => {
                reset();
                setDescription("");
                setPurchaseMode(false);
              }}
            >
              Cancel
            </Button>

            <Button
              className="bg-blue-600 text-white px-3 py-1 rounded disabled:opacity-50"
              onClick={acceptPurchase}
              disabled={isPending || !description.trim()}
            >
              {isPending ? "Processing..." : "Accept"}
            </Button>
          </>
        )}

      </div>

    </div>  
  )
}