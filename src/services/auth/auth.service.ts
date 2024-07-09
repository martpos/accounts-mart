import { AxiosError } from "axios";
import auth from "./auth.instance";
import { getCookie } from "mart-next";
import { mart_apps } from "@/data";

export const signUp = async (email: string, password: string): Promise<any> => {
  try {
    const res = await auth.post("/", { email, password });
    return res.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response) {
        return error.response.data;
      }
      return;
    }
    return { message: "An unexpected error occurred" };
  }
};

export const logIn = async (email: string, password: string): Promise<any> => {
  try {
    const res = await auth.post("/log-in", { email, password });
    return res.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response) {
        return error.response.data;
      }
      return;
    }
    return { message: "An unexpected error occurred" };
  }
};

export const verifyToken = async () => {
  try {
    const token = await getCookie("_Secure-mart-auth.session.token");
    const res = await auth.get("/verify-token", {
      headers: {
        "mart-auth.token": token,
      },
    });
    return res.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response) {
        return error.response.data;
      }
    }
  }
};

export const generateExchangeTokenService = async (
  mart_client_id: string,
  account_mid: string
) => {
  try {
    const res = await auth.get("/internal-app/generate-exchange-token", {
      baseURL: "http://localhost:4203/api/authorize",
      headers: {
        mart_client_id: mart_client_id,
        account_mid: account_mid,
      },
    });

    const token = res.headers["mart-exchange-token"];

    console.log(token);

    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

export const signOff = async () => {
  try {
    const token = await getCookie("_Secure-mart-auth.session.token");
    const res = await auth.get("/sign-off", {
      headers: {
        "mart-auth.token": token,
      },
    });
    return res.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response) {
        return error.response.data;
      }
    }
  }
};
