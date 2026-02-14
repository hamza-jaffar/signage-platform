"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { localStorageHelper } from "@/utils/localStorageHelper";
import { Loader2 } from "lucide-react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const token = localStorageHelper.get("token");

    if (token) {
      router.replace("/");
    } else {
      setCheckingAuth(false);
    }
  }, [router]);

  // 🔹 Show loading while checking
  if (checkingAuth) {
    return (
      <section className="w-screen h-screen flex justify-center items-center">
        <div className="animate-pulse flex gap-2 text-gray-600 dark:text-gray-300">
          <Loader2 className="animate-spin" /> Checking authentication...
        </div>
      </section>
    );
  }

  return (
    <section className="w-screen h-screen flex justify-center items-center">
      <div className="border dark:border-gray-700 shadow-2xl p-5 rounded-md max-w-md w-full">
        {children}
      </div>
    </section>
  );
};

export default AuthLayout;
