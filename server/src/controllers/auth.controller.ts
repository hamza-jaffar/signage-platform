import { loginSchema, signupSchema } from "@schemas/auth.schema";
import { Request, Response } from "express";
import * as authService from "@services/auth.service";
import { logger } from "@utils/logger";

export const login = async (req: Request, res: Response) => {
  try {
    const result = loginSchema.safeParse(req.body);

    if (!result.success) {
      logger.error("Login validation failed");
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.flatten(),
      });
    }

    const loginResult = await authService.login(result.data);
    logger.info(`User logged in successfully: ${result.data.email}`);
    return res.json({
      message: "Login successful",
      data: loginResult,
    });
  } catch (error: any) {
    logger.error(`Login error: ${error.message}`);
    const statusCode =
      error.message === "Invalid email or password" ? 401 : 500;
    return res.status(statusCode).json({
      message: error.message || "Login failed",
    });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const validated = signupSchema.safeParse(req.body);

    if (!validated.success) {
      logger.error("Signup validation failed");
      return res.status(400).json({
        message: "Validation failed",
        errors: validated.error.flatten(),
      });
    }

    const result = await authService.signup(validated.data);
    logger.info(`User registered successfully: ${validated.data.email}`);
    return res.json({
      message: "Registration successful",
      data: result,
    });
  } catch (error: any) {
    logger.error(`Signup error: ${error.message}`);
    const statusCode = error.message === "Email already exists" ? 409 : 500;
    return res.status(statusCode).json({
      message: error.message || "Registration failed",
    });
  }
};

export const profile = async (req: Request, res: Response) => {
  try {
    const result = await authService.profile(req.user?.id);
    return res.json(result);
  } catch (error: any) {
    logger.error(`Login error: ${error.message}`);
    return res.status(500).json({ message: "Something went wrong!" });
  }
};
