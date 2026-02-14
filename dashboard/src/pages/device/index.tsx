import AppLayout from "@/layouts/app-layout.tsx";
import {useFetch} from "@/hooks/use-fetch.tsx";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

console.log(SERVER_BASE_URL);

const DeviceIndex = () => {
    const { data, loading, error } = useFetch(
        `${SERVER_BASE_URL}/api/device/all`,
        {
            isProtected: true
        }
    );

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    console.log(data);
    return (
        <AppLayout>
            <h1>Device Home</h1>
        </AppLayout>
    )
}

export default DeviceIndex;