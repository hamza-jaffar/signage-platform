import Label from "@/components/ui/label";
import React from "react";

const SignupPage = () => {
  return (
    <div className="w-full rounded-2xl shadow-xl p-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Create an Account
      </h1>

      <form className="flex flex-col gap-5">
        <div className="flex flex-col">
          <Label htmlFor="name" className="mb-1 text-gray-600 font-medium">
            Full Name
          </Label>
          <input
            type="text"
            id="name"
            placeholder="Enter your full name"
            className="border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
          />
        </div>

        <div className="flex flex-col">
          <Label htmlFor="username" className="mb-1 text-gray-600 font-medium">
            Username
          </Label>
          <input
            type="text"
            id="username"
            placeholder="Choose a username"
            className="border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
          />
        </div>

        <div className="flex flex-col">
          <Label htmlFor="email" className="mb-1 text-gray-600 font-medium">
            Email
          </Label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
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
            placeholder="Create a password"
            className="border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
          />
        </div>

        <div className="flex flex-col">
          <Label
            htmlFor="confirm-password"
            className="mb-1 text-gray-600 font-medium"
          >
            Confirm Password
          </Label>
          <input
            type="password"
            id="confirm-password"
            placeholder="Confirm your password"
            className="border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none transition"
          />
        </div>

        <button
          type="submit"
          className="bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md"
        >
          Sign Up
        </button>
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
