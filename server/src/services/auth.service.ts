import { createTenant } from "@repositories/tenant.repository";
import {
  createUser,
  findUserByEmail,
  findUserById,
} from "@repositories/user.repository";
import { signupRequest, loginRequest } from "@schemas/auth.schema";
import { generateToken } from "@utils/jwt";
import { logger } from "@utils/logger";
import bcrypt from "bcrypt";

export const signup = async (data: signupRequest) => {
  try {
    logger.info(`Starting signup for email: ${data.email}`);

    // Check if email already exists
    const existingUser = await findUserByEmail(data.email);
    if (existingUser) {
      logger.warn(`Signup attempt with duplicate email: ${data.email}`);
      throw new Error("Email already exists");
    }

    const tenant = await createTenant({
      name: data.name,
    });

    logger.info(`Tenant created: ${tenant.name} (ID: ${tenant.id})`);

    const passwordHash = await bcrypt.hash(data.password, 10);

    const username = data.email.split("@")[0];

    const user = await createUser({
      tenant_id: tenant.id,
      name: data.name,
      username: username,
      email: data.email,
      password_hash: passwordHash,
    });

    logger.info(`User created successfully: ${user.email} (ID: ${user.id})`);

    const token = generateToken({
      id: user.id,
      email: user.email,
      tenant_id: user.tenant_id,
    });

    return {
      message: "Signup successful",
      token,
      tenant,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        tenant_id: user.tenant_id,
      },
    };
  } catch (error: any) {
    logger.error(`Signup error: ${error.message}`);
    throw error;
  }
};

export const login = async (data: loginRequest) => {
  try {
    logger.info(`Attempting login for email: ${data.email}`);

    const user = await findUserByEmail(data.email);
    if (!user) {
      logger.warn(`Login attempt with non-existent email: ${data.email}`);
      throw new Error("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(
      data.password,
      user.password_hash,
    );
    if (!isPasswordValid) {
      logger.warn(
        `Login attempt with incorrect password for email: ${data.email}`,
      );
      throw new Error("Invalid email or password");
    }

    logger.info(`User logged in successfully: ${user.email} (ID: ${user.id})`);

    const token = generateToken({
      id: user.id,
      email: user.email,
      tenant_id: user.tenant_id,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        username: user.username,
        tenant_id: user.tenant_id,
      },
    };
  } catch (error: any) {
    logger.error(`Login error: ${error.message}`);
    throw error;
  }
};

export const profile = async (id: string) => {
  try {
    const user = await findUserById(id);
    logger.info(`Profile of ID: ${user.id}`);
    return user;
  } catch (error: any) {
    logger.error(`Login error: ${error.message}`);
    throw error;
  }
};
