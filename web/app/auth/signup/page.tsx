"use client";

import Label from "@/components/ui/label";

import { SignupAction } from "./action";
import React from "react";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";

const initialState = { error: null };

const SignupPage = () => {
  const [state, formAction] = React.useActionState(SignupAction, initialState);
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
          />
        </div>

        <div className="flex flex-col">
          <Label htmlFor="username" className="mb-1 text-gray-600 font-medium">
            Username
          </Label>
          <Input
            type="text"
            id="username"
            name="username"
            placeholder="Choose a username"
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
          />
        </div>

        {state?.error && (
          <div className="text-red-600 text-sm text-center mb-2">
            {state.error}
          </div>
        )}
        <Button type="submit">Sign Up</Button>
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
