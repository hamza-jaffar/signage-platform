import AppLayout from "@/layouts/app-layout.tsx";
import type {BreadcrumbItem} from "@/types";
import GallerySection from "@/sections/gallery-section.tsx";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Dashboard",
        href: "/",
    },
    {
        title: "Gallery",
        href: "/gallery"
    }
];

const GalleryIndex = () => {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <GallerySection />
        </AppLayout>
    )
}

export default GalleryIndex;