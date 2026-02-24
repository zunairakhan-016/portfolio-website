import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const JWT_SECRET = new TextEncoder().encode(
    process.env.JWT_SECRET || 'your_fallback_secret_min_32_chars'
);
const TOKEN_NAME = 'portfolio_admin_token';

export interface JWTPayload {
    id: string;
    email: string;
    name: string;
}

export async function signToken(payload: JWTPayload): Promise<string> {
    return await new SignJWT({ ...payload })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(JWT_SECRET);
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);
        return payload as unknown as JWTPayload;
    } catch (error) {
        return null;
    }
}

export async function getAuthToken(): Promise<string | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(TOKEN_NAME);
    return token?.value ?? null;
}

export async function getAdminUser(): Promise<JWTPayload | null> {
    const token = await getAuthToken();
    if (!token) return null;
    return await verifyToken(token);
}

export { TOKEN_NAME };
