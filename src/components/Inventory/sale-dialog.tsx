"use client";

import { toast } from "sonner";
import { InventoryCar } from "@/lib/types/inventory";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getColorName } from '@/lib/helpers/color-helper';
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createSale } from "@/lib/api/inventory";
import { useState } from "react";
import { Input } from '@/components/ui/input';

type Props = {
  open: boolean;
  onClose: () => void;
  car: InventoryCar | null;
};

export default function CarDetailsDialog({ open,  onClose, car }: Props) {
  const [description, setDescription] = useState<string>("");
   
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createSale,

     // Optimistic update
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: ["inventory"] });

      const previous = queryClient.getQueryData<InventoryCar[]>(["inventory"]);

      queryClient.setQueryData<InventoryCar[]>(["inventory"], (old = []) =>
        old.filter(car => car.id !== variables.carId)
      );

      return { previous };
    },

    // Rollback si falla
    onError: (err, variables, context) => {
      queryClient.setQueryData(["inventory"], context?.previous);
      toast.error("Error creating sale");
    },
  
    // Confirmación final
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      queryClient.invalidateQueries({ queryKey: ["movements"] });
    
      toast.success("Sale created");
      onClose();
    },
  });

  function handleConfirm() {
    if (!car) return;

    mutate({
      carId: car.id,
      salePrice: salePrice,
      description
    });
  }

  if (!car) return null;

  const salePrice = car?.purchasePrice + (car?.purchasePrice / 4);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>

        <DialogHeader>
          <DialogTitle>Car Details</DialogTitle>
        </DialogHeader>

        <Card className="px-2 py-0">
        <div className="grid grid-cols-2 space-y-2 pt-2">
          <p><strong>Make:</strong> {car.make}</p>
          <p><strong>Year:</strong> {car.year}</p>
          <p><strong>Model:</strong> {car.model}</p>
          <p><strong>Mileage:</strong> {car.mileage}</p>
          <p><strong>Color:</strong> {getColorName(car.color)}</p> 
          <p><strong>Price:</strong>{` $ ${salePrice}`}</p>         
        </div>
        </Card>

        <DialogFooter className="flex items-center justify-between">
          <div className="flex w-full">
            <Input
              type="text"
              placeholder="Sale description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border rounded px-2 py-1 w-full"
            />  
          </div>
          <div className="flex gap-4">
            <Button 
              variant="outline" 
              className="border px-3 py-1 rounded cursor-pointer" 
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button
              className="bg-blue-600 text-white px-3 py-1 rounded cursor-pointer"
              onClick={handleConfirm}
              disabled={isPending || !description.trim()}
            >
              {isPending ? "Processing..." : "Accept"}
            </Button>
          </div>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}