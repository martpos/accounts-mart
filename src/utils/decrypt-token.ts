import { JwtPayload } from "@/models/jwt";
import jwt from "jsonwebtoken";
import { getCookie } from "cookies-next";
import { jwtDecode } from "jwt-decode";

export function decryptToken(token: string): JwtPayload | null {
  try {
    if (token) {
      try {
        const data = jwt.verify(token, "secret", {
          algorithms: ["HS256"],
        }) as JwtPayload;
        console.log({ data });

        return {
          id: data.id,
          email: data.email,
          status: data.status,
          blocked: data.blocked,
        };
      } catch (err) {
        console.log(err);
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

export function decodeToken(token: string): JwtPayload | null {
  try {
    console.log(token);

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
