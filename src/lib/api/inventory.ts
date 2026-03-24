import { apiFetch } from "./client";
import { AvailableMakes, InventoryCar, ModelsByMake } from "../types/inventory";
// import { Movement } from "../types/@types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

/* export async function getMovements(): Promise<Movement[]> {
  return apiFetch<Movement[]>("/movements");
}; */
export async function getMovements(params?: {
  from?: string;
  to?: string;
}) {
  const query = new URLSearchParams();

  if (params?.from) query.append("dateFrom", params.from);
  if (params?.to) query.append("dateTo", params.to);

  const url = `http://localhost:5013/api/movements?${query.toString()}`;
  console.log("🚀 REQUEST URL:", url);
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Error fetching movements");
  }

  return res.json();
}

export async function getInventory(): Promise<InventoryCar[]> {
  return apiFetch<InventoryCar[]>("/inventory/cars");
};

export async function getAvailables(): Promise<AvailableMakes[]> {
  return apiFetch<AvailableMakes[]>("/Make");
};

export async function getModelsByMake(makeId: string): Promise<ModelsByMake[]> {
  return apiFetch<ModelsByMake[]>(`/Model/${makeId}`)
};

export async function createPurchase(payload: {
  makeId: string;
  description: string;
  cars: {
    modelId: string;
    year: number;
    color: string;
    mileage: number;
    unitPrice: number;
    quantity: number;
  }[];
}) {
  const res = await fetch(`${API_URL}/purchases`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) throw new Error("Failed to create purchase");

  return res.json();
};

export async function createSale(payload: {
  carId: string;
  salePrice: number;
  description: string;
}) {
  const res = await fetch(`${API_URL}/sales`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json" 
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) throw new Error("Failed to create sale");

  return res.json();  
};