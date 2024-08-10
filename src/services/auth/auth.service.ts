import { AxiosError } from "axios";
import { getCookie } from "mart-next";
import { setTokenInterceptor } from "@/interceptors";
import auth from "./auth.instance";
import { toast } from "sonner";

auth.interceptors.request.use(setTokenInterceptor);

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
    toast.success(res.data.message);
    return res.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response) {
        toast.success(error.response.data.message);
        return error.response.data;
      }
      return;
    }
    return { message: "An unexpected error occurred" };
  }
};

export const verifyToken = async () => {
  try {
    const res = await auth.get("/verify-token");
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
      baseURL: `${process.env.MART_SERVER_AUTH}/authorize`,
      headers: {
        mart_client_id: mart_client_id,
        account_mid: account_mid,
      },
    });

    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
};

export const signOff = async () => {
  try {
    const res = await auth.get("/sign-off");
    return res.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response) {
        return error.response.data;
      }
    }
  }
};

export const getCredentials = async () => {
  try {
    const res = await auth.get("/");
    console.log(res.data);
    return res.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response) {
        console.log(error.response.data);
        return error.response.data;
      }
    }
  }
};

export const verifyAccountService = async (code: number) => {
  try {
    const res = await auth.get(`/verify?code=${code}`);
    toast.success(res.data.message);
    return res.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response) {
        toast.error(error.response.data.message);
        return error.response.data;
      }
    }
  }
};
