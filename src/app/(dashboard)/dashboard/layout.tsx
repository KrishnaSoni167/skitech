import Sidebar from "@/components/dashboard/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-accent-light/50">
      <Sidebar />
      <main className="ml-56 min-h-screen">
        <div className="px-8 py-8">{children}</div>
      </main>
    </div>
  );
}
