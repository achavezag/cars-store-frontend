import { create } from "zustand";
import { colors } from '../lib/utils/colors-dictionary';

export type PurchaseItem = {
  id: string;
  modelId: string;
  name: string;
  modelFactor: number;
  year: number;
  mileage: number,
  colorIndex: number;
  quantity: number;
};

type PurchaseStore = {
  initialRows: PurchaseItem[];
  rows: PurchaseItem[];

  setInitialRows: (rows: PurchaseItem[]) => void;
  reset: () => void;

  changeYear: (index: number, delta: number) => void;
  changeColor: (index: number, delta: number) => void;
  changeMileage: (index: number, value: number) => void;
  changeQuantity: (index: number, delta: number) => void;

  duplicateRow: (index: number) => void;
  removeRow: (index: number) => void;
}

export const usePurchaseStore = create<PurchaseStore>((set, get) => ({

  initialRows: [],
  rows: [],

  setInitialRows: (rows) =>
    set({
      initialRows: rows,
      rows
    }),

  reset: () =>
    set((state) => ({
      rows: state.initialRows
    })),

  changeYear: (i, delta) => {
    const currentYear = new Date().getFullYear()

    set(state => ({
      rows: state.rows.map((r, idx) => {
        if (idx !== i) return r

        const newYear = r.year + delta
        if (newYear < currentYear - 10 || newYear > currentYear) return r

        return { ...r, year: newYear }
      })
    }))
  },

  changeColor: (i, delta) => {
    const colorsLength = colors.length;

    set(state => ({
      rows: state.rows.map((r, idx) => {
        if (idx !== i) return r;

        let newIndex = r.colorIndex + delta;

        if (newIndex < 0) newIndex = colorsLength - 1;
        if (newIndex >= colorsLength) newIndex = 0;

        return { ...r, colorIndex: newIndex };
      })
    }))
  },

  changeMileage: (index: number, value: number) =>
    set((state) => ({
      rows: state.rows.map((r, i) =>
        i === index ? { ...r, mileage: Math.max(0, value) } : r
      )
    })),

  changeQuantity: (i, delta) =>
    set(state => ({
      rows: state.rows.map((r, idx) => {
        if (idx !== i) return r

        const q = r.quantity + delta
        if (q < 1) return r

        return { ...r, quantity: q }
      })
    })),

  duplicateRow: (index) =>
    set(state => {
      const newRow = {
        ...state.rows[index],
        id: crypto.randomUUID()
      }

      return {
        rows: [
          ...state.rows.slice(0, index + 1),
          newRow,
          ...state.rows.slice(index + 1)
        ]
      }
    }),

  removeRow: (index) =>
    set(state => {
      if (state.rows.length === 1) return state

      return {
        rows: state.rows.filter((_, i) => i !== index)
      }
    }),

}))
