import { accountInstance as account } from "./account.instance";
import { account as ReturnAccount, EditAccountService } from "@/models";
import { setTokenInterceptor } from "@/interceptors";

account.interceptors.request.use(setTokenInterceptor);

export const getAccountService = async (
  name: string
): Promise<ReturnAccount | null> => {
  try {
    const res = await account.post(`/getAccount?name=${name}`);
    return res.data.account;
  } catch (error) {
    return null;
  }
};

export const editAccountService = async (data: EditAccountService) => {
  try {
    const res = await account.put("/updateAccount", data);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const uploadImageAccountService = async (photo: FileList | null) => {
  const form = new FormData();

  form.append("photo", photo![0]);

  const res = await account.put(`/updateImageAccount`, form, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};
