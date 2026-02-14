"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { getValidToken } from "@/utils/auth";
import { redirectToDashboard } from "@/utils/helper";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const token = getValidToken();

    if (token) {
      const url = process.env.NEXT_PUBLIC_DASHBOARD_BASE_URL!;
      redirectToDashboard(url, token);
      return;
    }

    setCheckingAuth(false);
  }, [router]);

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
