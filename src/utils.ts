import { createHash, randomUUID } from "crypto";

/**
 * Hash a string using SHA-1
 */
export function hasher(data: string): string {
  if (typeof data === "string") {
    const hash = createHash("sha1");
    hash.update(data);
    return hash.digest("hex");
  }
  throw new Error("Data must be a string");
}

/**
 * Replace dots with underscores and vice versa
 */
export function replacer(
  data: string,
  dotToUnderscore: boolean = true
): string {
  if (typeof data === "string") {
    if (dotToUnderscore) {
      return data.replace(/\./g, "_");
    } else {
      return data.replace(/_/g, ".");
    }
  }
  throw new Error("Data must be a string");
}

/**
 * Generate a unique identifier (UUID v4) from a cryptographically secure source
 */
export function generateUID(): string {
  // Use crypto.randomUUID if available (Node.js 14.17+ and modern browsers)
  if (typeof randomUUID === "function") {
    return randomUUID();
  }

  // Browser global crypto.randomUUID
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  // Browsers expose randomUUID only in secure contexts (HTTPS, localhost),
  // while getRandomValues is available on any page
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"));
    return [
      hex.slice(0, 4),
      hex.slice(4, 6),
      hex.slice(6, 8),
      hex.slice(8, 10),
      hex.slice(10),
    ]
      .map((part) => part.join(""))
      .join("-");
  }

  throw new Error("No cryptographically secure random source available");
}
/**
 * Deep clone an object
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as T;
  }

  if (obj instanceof Array) {
    return obj.map((item) => deepClone(item)) as T;
  }

  if (typeof obj === "object") {
    const cloned = {} as T;
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  }

  return obj;
}
