"use client";

import Link from "next/link";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  BookText,
  Siren,
  Wrench,
  FileText,
  History,
  Settings,
  Power,
  TriangleAlert,
  LogOut,
  Bell,
  GalleryHorizontal
} from "lucide-react";
import { usePathname } from 'next/navigation';

function Logo() {
  return (
    <div className="flex items-center gap-2 p-2">
      <div className="p-2 rounded-lg bg-primary/10">
        <Power className="h-6 w-6 text-primary" />
      </div>
      <span className="text-lg font-semibold text-primary font-headline group-data-[collapsible=icon]:hidden">
        SousseB Insights
      </span>
    </div>
  );
}

const menuItems = [
  { href: "/", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/synoptics", label: "Synoptiques", icon: GalleryHorizontal },
  { href: "/procedures", label: "Procédures", icon: BookText },
  { href: "/alarms", label: "Alarmes", icon: Siren },
  { href: "/equipment", label: "Équipements", icon: Wrench },
  { href: "/documents", label: "Documents", icon: FileText },
  { href: "/journal", label: "Journal", icon: History },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="group-data-[collapsible=icon]:-space-y-2">
            <SidebarMenu>
                 <SidebarMenuItem>
                     <SidebarMenuButton tooltip="Paramètres">
                        <Settings/>
                        <span>Paramètres</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                     <SidebarMenuButton tooltip="Déconnexion">
                        <LogOut/>
                        <span>Déconnexion</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
            <SidebarTrigger className="hidden md:flex" />
            <div className="w-full flex-1">
                {/* Search can go here if needed */}
            </div>
             <Button variant="outline" size="icon" className="h-8 w-8">
                <Bell className="h-4 w-4" />
                <span className="sr-only">Notifications</span>
            </Button>
            <Avatar className="h-8 w-8">
                <AvatarImage src="/operator-avatar.png" />
                <AvatarFallback>OP</AvatarFallback>
            </Avatar>
        </header>
        <main className="flex flex-1 flex-col gap-4 bg-background">
          {children}
        </main>
      </SidebarInset>
       <Link href="/emergency">
        <Button
            variant="destructive"
            className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl z-50 flex items-center justify-center"
            aria-label="Mode Urgence"
        >
            <TriangleAlert className="h-8 w-8" />
        </Button>
       </Link>
    </SidebarProvider>
  );
}
