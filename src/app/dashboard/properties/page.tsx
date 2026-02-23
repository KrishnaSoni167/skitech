import { Building2, MapPin, BedDouble, UtensilsCrossed, MoreHorizontal } from "lucide-react";

const properties = [
  {
    name: "Grand Horizon Hotel",
    address: "123 Marina Drive, Miami, FL 33101",
    type: "Franchise",
    rooms: 142,
    restaurant: true,
    departments: ["Operations", "Front Desk", "Finance", "Maintenance", "Sales", "Marketing"],
    occupancy: 82,
  },
  {
    name: "Skyline Suites",
    address: "456 Elm Street, Austin, TX 73301",
    type: "Owner-operated",
    rooms: 68,
    restaurant: false,
    departments: ["Operations", "Front Desk", "Finance", "Maintenance"],
    occupancy: 74,
  },
  {
    name: "The Amiras Residence",
    address: "789 Oak Boulevard, Denver, CO 80201",
    type: "Non-franchise",
    rooms: 95,
    restaurant: true,
    departments: ["Operations", "Front Desk", "Finance", "Maintenance", "Amiras", "Evi", "Revenue"],
    occupancy: 91,
  },
];

export default function PropertiesPage() {
  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Properties</h1>
          <p className="mt-1 text-sm text-muted">
            Manage property profiles, departments, and vendor associations.
          </p>
        </div>
        <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors">
          Add Property
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {properties.map((p) => (
          <div
            key={p.name}
            className="rounded-lg border border-border bg-white"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-border p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-accent-light">
                  <Building2 className="h-4 w-4 text-accent" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">{p.name}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                    <MapPin className="h-3 w-3" />
                    {p.address}
                  </p>
                </div>
              </div>
              <button className="text-muted hover:text-foreground">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>

            {/* Details */}
            <div className="p-5">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-muted">Type</p>
                  <p className="mt-1 text-sm font-medium">{p.type}</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Rooms</p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-medium">
                    <BedDouble className="h-3 w-3 text-muted" />
                    {p.rooms}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted">Restaurant</p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-medium">
                    <UtensilsCrossed className="h-3 w-3 text-muted" />
                    {p.restaurant ? "Yes" : "No"}
                  </p>
                </div>
              </div>

              {/* Occupancy */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted">Occupancy</span>
                  <span className="font-medium">{p.occupancy}%</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-accent-light">
                  <div
                    className="h-1.5 rounded-full bg-accent"
                    style={{ width: `${p.occupancy}%` }}
                  />
                </div>
              </div>

              {/* Departments */}
              <div className="mt-4">
                <p className="text-xs text-muted">Departments</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {p.departments.map((d) => (
                    <span
                      key={d}
                      className="rounded bg-accent-light px-2 py-0.5 text-xs text-accent"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
