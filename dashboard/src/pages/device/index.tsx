import AppLayout from "@/layouts/app-layout.tsx";
import DeviceDataTable from "@/tables/devices/data-table.tsx";

const DeviceIndex = () => {
    return (
        <AppLayout>
            <DeviceDataTable/>
        </AppLayout>
    )
}

export default DeviceIndex;