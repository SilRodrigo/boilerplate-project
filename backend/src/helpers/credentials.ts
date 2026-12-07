import { PASSWORD_MIN_LENGTH } from "../core/config";
import { HttpError } from "./httpError";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// bcrypt ignores anything past 72 bytes, so a longer password would silently match its own prefix
const PASSWORD_MAX_BYTES = 72;

/** Validates the credentials of a new user and returns the normalized email. Throws HttpError 400. */
export function validateNewCredentials(email: string, password: string): string {
    const normalizedEmail = email.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(normalizedEmail) || normalizedEmail.length > 255) {
        throw new HttpError("Invalid email.", 400);
    }
    if (password.length < PASSWORD_MIN_LENGTH) {
        throw new HttpError(`Password must have at least ${PASSWORD_MIN_LENGTH} characters.`, 400);
    }
    if (Buffer.byteLength(password) > PASSWORD_MAX_BYTES) {
        throw new HttpError(`Password must have at most ${PASSWORD_MAX_BYTES} bytes.`, 400);
    }

    return normalizedEmail;
}
