import AppLayout from "@/layouts/app-layout.tsx";
import DeviceDataTable from "@/tables/devices/data-table.tsx";
import type {BreadcrumbItem} from "@/types";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Dashboard",
        href: "/",
    },
    {
        title: "Devices",
        href: "/devices/index",
    }
]

const DeviceIndex = () => {
    return (
        <AppLayout breadcrumbs={breadcrumbs} >
            <div className="mb-4">
                <h1 className="text-3xl text-gray-800 font-semibold tracking-tight">
                    Device Management
                </h1>
                <p className="mt-1 text-sm text-muted-foreground max-w-xl">
                    View, create, and manage all registered devices in your system.
                    Keep device information up to date to ensure accurate monitoring
                    and seamless operations across locations.
                </p>
            </div>
            <DeviceDataTable/>
        </AppLayout>
    )
}

export default DeviceIndex;