"use client";

import Label from "@/components/ui/label";

import { LoginAction } from "./action";
import { useEffect } from "react";
import { showErrorToast, showSuccessToast } from "@/utils/toastHelper";
import { localStorageHelper } from "@/utils/localStorageHelper";
import React from "react";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";

export type LoginState = {
  error?: string;
  fieldErrors?: {
    email?: string;
    password?: string;
  };
  response?: any;
};

const initialState: LoginState = {
  error: "",
  fieldErrors: {
    email: "",
    password: "",
  },
  response: [],
};

const LoginPage = () => {
  const [state, formAction] = React.useActionState(LoginAction, initialState);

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
      // TODO: Redirect to dashboard
    }
  }, [state]);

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
          />
        </div>

        {state?.error && (
          <div className="text-red-600 text-sm text-center mb-2">
            {state.error}
          </div>
        )}

        <Button type="submit">Log In</Button>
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
