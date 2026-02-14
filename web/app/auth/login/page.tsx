"use client";

import Label from "@/components/ui/label";
import { LoginAction } from "./action";
import { useActionState, useEffect } from "react";
import { showErrorToast, showSuccessToast } from "@/utils/toastHelper";
import { localStorageHelper } from "@/utils/localStorageHelper";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { initialLoginState } from "@/form_state/login-state";
import { Loader2 } from "lucide-react";
import { redirectToDashboard } from "@/utils/helper";

const LoginPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect_to");

  const [state, formAction, isPending] = useActionState(
    LoginAction,
    initialLoginState,
  );

  useEffect(() => {
    if (
      state?.error &&
      !state?.fieldErrors?.email &&
      !state?.fieldErrors?.password
    ) {
      showErrorToast(state.error);
    }

    if (
      state?.response?.message === "Login successful" &&
      state?.response?.data?.token
    ) {
      showSuccessToast(state.response.message);

      localStorageHelper.set("token", state.response.data.token);

      if (redirectTo) {
        redirectToDashboard(redirectTo, state.response.data.token);
      } else {
        const DASHBOARD_URL = process.env.NEXT_PUBLIC_DASHBOARD_BASE_URL!;
        redirectToDashboard(DASHBOARD_URL, state.response.data.token);
      }
    }
  }, [state, redirectTo, router]);

  return (
    <div className="w-full rounded-2xl shadow-xl">
      <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-200 mb-6">
        Welcome Back
      </h1>

      <form action={formAction} className="flex flex-col gap-5">
        <div className="flex flex-col">
          <Label htmlFor="email" className="mb-1 text-gray-600 font-medium">
            Email
          </Label>
          <Input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            error={state?.fieldErrors?.email}
            defaultValue={state.data?.email}
          />
        </div>

        <div className="flex flex-col">
          <Label htmlFor="password" className="mb-1 text-gray-600 font-medium">
            Password
          </Label>
          <Input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            error={state?.fieldErrors?.password}
            defaultValue={state?.data?.password}
          />
        </div>

        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="animate-spin h-4 w-4 mr-q" />}
          Log In
        </Button>
      </form>

      <p className="text-center text-gray-500 text-sm mt-4">
        Don't have an account?{" "}
        <a
          href="/auth/signup"
          className="text-indigo-600 font-medium hover:underline"
        >
          Sign Up
        </a>
      </p>
    </div>
  );
};

export default LoginPage;
