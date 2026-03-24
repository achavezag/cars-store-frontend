import { getColorHex, getColorName } from "@/lib/helpers/color-helper";
import { Movement } from "@/lib/types/@types";

type Props = {
  movement: Movement;
};

export default function MovementCard({ movement }: Props) {
  const isPurchase = movement.type === 0;

  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  return (
    <div className="border border-chart-2 rounded-lg px-4 py-2 shadow-sm flex flex-col min-h-55">

      {/* HEADER */}
      <div className="flex justify-between items-center pb-2 border-b border-chart-1">
        <span
          className={`px-2 py-0.5 rounded text-sm font-medium ${
            isPurchase
              ? "bg-green-100 text-green-700"
              : "bg-orange-100 text-orange-700"
          }`}
        >
          {isPurchase ? "Purchase" : "Sale"}
        </span>
        <div className="text-sm text-gray-500">
          {new Date(movement.date).toLocaleString()}
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="text-sm py-2">
        {movement.description}
      </div>

      {/* CARS */}
      <div className="text-sm space-y-1 flex-1">
        {movement.cars.map((c) => {
          const colorHex = getColorHex(c.color);
          const colorName = getColorName(c.color);

          return (
            <div key={c.carId} className="flex justify-between items-center">

              <div className="flex w-4/5 items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full border border-gray-400"
                  style={{ backgroundColor: colorHex }}
                />
                <div className="flex w-full">
                  <span className="w-[35%]">
                    {c.make} 
                  </span>
                  <span className="w-[35%]">
                   {c.model} 
                  </span>
                  <span className="w-[15%]">
                   ({c.year})
                  </span>
                  <span className="flex w-[15%] justify-end">
                    {colorName}
                  </span>
                </div>
              </div>

              <div>{currency.format(c.unitPrice)}</div>

            </div>
          );
        })}
      </div>

      {/* TOTAL */}
      <div className="flex justify-end font-semibold pt-2 border-t border-chart-1 mt-auto">
        Total: {currency.format(movement.total)}
      </div>

    </div>
  );
}