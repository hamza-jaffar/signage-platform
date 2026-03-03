export type DefaultMediaData = {
  type: string;
  filename: string;
  file_path: string;
  file_size: number;
  storage_key?: string; // The path/key used by the storage provider (for deletion)
};
