"use client";

import { Menu, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { CreateChartDialog } from "@/components/dashboard/create-chart-dialog";

interface MobileTopBarProps {
  onMenuClick: () => void;
}

export function MobileTopBar({ onMenuClick }: MobileTopBarProps) {
  return (
    <div className="bg-background/95 backdrop-blur-sm border-b border-celestial-gold/10 fixed inset-x-0 top-0 z-40 flex h-12 items-center justify-between px-3 lg:hidden">
      <Button variant="ghost" size="icon" className="h-9 w-9" onClick={onMenuClick} aria-label="Open menu">
        <Menu className="h-5 w-5" />
      </Button>

      <Logo size="sm" />

      <CreateChartDialog>
        <Button variant="ghost" size="icon" className="h-9 w-9" aria-label="New chart">
          <Plus className="h-5 w-5" />
        </Button>
      </CreateChartDialog>
    </div>
  );
}
