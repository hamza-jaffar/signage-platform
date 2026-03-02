import { db } from "@core/database/index";
import { media } from "./media.schema";
import type { DefaultMediaData } from "@shared/types/media";
import { eq } from "drizzle-orm";

export const storeMedia = async (
  mediaData: DefaultMediaData,
  tenant_id: string,
) => {
  const [result] = await db
    .insert(media)
    .values({
      tenant_id: tenant_id,
      type: mediaData.type,
      filename: mediaData.filename,
      file_path: mediaData.file_path,
      file_size: mediaData.file_size,
    })
    .returning();

  return result;
};

export const getMedia = async (tenant_id: string) => {
  const medias = await db
    .select()
    .from(media)
    .where(eq(media.tenant_id, tenant_id));

  return medias;
};
