import { JwtPayload } from "@/models/jwt";
import jwt from "jsonwebtoken";
import { getCookie } from "cookies-next";
import { jwtDecode } from "jwt-decode";

export async function decryptToken(): Promise<JwtPayload | null> {
  try {
    const token = getCookie("_Secure-mart-auth.session.token");

    if (token) {
      try {
        const data = jwt.verify(token, "secret", {
          algorithms: ["HS256"],
        }) as JwtPayload;

        return {
          id: data.id,
          email: data.email,
          status: data.status,
          blocked: data.blocked,
        };
      } catch (err) {
        return null;
      }
    }

    return null;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export interface Session {
  id: string;
  image: string;
  name: string;
  email: string;
}

export function decodeToken(): JwtPayload | null {
  try {
    const token = getCookie("_Secure-mart-auth.session.token");

    if (token) {
      const data = jwtDecode<JwtPayload>(token);
      return {
        email: data.email,
        id: data.id,
        blocked: data.blocked,
        status: data.status,
      };
    }
    return null;
  } catch (error) {
    console.log(error);
    return null;
  }
}
