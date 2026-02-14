"use client";

import Label from "@/components/ui/label";

import { SignupAction } from "./action";
import { useActionState, useEffect } from "react";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { showSuccessToast, showErrorToast } from "@/utils/toastHelper";
import { localStorageHelper } from "@/utils/localStorageHelper";
import { initialSignupState } from "@/form_state/signup-state";
import { Loader2 } from "lucide-react";
import { redirectToDashboard } from "@/utils/helper";

const SignupPage = () => {
  const [state, formAction, isPending] = useActionState(
    SignupAction,
    initialSignupState,
  );
  const router = useRouter();

  useEffect(() => {
    if (state?.error) {
      showErrorToast(state.error);
    } else if (state?.message) {
      showSuccessToast(state.message);
      localStorageHelper.set("token", state.token);
      const DASHBOARD_URL = process.env.NEXT_PUBLIC_DASHBOARD_BASE_URL!;
      redirectToDashboard(DASHBOARD_URL, state.response.data.token);
    }
  }, [state, router]);

  return (
    <div className="w-full rounded-2xl shadow-xl">
      <h1 className="text-3xl font-bold text-center text-gray-800  dark:text-gray-200 mb-6">
        Create an Account
      </h1>

      <form action={formAction} className="flex flex-col gap-5">
        <div className="flex flex-col">
          <Label htmlFor="name" className="mb-1 text-gray-600 font-medium">
            Full Name
          </Label>
          <Input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
            error={state?.fieldErrors?.name}
            defaultValue={state?.data?.name}
          />
        </div>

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
            defaultValue={state?.data?.email}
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
            placeholder="Create a password"
            error={state?.fieldErrors?.password}
            defaultValue={state?.data?.password}
          />
        </div>

        <div className="flex flex-col">
          <Label
            htmlFor="confirm-password"
            className="mb-1 text-gray-600 font-medium"
          >
            Confirm Password
          </Label>
          <Input
            type="password"
            id="confirm-password"
            name="confirm-password"
            placeholder="Confirm your password"
            error={state?.fieldErrors?.confirm_password}
            defaultValue={state?.data?.confirm_password}
          />
        </div>

        {state?.error && (
          <div className="text-red-600 text-sm text-center mb-2">
            {state.error}
          </div>
        )}
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="animate-spin h-4 w-4 mr-q" />}
          Sign up
        </Button>
      </form>

      <p className="text-center text-gray-500 text-sm mt-4">
        Already have an account?{" "}
        <a
          href="/auth/login"
          className="text-indigo-600 font-medium hover:underline"
        >
          Log In
        </a>
      </p>
    </div>
  );
};

export default SignupPage;
