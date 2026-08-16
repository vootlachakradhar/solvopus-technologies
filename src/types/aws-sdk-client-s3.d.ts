// Ambient declaration for the optional @aws-sdk/client-s3 dependency.
// This package is only required when STORAGE_PROVIDER=s3. It is imported
// dynamically with a /* webpackIgnore: true */ comment so the app compiles
// whether or not the package is installed. This stub provides minimal types.

declare module "@aws-sdk/client-s3" {
  export interface S3ClientConfig {
    region?: string;
    endpoint?: string;
    credentials?: { accessKeyId: string; secretAccessKey: string };
    forcePathStyle?: boolean;
  }
  export class S3Client {
    constructor(opts?: S3ClientConfig);
    send(cmd: unknown): Promise<unknown>;
  }
  export class PutObjectCommand {
    constructor(input: Record<string, unknown>);
  }
  export class GetObjectCommand {
    constructor(input: Record<string, unknown>);
  }
}
