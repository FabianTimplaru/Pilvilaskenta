import 'dotenv/config';

const secret = process.env.JWT_SECRET;

if (!secret?.trim()) {
    throw new Error('JWT_SECRET is not configured');
}

export const JWT_SECRET = secret;