"use server";

import { LoginState } from "@/form_state/login-state";

const SERVER_URL = process.env.SERVER_URL || "http://localhost:5000";

export const LoginAction = async (
  state: LoginState,
  formData: FormData,
): Promise<LoginState> => {
  try {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const fieldErrors: LoginState["fieldErrors"] = {};

    // 🔹 Basic required validation
    if (!email) fieldErrors.email = "Email is required";
    if (!password) fieldErrors.password = "Password is required";

    if (Object.keys(fieldErrors).length > 0) {
      return { fieldErrors };
    }

    // 🔹 Call backend properly
    const response = await fetch(`${SERVER_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      if (Array.isArray(data?.errors)) {
        const zodFieldErrors: LoginState["fieldErrors"] = {};

        for (const err of data.errors) {
          const field = err.path?.[0];
          if (field === "email" || field === "password") {
            // @ts-ignore
            zodFieldErrors[field] = err.message;
          }
        }

        return {
          fieldErrors: zodFieldErrors,
          data: { email: email, password: password },
        };
      }

      // 🔴 Normal JSON error
      return {
        error: data?.message || "Something went wrong",
        data: { email: email, password: password },
      };
    }

    // ✅ Success
    return {
      error: undefined,
      fieldErrors: {},
      response: data,
    };
  } catch (error: any) {
    return {
      error: "Network error. Please try again.",
    };
  }
};
