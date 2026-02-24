import AppLayout from "@/layouts/app-layout.tsx";
import type {BreadcrumbItem} from "@/types";

const breadcrumbs: BreadcrumbItem[] = [
    { title: "Dashboard", href: "/" },
    { title: "Schedules", href: "/schedules" }
]

const ScheduleIndex = () => {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="mb-4">
                <h1 className="text-3xl text-gray-800 font-semibold tracking-tight">Schedules</h1>
                <p className="mt-1 text-sm text-muted-foreground max-w-xl">
                    Schedule your playlists to play on specific dates and times.
                </p>
            </div>
            <div className="p-8 border-2 border-dashed rounded-lg flex items-center justify-center text-muted-foreground">
                Scheduling System coming soon...
            </div>
        </AppLayout>
    )
}

export default ScheduleIndex;
