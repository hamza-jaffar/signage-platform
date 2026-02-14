import AppLayout from "@/layouts/app-layout.tsx";
import type {BreadcrumbItem} from "@/types";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Dashboard",
        href: "/",
    },
];

console.log("From Home", breadcrumbs);

const HomePage = () => {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="flex flex-1 flex-col gap-4 w-full h-full">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="bg-gray-300 aspect-video rounded-xl animate-pulse" />
                    <div className="bg-gray-300 aspect-video rounded-xl animate-pulse" />
                    <div className="bg-gray-300 aspect-video rounded-xl animate-pulse" />
                </div>
                <div className="flex gap-4 w-full h-full">
                    <div className="bg-gray-300 w-full h-full rounded-xl animate-pulse" />
                    <div className="bg-gray-300 w-full h-full rounded-xl animate-pulse" />
                </div>
            </div>
        </AppLayout>
    );
}

export default HomePage;