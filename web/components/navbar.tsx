"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import Button from "./ui/button";
import { getValidToken } from "@/utils/auth";
import { redirectToDashboard } from "@/utils/helper";

const DASHBOARD_BASE_URL = process.env.NEXT_PUBLIC_DASHBOARD_BASE_URL!;

const NavBar = () => {
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [token, setToken] = useState<string>("");

  useEffect(() => {
    const checkAuth = () => {
      const token = getValidToken();
      setIsAuth(!!token);
      if (token) setToken(token);
    };

    checkAuth();

    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  return (
    <div className="p-3">
      {!isAuth ? (
        <div className="flex gap-2">
          <Link href="/auth/signup">
            <Button>Sign up</Button>
          </Link>
          <Link href="/auth/login">
            <Button>Login</Button>
          </Link>
        </div>
      ) : (
        <div className="flex justify-end gap-2">
          <Button
            onClick={() => redirectToDashboard(DASHBOARD_BASE_URL, token)}
          >
            Dashboard
          </Button>
        </div>
      )}
    </div>
  );
};

export default NavBar;
