"use client"

import * as React from "react"
import {
    Image,
    LayoutDashboardIcon, MonitorSmartphone,
} from "lucide-react"

import {NavMain} from "@/components/nav-main"
import {NavUser} from "@/components/nav-user"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarRail,
} from "@/components/ui/sidebar"
import AppLogo from "@/components/app-logo.tsx";

const data = {
    navMain: [
        {
            title: "Dashboard",
            url: "/",
            icon: LayoutDashboardIcon,
        },
        {
            title: "Devices",
            url: "/devices/index",
            icon: MonitorSmartphone,
        },
        {
            title: "Gallery",
            url: "/gallery",
            icon: Image,
        }
    ],
}

export function AppSidebar({...props}: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar variant="floating" collapsible="offcanvas" {...props}>
            <SidebarHeader>
                <AppLogo />
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={data.navMain}/>
            </SidebarContent>
            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
            <SidebarRail/>
        </Sidebar>
    )
}
