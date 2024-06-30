import jwt from "jsonwebtoken";
import { JwtPayload } from "@/models/jwt";
import { verifyToken } from "@/service";
import { getCookie } from "mart-next";

export async function decryptToken(): Promise<JwtPayload | null> {
  try {
    const isVerifyToken = await verifyToken();
    const token = await getCookie("_Secure-mart-auth.session.token");

    if (isVerifyToken.code === 200) {
      if (token) {
        try {
          const data = (await jwt.verify(token, "secret", {
            algorithms: ["HS256"],
          })) as JwtPayload;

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
    }

    return null;
  } catch (error) {
    console.log(error);
    return null;
  }
}
