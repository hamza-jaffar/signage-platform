import * as React from "react";
import {TooltipProvider} from "@/components/ui/tooltip.tsx";
import {AppSidebar} from "@/components/app-sidebar.tsx";
import {SidebarProvider} from "@/components/ui/sidebar.tsx";
import AppHeader from "@/components/app-header.tsx";
import type {BreadcrumbItem} from "@/types";

type Props = {
    children?: React.ReactNode,
    breadcrumbs?: BreadcrumbItem[],
}

export const AppLayout = ({children, breadcrumbs}: Props) => {
    return (
        <div className="h-screen w-screen bg-gray-100">
            <TooltipProvider>
                <SidebarProvider>
                    <div className="flex w-full">
                        <AppSidebar/>
                        <div className="w-full flex gap-2 flex-col m-2">
                            <AppHeader breadcrumbs={breadcrumbs}/>
                            <div className="p-4 bg-white shadow-xl h-full rounded-lg">
                                {children}
                            </div>
                        </div>
                    </div>
                </SidebarProvider>
            </TooltipProvider>

        </div>
    )
};

export default AppLayout;