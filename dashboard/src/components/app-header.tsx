import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { SidebarTrigger } from "@/components/ui/sidebar.tsx";
import type { BreadcrumbItem as BreadcrumbItemProps } from "@/types";
import {Fragment} from "react";

const AppHeader = ({ breadcrumbs }: { breadcrumbs?: BreadcrumbItemProps[] }) => {
    console.log(breadcrumbs);
    return (
        <div className="border-b shadow-xl w-full bg-white p-2 rounded-lg flex items-center gap-4">
            <SidebarTrigger className="-ml-1 cursor-pointer" />

            <Breadcrumb>
                <BreadcrumbList className="flex items-center gap-1">
                    {breadcrumbs && breadcrumbs.map((item, index) => (
                        <Fragment key={index}>
                            <BreadcrumbItem>
                                {item.href ? (
                                    <BreadcrumbLink href={item.href}>{item.title}</BreadcrumbLink>
                                ) : (
                                    <BreadcrumbPage>{item.title}</BreadcrumbPage>
                                )}
                            </BreadcrumbItem>

                            {/* Add separator except for last item */}
                            {index < breadcrumbs.length - 1 && <BreadcrumbSeparator />}
                        </Fragment>
                    ))}
                </BreadcrumbList>
            </Breadcrumb>
        </div>
    );
};

export default AppHeader;
