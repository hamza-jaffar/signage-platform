"use server";

const SERVER_URL = process.env.SERVER_URL || "http://localhost:5000";

export const SignupAction = async (
  state: { error: any } | undefined,
  formData: FormData,
) => {
  try {
    const name = formData.get("name") as string;
    const username = formData.get("username") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirm-password") as string;

    if (!name || !email || !password || !confirmPassword) {
      return { error: "All fields are required" };
    }
    if (password !== confirmPassword) {
      return { error: "Passwords do not match" };
    }

    const res = await fetch(`${SERVER_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      return { error: data.error || "Signup failed" };
    }
    // Store token in localStorage (client-side only)
    if (typeof window !== "undefined" && data.token) {
      localStorage.setItem("token", data.token);
    }

    console.log(data);

    return { error: null, message: data.message, token: data.data.token };
  } catch (error: any) {
    return { error: error.message || "Something went wrong" };
  }
};
