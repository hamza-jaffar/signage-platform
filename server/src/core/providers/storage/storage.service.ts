import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import * as fs from "fs";
import * as path from "path";
import { logger } from "@core/config/logger";

// ==========================================
// Interface
// ==========================================

export interface StorageProvider {
  /** Upload a file buffer and return the public URL */
  upload(params: {
    buffer: Buffer;
    filename: string;
    mimetype: string;
    key: string;
  }): Promise<string>;

  /** Delete a file by its key/path */
  delete(key: string): Promise<void>;
}

// ==========================================
// Local Storage Provider
// ==========================================

export class LocalStorageProvider implements StorageProvider {
  private uploadDir: string;

  constructor() {
    // Resolve the uploads directory relative to the project root
    this.uploadDir = path.join(process.cwd(), "src", "uploads");
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async upload({
    buffer,
    filename,
  }: {
    buffer: Buffer;
    filename: string;
    mimetype: string;
    key: string;
  }): Promise<string> {
    const destPath = path.join(this.uploadDir, filename);
    fs.writeFileSync(destPath, buffer);
    const baseUrl = process.env.MEDIA_URL || "http://localhost:5000";
    return `${baseUrl}/uploads/${encodeURIComponent(filename)}`;
  }

  async delete(key: string): Promise<void> {
    const filePath = path.join(this.uploadDir, key);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}

// ==========================================
// AWS S3 Provider
// ==========================================

export class S3StorageProvider implements StorageProvider {
  private client: S3Client;
  private bucket: string;

  constructor() {
    this.bucket = process.env.AWS_BUCKET!;
    this.client = new S3Client({
      region: process.env.AWS_REGION || "us-east-1",
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });
  }

  async upload({
    buffer,
    key,
    mimetype,
  }: {
    buffer: Buffer;
    filename: string;
    mimetype: string;
    key: string;
  }): Promise<string> {
    const uploader = new Upload({
      client: this.client,
      params: {
        Bucket: this.bucket,
        Key: key,
        Body: buffer,
        ContentType: mimetype,
      },
    });

    await uploader.done();

    const region = process.env.AWS_REGION || "us-east-1";
    return `https://${this.bucket}.s3.${region}.amazonaws.com/${key}`;
  }

  async delete(key: string): Promise<void> {
    await this.client.send(
      new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
    );
  }
}

// ==========================================
// Cloudflare R2 Provider (S3-compatible)
// ==========================================

export class R2StorageProvider implements StorageProvider {
  private client: S3Client;
  private bucket: string;
  private publicUrl: string;

  constructor() {
    this.bucket = process.env.CF_R2_BUCKET!;
    this.publicUrl = process.env.CF_R2_PUBLIC_URL!;

    this.client = new S3Client({
      region: "auto",
      endpoint: process.env.CF_R2_ENDPOINT!,
      credentials: {
        accessKeyId: process.env.CF_R2_ACCESS_KEY_ID!,
        secretAccessKey: process.env.CF_R2_SECRET_ACCESS_KEY!,
      },
    });
  }

  async upload({
    buffer,
    key,
    mimetype,
  }: {
    buffer: Buffer;
    filename: string;
    mimetype: string;
    key: string;
  }): Promise<string> {
    const uploader = new Upload({
      client: this.client,
      params: {
        Bucket: this.bucket,
        Key: key,
        Body: buffer,
        ContentType: mimetype,
      },
    });

    await uploader.done();

    return `${this.publicUrl}/${key}`;
  }

  async delete(key: string): Promise<void> {
    await this.client.send(
      new DeleteObjectCommand({ Bucket: this.bucket, Key: key }),
    );
  }
}

// ==========================================
// Factory
// ==========================================

let _provider: StorageProvider | null = null;

export function getStorageProvider(): StorageProvider {
  if (_provider) return _provider;

  const providerName = process.env.STORAGE_PROVIDER || "local";

  switch (providerName) {
    case "s3":
      logger.info("Using AWS S3 storage provider");
      _provider = new S3StorageProvider();
      break;
    case "r2":
      logger.info("Using Cloudflare R2 storage provider");
      _provider = new R2StorageProvider();
      break;
    case "local":
    default:
      logger.info("Using local storage provider");
      _provider = new LocalStorageProvider();
      break;
  }

  return _provider;
}
