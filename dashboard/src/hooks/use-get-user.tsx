/* eslint-disable @typescript-eslint/no-explicit-any */

import {useEffect, useState} from "react";
import {localStorageHelper} from "@/utils/localstorage-helper.ts";
import type {User} from "@/types/auth";
import {decodeToken} from "@/utils/jwt.ts";

function getLocalStorageUser(): User | undefined {
    const user = localStorageHelper.get("user");
    return user ? user : undefined;
}

export function useGetUser() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const token = localStorageHelper.get("token");
    const decoded = decodeToken(token);

    useEffect(() => {
        setLoading(true);
        const localStorageUser = getLocalStorageUser();
        if (localStorageUser !== undefined && localStorageUser.id === decoded?.id) {
            setUser(localStorageUser);
        };



        setLoading(false);
    }, [])

    return { user, loading };
}