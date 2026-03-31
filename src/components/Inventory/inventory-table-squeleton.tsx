export default function InventoryTableSkeleton() {
  return (
    <div className="flex flex-col h-full rounded-md border">

      {/* HEADER */}
      <div className="bg-blue-800 h-10" />

      {/* BODY */}
      <div className="flex-1 p-2 space-y-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-10 rounded bg-gray-200 animate-pulse"
          />
        ))}
      </div>

      {/* FOOTER */}
      <div className="h-12 border-t bg-white" />

    </div>
  );
}