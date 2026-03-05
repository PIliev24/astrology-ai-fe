"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileSidebarContent } from "@/components/layout/mobile-sidebar-content";
import { MobileTopBar } from "@/components/layout/mobile-top-bar";
import { useAuth } from "@/hooks";
import { cn } from "@/lib/utils";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import { ChartProvider, useChartContext } from "@/contexts/chart-context";
import { CreateChartDialog } from "@/components/dashboard/create-chart-dialog";

function AuthLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const { isNoChartsDialogOpen, hasNoCharts } = useChartContext();
  const pathname = usePathname();
  const [desktopCollapsed, setDesktopCollapsed] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Auto-close mobile drawer on route change
  useEffect(() => {
    setTimeout(() => setMobileDrawerOpen(false), 100);
  }, [pathname]);

  if (isLoading || !user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <MobileTopBar onMenuClick={() => setMobileDrawerOpen(true)} />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar isCollapsed={desktopCollapsed} onToggleCollapse={() => setDesktopCollapsed((prev) => !prev)} />

        {/* Mobile Bottom Drawer */}
        <Drawer open={mobileDrawerOpen} onOpenChange={setMobileDrawerOpen}>
          <DrawerContent className="bg-sidebar/95 backdrop-blur-cosmic border-celestial-gold/10 max-h-[85dvh] lg:hidden">
            <DrawerTitle className="sr-only">Navigation</DrawerTitle>
            <div className="absolute inset-0 star-field-subtle opacity-10 pointer-events-none rounded-t-[10px]" />
            <div className="relative z-10 h-full overflow-y-auto">
              <MobileSidebarContent onClose={() => setMobileDrawerOpen(false)} />
            </div>
          </DrawerContent>
        </Drawer>

        <main
          className={cn(
            "flex-1 overflow-y-auto transition-all duration-300 ease-in-out w-full min-h-0",
            "pt-12 lg:pt-0",
            "lg:transition-[margin]",
            desktopCollapsed ? "lg:ml-16" : "lg:ml-72"
          )}
        >
          {children}
        </main>
      </div>

      {/* Global Create Chart Dialog - always visible when user has no charts */}
      {hasNoCharts && (
        <CreateChartDialog forceOpen={isNoChartsDialogOpen}>
          <div />
        </CreateChartDialog>
      )}
    </div>
  );
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <ChartProvider>
      <AuthLayoutContent>{children}</AuthLayoutContent>
    </ChartProvider>
  );
}
