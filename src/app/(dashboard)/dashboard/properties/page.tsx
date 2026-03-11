import Image from "next/image";
import { MapPin, BedDouble, UtensilsCrossed, MoreHorizontal, Users } from "lucide-react";

const properties = [
  {
    name: "Grand Horizon property",
    address: "123 Marina Drive, Miami, FL 33101",
    type: "Franchise",
    rooms: 142,
    restaurant: true,
    employees: 22,
    departments: ["Operations", "Front Desk", "Finance", "Maintenance", "Sales", "Marketing"],
    occupancy: 82,
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=400&fit=crop&q=80",
    revenue: "$8,420",
  },
  {
    name: "Skyline Suites",
    address: "456 Elm Street, Austin, TX 73301",
    type: "Owner-operated",
    rooms: 68,
    restaurant: false,
    employees: 12,
    departments: ["Operations", "Front Desk", "Finance", "Maintenance"],
    occupancy: 74,
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=400&fit=crop&q=80",
    revenue: "$2,860",
  },
  {
    name: "The Amiras Residence",
    address: "789 Oak Boulevard, Denver, CO 80201",
    type: "Non-franchise",
    rooms: 95,
    restaurant: true,
    employees: 13,
    departments: ["Operations", "Front Desk", "Finance", "Maintenance", "Amiras", "Evi", "Revenue"],
    occupancy: 91,
    img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=400&fit=crop&q=80",
    revenue: "$4,200",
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
        <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-accent/90 transition-colors">
          Add Property
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {properties.map((p) => (
          <div key={p.name} className="card overflow-hidden">
            {/* Cover image */}
            <div className="relative h-44 overflow-hidden">
              <Image
                src={p.img}
                alt={p.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute top-3 right-3">
                <button className="flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-muted backdrop-blur-sm hover:bg-white">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <h3 className="text-base font-semibold text-white">{p.name}</h3>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-white/80">
                  <MapPin className="h-3 w-3" />
                  {p.address}
                </p>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 divide-x divide-border border-b border-border">
              <div className="px-3 py-3 text-center">
                <p className="text-xs text-muted">Type</p>
                <p className="mt-0.5 text-xs font-semibold">{p.type}</p>
              </div>
              <div className="px-3 py-3 text-center">
                <p className="text-xs text-muted">Rooms</p>
                <p className="mt-0.5 flex items-center justify-center gap-1 text-xs font-semibold">
                  <BedDouble className="h-3 w-3 text-muted" />
                  {p.rooms}
                </p>
              </div>
              <div className="px-3 py-3 text-center">
                <p className="text-xs text-muted">Staff</p>
                <p className="mt-0.5 flex items-center justify-center gap-1 text-xs font-semibold">
                  <Users className="h-3 w-3 text-muted" />
                  {p.employees}
                </p>
              </div>
              <div className="px-3 py-3 text-center">
                <p className="text-xs text-muted">Dining</p>
                <p className="mt-0.5 flex items-center justify-center gap-1 text-xs font-semibold">
                  <UtensilsCrossed className="h-3 w-3 text-muted" />
                  {p.restaurant ? "Yes" : "No"}
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="p-4">
              {/* Occupancy */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted">Occupancy</span>
                <span className="font-semibold">{p.occupancy}%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-accent-light">
                <div
                  className="h-2 rounded-full bg-accent transition-all"
                  style={{ width: `${p.occupancy}%` }}
                />
              </div>

              {/* Today's Revenue */}
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-muted">Today&apos;s Revenue</span>
                <span className="text-sm font-bold text-accent">{p.revenue}</span>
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
