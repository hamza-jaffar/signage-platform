import {useEffect, useState} from "react";
import {localStorageHelper} from "@/utils/localstorage-helper.ts";
import {isAuthenticated, redirectToLoginPage} from "@/utils/user-authentication.ts";

const App = () => {
    const [token] = useState<string | null>(() =>
        localStorageHelper.get("token"),
    );

    useEffect(() => {
        const authenticated = isAuthenticated();
        if (!authenticated) redirectToLoginPage();
    }, [token]);

    return (
        <div className="h-screen w-screen p-2">
            <h1 className="text-red-500 underline text-xs">{token}</h1>
        </div>
    );
};

export default App;
