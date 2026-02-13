import Label from "@/components/ui/label";
import React from "react";

const LoginPage = () => {
  return (
    <div className="w-full rounded-2xl shadow-xl p-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Welcome Back
      </h1>

      <form className="flex flex-col gap-5">
        <div className="flex flex-col">
          <Label htmlFor="username" className="mb-1 text-gray-600 font-medium">
            Username or Email
          </Label>
          <input
            type="text"
            id="username"
            placeholder="Enter your username or email"
            className="border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
          />
        </div>

        <div className="flex flex-col">
          <Label htmlFor="password" className="mb-1 text-gray-600 font-medium">
            Password
          </Label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            className="border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
          />
        </div>

        <button
          type="submit"
          className="bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Log In
        </button>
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