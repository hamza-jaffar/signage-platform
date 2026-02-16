import {useEffect, useState} from "react";
import {localStorageHelper} from "@/lib/localstorage-helper.ts";
import {isAuthenticated, redirectToLoginPage} from "@/lib/user-authentication.ts";
import {Route, Routes} from "react-router-dom";
import HomePage from "@/pages/home.tsx";
import NotFoundPage from "@/pages/not-found.tsx";
import DeviceIndex from "@/pages/device";
import {Toaster} from "@/components/ui/sonner.tsx";
import DeviceShow from "@/pages/device/show.tsx";
import GalleryIndex from "@/pages/gallery";

const App = () => {
    const [token] = useState<string | null>(() =>
        localStorageHelper.get("token"),
    );

    useEffect(() => {
        const authenticated = isAuthenticated();
        if (!authenticated) redirectToLoginPage();
    }, [token]);

    return (
        <div>
            <Routes>
                <Route index element={<HomePage />}/>
                <Route path="/devices/index" element={<DeviceIndex />} />
                <Route path="/devices/:id" element={<DeviceShow />} />
                <Route path="/gallery" element={<GalleryIndex />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <Toaster richColors />
        </div>
    );
};

export default App;
