import crypto from "crypto";

// const SECRET_KEY = Buffer.from(process.env.SECRET_KEY!, "hex");
function getSecretKey(): Buffer {
    const key = process.env.NEXT_PUBLIC_SECRET_KEY

    if (!key) {
        throw new Error('SECRET_KEY is not defined')
    }

    return Buffer.from(key, 'hex')
}
export const encryptData = <T extends Record<string, unknown>>(data: T) => {
    if (data == undefined) return null;
    const SECRET_KEY = getSecretKey()
    const jsonData = JSON.stringify(data);

    // Generate a new IV each time (required for AES-GCM)
    const iv = crypto.randomBytes(16);

    const cipher = crypto.createCipheriv("aes-256-gcm", SECRET_KEY, iv);
    let encrypted = cipher.update(jsonData, "utf8", "base64");
    encrypted += cipher.final("base64");

    const authTag = cipher.getAuthTag().toString("base64");
    const ivBase64 = iv.toString("base64");

    return {
        e: encrypted, // encrypted data
        i: ivBase64, // iv
        a: authTag, // auth tag
    };
};

// -------- Decrypt Function --------
export const decryptData = <T>(payload: {
    e: string;
    i: string;
    a: string;
}): T | null => {
    if (payload == undefined) return null;
    const SECRET_KEY = getSecretKey()

    const { e, i, a } = payload;

    if (!e || !i || !a) {
        throw new Error("Invalid payload for decryption");
    }
    const realIV = Buffer.from(i, "base64");
    const decipher = crypto.createDecipheriv("aes-256-gcm", SECRET_KEY, realIV);
    decipher.setAuthTag(Buffer.from(a, "base64"));

    let decrypted = decipher.update(e, "base64", "utf8");
    decrypted += decipher?.final("utf8");

    return JSON.parse(decrypted) as T;
};
