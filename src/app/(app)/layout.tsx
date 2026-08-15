import { AppSidebar, AppHeader, MobileNav } from "@/components/layout/app-nav";
import { DisclaimerBanner } from "@/components/ui/disclaimer";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex flex-1 flex-col pb-16 lg:pb-0">
        <AppHeader />
        <main className="flex-1 p-4 lg:p-6">
          <div className="mb-4 hidden lg:block">
            <DisclaimerBanner className="text-xs" />
          </div>
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
