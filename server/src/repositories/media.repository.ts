import { db } from "@database/index";
import { media } from "@database/migrations/media";
import { DefaultMediaData } from "@types/media";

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
