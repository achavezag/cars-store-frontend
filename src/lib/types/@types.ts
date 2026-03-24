export type PurchaseRow = {
  id: string;
  modelId: string;
  name: string;
  modelFactor: number;
  year: number;
  mileage: number;
  colorIndex: number;
  quantity: number;
};

export type PurchaseHandlers = {
  changeYear: (rowIndex: number, delta: number) => void;
  changeColor: (rowIndex: number, delta: number) => void;
  changeMileage: (rowIndex: number, delta: number) => void;
  changeQuantity: (rowIndex: number, delta: number) => void;
  duplicateRow: (rowIndex: number) => void;
  removeRow: (rowIndex: number) => void;
};

export type MovementType = "all" | "purchase" | "sale";

export type Movement = {
  id: string;
  type: number;
  date: string;
  total: number;
  description: string;
  cars: {
    carId: string;
    make: string;
    model: string;
    year: number;
    color: string;
    unitPrice: number;
  }[];
};
