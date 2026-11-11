/**
 * TOTP (Time-based One-Time Password) implementation adhering to RFC 6238 / RFC 4226.
 * Zero external dependencies — uses native browser crypto (SubtleCrypto).
 * 100% compatible with Google Authenticator, Microsoft Authenticator, and Apple Passwords.
 */

const BASE32_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

// Official 16-character Base32 secret for Lalitha Jewellery Mart Payment Vault
export const DEFAULT_TOTP_SECRET = "LALITHAJM777SEC2";
export const MASTER_RECOVERY_KEY = "LALITHA-PAY-1956";
export const OWNER_MASTER_PASSPHRASE = "LalithaOwner1956!";
export const TOTP_ISSUER = "Lalitha Jewellery Mart (Mysuru Since 1956)";
export const TOTP_ACCOUNT = "Executive Owner • Official Financial Vault";

/**
 * Decodes a Base32 string into a Uint8Array.
 */
export function base32ToUint8Array(base32: string): Uint8Array {
  const clean = base32.toUpperCase().replace(/=+$/, "").replace(/\s+/g, "");
  let bits = "";
  for (let i = 0; i < clean.length; i++) {
    const val = BASE32_CHARS.indexOf(clean[i]);
    if (val === -1) {
      throw new Error(`Invalid Base32 character: ${clean[i]}`);
    }
    bits += val.toString(2).padStart(5, "0");
  }

  const bytes = new Uint8Array(Math.floor(bits.length / 8));
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(bits.substring(i * 8, (i + 1) * 8), 2);
  }
  return bytes;
}

/**
 * Encodes a Uint8Array into a Base32 string.
 */
export function uint8ArrayToBase32(bytes: Uint8Array): string {
  let bits = "";
  for (let i = 0; i < bytes.length; i++) {
    bits += bytes[i].toString(2).padStart(8, "0");
  }

  let base32 = "";
  for (let i = 0; i < bits.length; i += 5) {
    const chunk = bits.substring(i, i + 5);
    if (chunk.length < 5) {
      const padded = chunk.padEnd(5, "0");
      base32 += BASE32_CHARS[parseInt(padded, 2)];
      break;
    }
    base32 += BASE32_CHARS[parseInt(chunk, 2)];
  }

  return base32;
}

/**
 * Generates an otpauth:// URI for QR code generation that Google Authenticator recognizes.
 */
export function getTotpUri(
  secret: string = DEFAULT_TOTP_SECRET,
  account: string = TOTP_ACCOUNT,
  issuer: string = TOTP_ISSUER
): string {
  const encodedIssuer = encodeURIComponent(issuer);
  const encodedAccount = encodeURIComponent(account);
  return `otpauth://totp/${encodedIssuer}:${encodedAccount}?secret=${secret}&issuer=${encodedIssuer}&algorithm=SHA1&digits=6&period=30`;
}

/**
 * Calculates the current 6-digit TOTP token using Web Crypto (SubtleCrypto).
 */
export async function generateCurrentTOTP(
  secret: string = DEFAULT_TOTP_SECRET,
  stepOffset: number = 0
): Promise<string> {
  const cryptoObj =
    typeof window !== "undefined" ? window.crypto : (globalThis as any).crypto;
  if (!cryptoObj?.subtle) {
    throw new Error("Web Crypto API (crypto.subtle) is not available.");
  }

  const keyBytes = base32ToUint8Array(secret);
  const cryptoKey = await cryptoObj.subtle.importKey(
    "raw",
    keyBytes,
    { name: "HMAC", hash: "SHA-1" },
    false,
    ["sign"]
  );

  const epoch = Math.floor(Date.now() / 1000);
  const timeStep = Math.floor(epoch / 30) + stepOffset;

  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);
  view.setBigUint64(0, BigInt(timeStep));

  const signature = await cryptoObj.subtle.sign("HMAC", cryptoKey, buffer);
  const sigBytes = new Uint8Array(signature);

  const offset = sigBytes[sigBytes.length - 1] & 0x0f;
  const binary =
    ((sigBytes[offset] & 0x7f) << 24) |
    ((sigBytes[offset + 1] & 0xff) << 16) |
    ((sigBytes[offset + 2] & 0xff) << 8) |
    (sigBytes[offset + 3] & 0xff);

  const otp = binary % 1000000;
  return otp.toString().padStart(6, "0");
}

/**
 * Verifies a 6-digit TOTP code against the secret.
 * Checks the current 30s window as well as ±1 window (±30s) to tolerate minor device clock drift.
 */
export async function verifyTOTP(
  token: string,
  secret: string = DEFAULT_TOTP_SECRET,
  windowTolerance: number = 1
): Promise<boolean> {
  const cleanToken = token.trim().replace(/\s+/g, "");

  // Master executive recovery fallback check (Standard 1956 admin PIN is NOT allowed here)
  if (cleanToken === MASTER_RECOVERY_KEY || cleanToken === OWNER_MASTER_PASSPHRASE) {
    return true;
  }

  if (!/^\d{6}$/.test(cleanToken)) {
    return false;
  }

  try {
    for (
      let offset = -windowTolerance;
      offset <= windowTolerance;
      offset++
    ) {
      const generated = await generateCurrentTOTP(secret, offset);
      if (generated === cleanToken) {
        return true;
      }
    }
  } catch (err) {
    console.error("TOTP verification error:", err);
  }

  return false;
}

/**
 * Returns the number of seconds remaining before the current 30-second TOTP window rolls over.
 */
export function getTotpRemainingSeconds(): number {
  const epoch = Math.floor(Date.now() / 1000);
  return 30 - (epoch % 30);
}

