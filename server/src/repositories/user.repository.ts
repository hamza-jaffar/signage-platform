import { db } from "@database/index";
import { users, UserType } from "@database/migrations/users";
import { eq } from "drizzle-orm";

export const createUser = async (data: UserType) => {
  const [user] = await db.insert(users).values(data).returning();
  return user;
};

export const findUserByEmail = async (email: string) => {
  const [user] = await db.select().from(users).where(eq(users.email, email));
  return user;
};

export const findUserById = async (id: string) => {
  const [user] = await db.select().from(users).where(eq(users.id, id));
  return user;
};
