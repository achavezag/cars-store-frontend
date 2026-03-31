"use client";

import { useQuery } from "@tanstack/react-query";
import MovementCard from "@/components/Movement/movement-card";
import { getMovements } from "@/lib/api/inventory";
import { Movement, MovementType } from "@/lib/types/@types";
import { useState } from "react";
import { motion } from "framer-motion";
import MovementCardSkeleton from "@/components/Movement/movement-card-squeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

export default function MovementsClient() {
  const [filter, setFilter] = useState<MovementType>("all");
  const [from, setFrom] = useState<string | undefined>();
  const [to, setTo] = useState<string | undefined>();

  const { data = [], isLoading } = useQuery<Movement[]>({
    queryKey: ["movements", { from, to }],
    queryFn: () => {
      console.log("Fetching with:", { from, to });
      return getMovements({ from, to });
    },
  });

  const sorted = [...data].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const filtered = sorted.filter((m) => {
    if (filter === "all") return true;
    if (filter === "purchase") return m.type === 0;
    if (filter === "sale") return m.type === 1;
    return true;
  });

  const counts = {
    all: data.length,
    purchase: data.filter(m => m.type === 0).length,
    sale: data.filter(m => m.type === 1).length,
  };

  return (
    <div className="px-2 space-y-4 pb-4">

      {/* FILTERS */}
      <div className="sticky top-0 bg-white z-10 border-b border-chart-1 flex justify-between py-2 pr-2">
        
        <Tabs
          value={filter}
          onValueChange={(value) => {
            if (value === "all" || value === "purchase" || value === "sale") {
              setFilter(value);
            }
          }}
        >
          <TabsList className="grid grid-cols-3 w-96 bg-chart-1">
            <TabsTrigger value="all">
              All ({counts.all})
            </TabsTrigger>
            <TabsTrigger value="purchase">
              Purchases ({counts.purchase})
            </TabsTrigger>
            <TabsTrigger value="sale">
              Sales ({counts.sale})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">From</span>
          <input
            type="date"
            value={from || ""}
            onChange={(e) => setFrom(e.target.value || undefined)}
            className="border rounded px-2 py-1 text-sm"          />

          <span className="text-sm text-gray-500">To</span>
          <input
            type="date"
            value={to || ""}
            onChange={(e) => setTo(e.target.value || undefined)}
            className="border rounded px-2 py-1 text-sm"
          />

          {(from || to) && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setFrom(undefined);
                setTo(undefined);
              }}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
       
      </div>

      {/* CARDS */}
      {isLoading ? (
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <MovementCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-2 gap-4"
        >
          {filtered.map((m) => (
            <motion.div
              key={m.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MovementCard movement={m} />
            </motion.div>
          ))}
        </motion.div>
      )}

    </div>
  );
}