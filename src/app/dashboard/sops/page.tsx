import { FileText, Clock, Eye, MoreHorizontal, Search } from "lucide-react";

const sops = [
  {
    title: "Guest Check-in Procedure",
    department: "Front Desk",
    version: "v3.2",
    lastUpdated: "Jan 15, 2025",
    visibility: "All Staff",
    status: "published",
  },
  {
    title: "Room Cleaning Standards",
    department: "Operations",
    version: "v2.1",
    lastUpdated: "Feb 02, 2025",
    visibility: "Operations, Laundry",
    status: "published",
  },
  {
    title: "Revenue Reporting Guidelines",
    department: "Finance",
    version: "v1.4",
    lastUpdated: "Dec 20, 2024",
    visibility: "Finance, GM",
    status: "published",
  },
  {
    title: "Social Media Posting Policy",
    department: "Marketing",
    version: "v1.0",
    lastUpdated: "Feb 10, 2025",
    visibility: "Marketing, Sales",
    status: "draft",
  },
  {
    title: "Emergency Evacuation Protocol",
    department: "Operations",
    version: "v4.0",
    lastUpdated: "Jan 28, 2025",
    visibility: "All Staff",
    status: "published",
  },
  {
    title: "OTA Listing Optimization",
    department: "Sales",
    version: "v2.0",
    lastUpdated: "Feb 05, 2025",
    visibility: "Sales, Marketing, Revenue",
    status: "review",
  },
  {
    title: "Laundry Processing Workflow",
    department: "Laundry",
    version: "v1.3",
    lastUpdated: "Nov 12, 2024",
    visibility: "Laundry, Operations",
    status: "published",
  },
  {
    title: "Amiras Dining Service Standards",
    department: "Amiras",
    version: "v2.5",
    lastUpdated: "Jan 05, 2025",
    visibility: "Amiras, Operations",
    status: "published",
  },
];

const statusStyles: Record<string, string> = {
  published: "bg-success/10 text-success",
  draft: "bg-muted/10 text-muted",
  review: "bg-warning/10 text-warning",
};

export default function SOPsPage() {
  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Standard Operating Procedures
          </h1>
          <p className="mt-1 text-sm text-muted">
            Create, version, and manage SOPs across departments.
          </p>
        </div>
        <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors">
          New SOP
        </button>
      </div>

      {/* Search */}
      <div className="mb-5">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
          <input
            type="text"
            placeholder="Search SOPs..."
            className="w-full rounded-md border border-border bg-white py-2 pl-9 pr-4 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* SOP Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sops.map((sop) => (
          <div
            key={sop.title}
            className="flex flex-col rounded-lg border border-border bg-white p-5 hover:border-accent/30 transition-colors"
          >
            <div className="flex items-start justify-between">
              <FileText className="h-4 w-4 text-accent" strokeWidth={1.5} />
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${statusStyles[sop.status]}`}
              >
                {sop.status}
              </span>
            </div>
            <h3 className="mt-3 text-sm font-semibold leading-snug">
              {sop.title}
            </h3>
            <span className="mt-1.5 inline-block w-fit rounded bg-accent-light px-2 py-0.5 text-xs text-accent">
              {sop.department}
            </span>
            <div className="mt-auto pt-4 flex items-center justify-between border-t border-border">
              <div className="space-y-1">
                <p className="flex items-center gap-1 text-xs text-muted">
                  <Clock className="h-3 w-3" />
                  {sop.lastUpdated}
                </p>
                <p className="flex items-center gap-1 text-xs text-muted">
                  <Eye className="h-3 w-3" />
                  {sop.visibility}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-muted">
                  {sop.version}
                </span>
                <button className="text-muted hover:text-foreground">
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
