import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { storageConfig } from "./config";

// @aws-sdk/client-s3 is an OPTIONAL dependency. It is only required when
// STORAGE_PROVIDER=s3. The webpackIgnore comment in the dynamic imports
// below prevents Next.js from statically resolving it at build time, so the
// app compiles whether or not the package is installed.
type S3Sdk = {
  S3Client: new (opts?: Record<string, unknown>) => { send(cmd: unknown): Promise<unknown> };
  PutObjectCommand: new (input: Record<string, unknown>) => unknown;
  GetObjectCommand: new (input: Record<string, unknown>) => unknown;
};

export type StoredFile = {
  storedName: string;
  storageKey: string;
  storageProvider: string;
  size: number;
  mimeType: string;
};

/**
 * Provider-abstracted file storage.
 * Supports: local (filesystem) and s3 (S3-compatible via presigned/SDK).
 * Uploaded files are NOT served publicly — access is mediated via admin routes.
 */
export async function saveFile(args: {
  buffer: Buffer;
  originalName: string;
  mimeType: string;
  leadId: string;
}): Promise<StoredFile> {
  const ext = path.extname(args.originalName).toLowerCase();
  const random = crypto.randomBytes(12).toString("hex");
  const storedName = `${args.leadId}_${Date.now()}_${random}${ext}`;

  if (storageConfig.provider === "local") {
    const dir = path.join(process.cwd(), storageConfig.localDir, "leads", args.leadId);
    await fs.mkdir(dir, { recursive: true });
    const fullPath = path.join(dir, storedName);
    await fs.writeFile(fullPath, args.buffer);
    return {
      storedName,
      storageKey: path.join("leads", args.leadId, storedName),
      storageProvider: "local",
      size: args.buffer.length,
      mimeType: args.mimeType,
    };
  }

  if (storageConfig.provider === "s3") {
    // Minimal S3 upload via PUT with SigV4 is non-trivial without the SDK.
    // We use the AWS SDK if available; otherwise fall back to local with a warning.
    try {
      // Dynamically import the AWS SDK if installed. The webpackIgnore comment
      // prevents Next from trying to statically resolve an optional dependency.
      let sdk: S3Sdk | null = null;
      try {
        sdk = (await import(/* webpackIgnore: true */ "@aws-sdk/client-s3")) as S3Sdk;
      } catch {
        sdk = null;
      }
      if (sdk) {
        const { S3Client, PutObjectCommand } = sdk;
        const client = new S3Client({
          region: storageConfig.region || undefined,
          endpoint: storageConfig.endpoint || undefined,
          credentials:
            storageConfig.accessKeyId && storageConfig.secretAccessKey
              ? {
                  accessKeyId: storageConfig.accessKeyId,
                  secretAccessKey: storageConfig.secretAccessKey,
                }
              : undefined,
          forcePathStyle: !!storageConfig.endpoint,
        });
        const key = `leads/${args.leadId}/${storedName}`;
        await client.send(
          new PutObjectCommand({
            Bucket: storageConfig.bucket,
            Key: key,
            Body: args.buffer,
            ContentType: args.mimeType,
            // Private by default
            ACL: "private",
          })
        );
        return {
          storedName,
          storageKey: key,
          storageProvider: "s3",
          size: args.buffer.length,
          mimeType: args.mimeType,
        };
      }
    } catch (e) {
      console.warn("S3 upload failed, falling back to local storage:", e);
    }
    // Fallback to local
    const dir = path.join(process.cwd(), storageConfig.localDir, "leads", args.leadId);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, storedName), args.buffer);
    return {
      storedName,
      storageKey: path.join("leads", args.leadId, storedName),
      storageProvider: "local-fallback",
      size: args.buffer.length,
      mimeType: args.mimeType,
    };
  }

  throw new Error(`Unknown storage provider: ${storageConfig.provider}`);
}

/** Read a stored file's bytes for admin download. */
export async function readFile(storageKey: string, provider: string): Promise<Buffer> {
  if (provider === "local" || provider === "local-fallback") {
    const fullPath = path.join(process.cwd(), storageConfig.localDir, storageKey);
    return fs.readFile(fullPath);
  }
  if (provider === "s3") {
    let sdk: S3Sdk | null = null;
    try {
      sdk = (await import(/* webpackIgnore: true */ "@aws-sdk/client-s3")) as S3Sdk;
    } catch {
      throw new Error("S3 storage configured but @aws-sdk/client-s3 is not installed");
    }
    if (!sdk) throw new Error("S3 SDK unavailable");
    const { S3Client, GetObjectCommand } = sdk;
    const client = new S3Client({
      region: storageConfig.region || undefined,
      endpoint: storageConfig.endpoint || undefined,
      credentials:
        storageConfig.accessKeyId && storageConfig.secretAccessKey
          ? { accessKeyId: storageConfig.accessKeyId, secretAccessKey: storageConfig.secretAccessKey }
          : undefined,
      forcePathStyle: !!storageConfig.endpoint,
    });
    const res = (await client.send(
      new GetObjectCommand({ Bucket: storageConfig.bucket, Key: storageKey })
    )) as { Body?: { transformToByteArray: () => Promise<Uint8Array> } };
    if (!res.Body) throw new Error("Empty S3 response body");
    return Buffer.from(await res.Body.transformToByteArray());
  }
  throw new Error(`Unknown storage provider: ${provider}`);
}

export async function deleteFile(storageKey: string, provider: string): Promise<void> {
  try {
    if (provider === "local" || provider === "local-fallback") {
      await fs.unlink(path.join(process.cwd(), storageConfig.localDir, storageKey)).catch(() => {});
    }
  } catch {
    // best effort
  }
}
