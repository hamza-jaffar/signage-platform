import { createTenant } from "@repositories/tenant.repository";
import {
  createUser,
  findUserByEmail,
  findUserById,
  findUserByUsername,
  updateUser,
} from "@repositories/user.repository";
import {
  signupRequest,
  loginRequest,
  editProfileRequest,
} from "@schemas/auth.schema";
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

    let tenantName;

    if (data.tenant_name) {
      tenantName = data.tenant_name;
    } else {
      tenantName = data.name;
    }

    const tenant = await createTenant({
      name: tenantName,
    });

    logger.info(`Tenant created: ${tenant.name} (ID: ${tenant.id})`);

    const passwordHash = await bcrypt.hash(data.password, 10);

    let username;

    if (!data.username) {
      username = data.email.split("@")[0];
    } else {
      username = data.username;
    }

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
    if (!id) {
      throw new Error("User ID is required");
    }

    const user = await findUserById(id);
    if (!user) {
      throw new Error("User not found");
    }

    logger.info(`Profile retrieved for user ID: ${id}`);

    return {
      message: "Profile retrieved successfully",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        username: user.username,
        tenant_id: user.tenant_id,
        email_verified_at: user.email_verified_at,
        created_at: user.created_at,
        updated_at: user.updated_at,
      },
    };
  } catch (error: any) {
    logger.error(`Profile error: ${error.message}`);
    throw error;
  }
};

export const editProfile = async (id: string, data: editProfileRequest) => {
  try {
    if (!id) {
      throw new Error("User ID is required");
    }

    logger.info(`Starting profile edit for user ID: ${id}`);

    const user = await findUserById(id);
    if (!user) {
      throw new Error("User not found");
    }

    const updateData: any = {};

    // Update name if provided and changed
    if (data.name && data.name !== user.name) {
      updateData.name = data.name;
    }

    // Update username if provided and changed and unique
    if (data.username && data.username !== user.username) {
      const existingUsername = await findUserByUsername(data.username);
      if (existingUsername) {
        logger.warn(`Username already exists: ${data.username}`);
        throw new Error("Username already exists");
      }
      updateData.username = data.username;
    }

    // Update email if provided and changed and unique
    if (data.email && data.email !== user.email) {
      const existingEmail = await findUserByEmail(data.email);
      if (existingEmail) {
        logger.warn(`Email already exists: ${data.email}`);
        throw new Error("Email already exists");
      }
      updateData.email = data.email;
    }

    // If there are changes, update the user
    if (Object.keys(updateData).length > 0) {
      const updatedUser = await updateUser(id, updateData);
      logger.info(`Profile updated successfully for user ID: ${id}`);

      return {
        message: "Profile updated successfully",
        user: {
          id: updatedUser.id,
          email: updatedUser.email,
          name: updatedUser.name,
          username: updatedUser.username,
          tenant_id: updatedUser.tenant_id,
        },
      };
    } else {
      // No changes detected, return current user data
      logger.info(`No changes detected for user ID: ${id}`);

      return {
        message: "No changes were made",
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          username: user.username,
          tenant_id: user.tenant_id,
        },
      };
    }
  } catch (error: any) {
    logger.error(`Profile edit error: ${error.message}`);
    throw error;
  }
};
