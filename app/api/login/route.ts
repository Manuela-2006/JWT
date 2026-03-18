import { NextResponse } from "next/server";
import {
  JWT_EXPIRES_IN_SECONDS,
  TOKEN_NAME,
  signAuthToken,
  validateCredentials,
} from "@/lib/auth";

type LoginBody = {
  email?: string;
  password?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as LoginBody;
  const user = validateCredentials(body);

  if (!user) {
    return NextResponse.json(
      { message: "Credenciales incorrectas" },
      { status: 401 }
    );
  }

  const token = signAuthToken(user);
  const response = NextResponse.json({
    token,
    user,
  });

  response.cookies.set(TOKEN_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: JWT_EXPIRES_IN_SECONDS,
    path: "/",
  });

  return response;
}
