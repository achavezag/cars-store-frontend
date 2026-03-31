export interface InventoryCar {
  id: string;
  make: string;
  model: string;
  year: number;
  color: string;
  mileage: number;
  status: number;
  purchasePrice: number;
};

export interface InventoryCarFilters {
  make: string | undefined;
  model: string | undefined;
  year: string;
  color: string;
  mileage: string;
};

export interface AvailableMakes {
  id: string;
  name: string;
  country: string;
  countryCode?: string;
  factor: number; 
};

export interface ModelsByMake {
  id: string;
  makeId: string;
  make: string;
  name: string;
  factor: number;
};
