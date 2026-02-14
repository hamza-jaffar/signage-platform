"use server";

import { SignupState } from "@/form_state/signup-state";

const SERVER_URL = process.env.SERVER_URL || "http://localhost:5000";

export const SignupAction = async (
  state: SignupState,
  formData: FormData,
): Promise<SignupState> => {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirm-password") as string;

    const fieldErrors: SignupState["fieldErrors"] = {};

    if (!name) fieldErrors.name = "Name is required";
    if (!email) fieldErrors.email = "Email is required";
    if (!password) fieldErrors.password = "Password is required";
    if (!confirmPassword)
      fieldErrors.confirm_password = "Confirm password is required";
    if (password && confirmPassword && password !== confirmPassword)
      fieldErrors.confirm_password = "Passwords do not match";

    if (Object.keys(fieldErrors).length > 0) {
      return {
        error: null,
        fieldErrors,
        data: { name, email, password, confirm_password: confirmPassword },
      };
    }

    const res = await fetch(`${SERVER_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        error: data.error || "Signup failed",
        data: { name: name, email: email, password: password },
      };
    }

    return { error: null, message: data.message, token: data.data.token };
  } catch (error: any) {
    return { error: error.message || "Something went wrong" };
  }
};
