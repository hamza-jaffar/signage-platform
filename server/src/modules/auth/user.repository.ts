import { db } from "@core/database/index";
import { users, UserType } from "./user.schema";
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

export const findUserByUsername = async (username: string) => {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.username, username));
  return user;
};

export const updateUser = async (id: string, data: Partial<UserType>) => {
  const [user] = await db
    .update(users)
    .set({
      ...data,
      updated_at: new Date(),
    })
    .where(eq(users.id, id))
    .returning();
  return user;
};
