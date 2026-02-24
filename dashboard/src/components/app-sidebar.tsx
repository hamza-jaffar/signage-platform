"use client";

import * as React from "react";
import {
  LayoutDashboard,
  MonitorSmartphone,
  Users,
  ListMusic,
  Images,
  CalendarRange,
  Radio,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import AppLogo from "@/components/app-logo.tsx";

const data = {
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      icon: LayoutDashboard,
    },
    {
      title: "Devices",
      url: "/devices/index",
      icon: MonitorSmartphone,
      items: [
        {
          title: "All Devices",
          url: "/devices/index",
        },
        {
          title: "Groups",
          url: "/groups",
        },
      ],
    },
    {
      title: "Media",
      url: "/playlists",
      icon: ListMusic,
      items: [
        {
          title: "Playlists",
          url: "/playlists",
        },
        {
          title: "Library",
          url: "/gallery",
        },
      ],
    },
    {
      title: "Schedules",
      url: "/schedules",
      icon: CalendarRange,
    },
    {
      title: "Live Stream",
      url: "#",
      icon: Radio,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="floating" collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <AppLogo />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
