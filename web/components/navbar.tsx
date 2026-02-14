"use client";

import { localStorageHelper } from "@/utils/localStorageHelper";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Button from "./ui/button";

const NavBar = () => {
  const [isAuth, setIsAuth] = useState<boolean>();
  useEffect(() => {
    const token = localStorageHelper.get("token");
    if (token) {
      setIsAuth(true);
    } else {
      setIsAuth(false);
    }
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
        <div className="flex justify-end">
          <Button>Dashboard</Button>
        </div>
      )}
    </div>
  );
};

export default NavBar;
