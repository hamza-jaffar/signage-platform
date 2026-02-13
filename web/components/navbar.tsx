"use client";

import { localStorageHelper } from "@/utils/localStorageHelper";
import Link from "next/link";
import React, { useEffect, useState } from "react";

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
    <>
      {isAuth ? (
        <div className="flex gap-2">
          <Link href="/auth/signup">
            <button className="bg-amber-400 cursor-pointer hover:bg-amber-500 py-2 px-6 rounded-md text-black">
              Sign up
            </button>
          </Link>
          <Link href="/auth/login">
            <button className="bg-amber-400 cursor-pointer hover:bg-amber-500 py-2 px-6 rounded-md text-black">
              Login
            </button>
          </Link>
        </div>
      ) : (
        <></>
      )}
    </>
  );
};

export default NavBar;
