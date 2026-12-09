import { IncomingMessage } from 'http';
import { Request } from 'express';

/** Request with the exact bytes that arrived, kept by the JSON and form parsers in server.ts. */
export interface RawBodyRequest extends Request {
    rawBody?: Buffer;
}

/**
 * `verify` option for express.json / express.urlencoded: keeps the raw body on the request.
 * Webhook signatures (Meta, Stripe, GitHub...) are computed over these exact bytes,
 * and re-serializing the parsed object does not reproduce them.
 */
export const keepRawBody = (req: IncomingMessage, _res: unknown, buf: Buffer) => {
    (req as unknown as RawBodyRequest).rawBody = buf;
};
