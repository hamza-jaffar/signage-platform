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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    const checkAuth = () => {
      const token = getValidToken();
      setIsAuth(!!token);
      if (token) setToken(token);
    };

    checkAuth();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass py-3 shadow-sm" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform" />
          <span className="text-xl font-bold tracking-tight dark:text-white">
            SignageOS
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {!isAuth ? (
            <>
              <Link href="/auth/login" className="hidden sm:block">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="bg-indigo-600 text-white hover:bg-indigo-700">
                  Sign up
                </Button>
              </Link>
            </>
          ) : (
            <Button
              onClick={() => redirectToDashboard(DASHBOARD_BASE_URL, token)}
              className="bg-indigo-600 text-white"
            >
              Go to Dashboard
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
