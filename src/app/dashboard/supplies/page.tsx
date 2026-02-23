import { Search, Filter, AlertTriangle, ArrowUpRight, ArrowDownRight, MoreHorizontal, Package } from "lucide-react";

const inventory = [
  { item: "Bed Linens (King)", category: "Housekeeping", stock: 12, min: 25, department: "Operations", lastMovement: "Out: 8 units", date: "Feb 20" },
  { item: "Bathroom Amenity Kits", category: "Guest Supplies", stock: 8, min: 30, department: "Front Desk", lastMovement: "Out: 15 units", date: "Feb 21" },
  { item: "Paper Towels (Case)", category: "Cleaning", stock: 15, min: 20, department: "Operations", lastMovement: "In: 50 units", date: "Feb 18" },
  { item: "Cleaning Solution (Gal)", category: "Cleaning", stock: 4, min: 10, department: "Maintenance", lastMovement: "Out: 3 units", date: "Feb 22" },
  { item: "Mini Bar — Soda", category: "F&B", stock: 6, min: 24, department: "Amiras", lastMovement: "Out: 12 units", date: "Feb 21" },
  { item: "Pillow Cases (Standard)", category: "Housekeeping", stock: 85, min: 40, department: "Laundry", lastMovement: "In: 100 units", date: "Feb 19" },
  { item: "Hand Soap (Bulk)", category: "Guest Supplies", stock: 32, min: 15, department: "Operations", lastMovement: "In: 20 units", date: "Feb 17" },
  { item: "Key Cards", category: "Front Desk", stock: 240, min: 100, department: "Front Desk", lastMovement: "In: 500 units", date: "Feb 15" },
  { item: "Toilet Paper (Case)", category: "Housekeeping", stock: 45, min: 30, department: "Operations", lastMovement: "Out: 20 units", date: "Feb 22" },
  { item: "Coffee Pods (Box)", category: "F&B", stock: 18, min: 20, department: "Front Desk", lastMovement: "Out: 6 units", date: "Feb 21" },
];

export default function SuppliesPage() {
  const lowStock = inventory.filter((i) => i.stock < i.min);
  const totalItems = inventory.reduce((acc, i) => acc + i.stock, 0);

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Supplies & Stock</h1>
          <p className="mt-1 text-sm text-muted">
            {inventory.length} items tracked &middot; {lowStock.length} below minimum.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="rounded-md border border-border bg-white px-4 py-2 text-sm font-medium shadow-sm text-foreground hover:bg-accent-light transition-colors">
            Stock In
          </button>
          <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-accent/90 transition-colors">
            Stock Out
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Total Units</p>
          </div>
          <p className="mt-2 text-2xl font-bold">{totalItems}</p>
          <p className="mt-1 text-xs text-muted">across {inventory.length} items</p>
        </div>
        <div className="card border-warning/20 p-5">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-warning" strokeWidth={1.5} />
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Low Stock</p>
          </div>
          <p className="mt-2 text-2xl font-bold text-warning">{lowStock.length}</p>
          <p className="mt-1 text-xs text-muted">items below minimum</p>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-2">
            <ArrowDownRight className="h-4 w-4 text-success" strokeWidth={1.5} />
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Last Restock</p>
          </div>
          <p className="mt-2 text-2xl font-bold">Feb 19</p>
          <p className="mt-1 text-xs text-muted">Pillow Cases — 100 units</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="mb-5 flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
          <input
            type="text"
            placeholder="Search inventory..."
            className="w-full rounded-md border border-border bg-white py-2 pl-9 pr-4 text-sm shadow-sm placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>
        <button className="flex items-center gap-2 rounded-md border border-border bg-white px-3 py-2 text-sm shadow-sm text-muted hover:text-foreground transition-colors">
          <Filter className="h-4 w-4" strokeWidth={1.5} />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-accent-light/50">
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">Item</th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">Category</th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">Department</th>
              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted">Stock</th>
              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-muted">Min</th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">Last Movement</th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {inventory.map((item) => {
              const isLow = item.stock < item.min;
              const isIn = item.lastMovement.startsWith("In");
              return (
                <tr key={item.item} className="hover:bg-accent-light/30 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      {isLow && <AlertTriangle className="h-3.5 w-3.5 text-warning" strokeWidth={1.5} />}
                      <span className={`text-sm font-medium ${isLow ? "text-warning" : ""}`}>{item.item}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-muted">{item.category}</td>
                  <td className="px-5 py-3.5">
                    <span className="rounded bg-accent-light px-2 py-0.5 text-xs text-accent">{item.department}</span>
                  </td>
                  <td className={`px-5 py-3.5 text-right text-sm font-semibold ${isLow ? "text-danger" : ""}`}>
                    {item.stock}
                  </td>
                  <td className="px-5 py-3.5 text-right text-sm text-muted">{item.min}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5 text-xs text-muted">
                      {isIn ? (
                        <ArrowDownRight className="h-3 w-3 text-success" />
                      ) : (
                        <ArrowUpRight className="h-3 w-3 text-danger" />
                      )}
                      {item.lastMovement} &middot; {item.date}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button className="text-muted hover:text-foreground">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
