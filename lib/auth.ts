import jwt, { type JwtPayload } from "jsonwebtoken";

export const TOKEN_NAME = "auth_token";
export const JWT_EXPIRES_IN_SECONDS = 60 * 30;

export type AuthUser = {
  email: string;
  name: string;
  role: "admin";
};

type LoginInput = {
  email?: string;
  password?: string;
};

export const TEST_USER = {
  email: "admin@tomates.com",
  password: "1234",
  name: "Administrador",
  role: "admin" as const,
};

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-jwt-secret-change-me";

function isAuthUser(payload: unknown): payload is AuthUser {
  if (!payload || typeof payload !== "object") {
    return false;
  }

  const candidate = payload as Record<string, unknown>;
  return (
    typeof candidate.email === "string" &&
    typeof candidate.name === "string" &&
    candidate.role === "admin"
  );
}

export function validateCredentials(input: LoginInput): AuthUser | null {
  if (input.email !== TEST_USER.email || input.password !== TEST_USER.password) {
    return null;
  }

  return {
    email: TEST_USER.email,
    name: TEST_USER.name,
    role: TEST_USER.role,
  };
}

export function signAuthToken(user: AuthUser): string {
  return jwt.sign(user, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN_SECONDS });
}

export function verifyAuthToken(token: string): AuthUser | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    if (!isAuthUser(decoded)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}
