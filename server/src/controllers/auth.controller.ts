import {
  loginSchema,
  signupSchema,
  editProfileSchema,
} from "@schemas/auth.schema";
import { Request, Response } from "express";
import * as authService from "@services/auth.service";
import { logger } from "@config/logger";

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
    const userId = req.user?.id;
    if (!userId) {
      logger.error("User ID not found in request");
      return res.status(401).json({ message: "Unauthorized" });
    }

    const result = await authService.profile(userId);
    logger.info(`Profile retrieved for user: ${userId}`);
    return res.json(result);
  } catch (error: any) {
    logger.error(`Profile error: ${error.message}`);
    const statusCode = error.message === "User not found" ? 404 : 500;
    return res
      .status(statusCode)
      .json({ message: error.message || "Something went wrong!" });
  }
};

export const editProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      logger.error("User ID not found in request");
      return res.status(401).json({ message: "Unauthorized" });
    }

    const validated = editProfileSchema.safeParse(req.body);

    if (!validated.success) {
      logger.error("Profile edit validation failed");
      return res.status(400).json({
        message: "Validation failed",
        errors: validated.error.flatten(),
      });
    }

    if (Object.keys(validated.data).length === 0) {
      logger.warn("Empty profile update request");
      return res.status(400).json({
        message:
          "Please provide at least one field to update (name, username, or email)",
      });
    }

    const result = await authService.editProfile(userId, validated.data);
    logger.info(`Profile edit processed for user: ${userId}`);
    return res.json(result);
  } catch (error: any) {
    logger.error(`Error updating profile: ${error.message}`);
    const statusCode =
      error.message === "User not found"
        ? 404
        : error.message === "Email already exists" ||
            error.message === "Username already exists"
          ? 409
          : 500;
    return res
      .status(statusCode)
      .json({ message: error.message || "Something went wrong!" });
  }
};
