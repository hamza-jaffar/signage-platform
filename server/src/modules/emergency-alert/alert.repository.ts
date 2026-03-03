import { db } from "@core/database/index";
import { emergencyAlerts, EmergencyAlert } from "./alert.schema";
import { and, eq, isNull } from "drizzle-orm";

export const getActiveAlert = async (tenantId: string, groupId?: string) => {
  const whereCondition = groupId
    ? and(
        eq(emergencyAlerts.tenant_id, tenantId),
        eq(emergencyAlerts.group_id, groupId),
        eq(emergencyAlerts.is_active, true),
      )
    : and(
        eq(emergencyAlerts.tenant_id, tenantId),
        isNull(emergencyAlerts.group_id),
        eq(emergencyAlerts.is_active, true),
      );

  const [alert] = await db.select().from(emergencyAlerts).where(whereCondition);

  return alert;
};

export const createAlert = async (
  data: Omit<EmergencyAlert, "id" | "created_at" | "updated_at">,
) => {
  const [alert] = await db
    .insert(emergencyAlerts)
    .values(data as EmergencyAlert)
    .returning();
  return alert;
};

export const deactivateAlert = async (tenantId: string, groupId?: string) => {
  const whereCondition = groupId
    ? and(
        eq(emergencyAlerts.tenant_id, tenantId),
        eq(emergencyAlerts.group_id, groupId),
        eq(emergencyAlerts.is_active, true),
      )
    : and(
        eq(emergencyAlerts.tenant_id, tenantId),
        eq(emergencyAlerts.is_active, true),
      );

  return await db
    .update(emergencyAlerts)
    .set({ is_active: false, updated_at: new Date() })
    .where(whereCondition);
};
