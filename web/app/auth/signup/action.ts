"use server";

export const SignupAction = async (state: { error: any } | undefined, formData: FormData) => {
  try {
    const name = formData.get("name") as string;
    const username = formData.get("username") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirm-password") as string;

    if (!name || !username || !email || !password || !confirmPassword) {
      return { error: "All fields are required" };
    }
    if (password !== confirmPassword) {
      return { error: "Passwords do not match" };
    }

    console.log({
      name,
      username,
      email,
      password,
    });
    // You can handle token storage or redirect here
    // return result;
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};
