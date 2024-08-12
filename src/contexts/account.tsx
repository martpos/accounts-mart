/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { account, editAccount } from "@/models";
import {
  editAccountService,
  getAccountService,
  getCredentials,
  uploadImageAccountService,
} from "@/services";
import { usePathname } from "next/navigation";
import {
  ReactNode,
  createContext,
  createRef,
  useContext,
  useEffect,
  useState,
} from "react";
import { toast } from "sonner";
import { useDict } from "./dict";
import { getCookie, getCookies, setCookie } from "cookies-next";

interface values {
  account: account;
  editAccount: (data: editAccount) => Promise<void>;
  uploadImageAccount: () => void;
}

const AccountContext = createContext({});

export const AccountProvider = ({ children }: { children: ReactNode }) => {
  const [account, setAccount] = useState<account | null>();
  const [file, setFile] = useState<{ photo: FileList | null }>({ photo: null });
  const inputFileRef = createRef<HTMLInputElement>();
  const path = usePathname();
  const { lang } = useDict();

  const getAccount = async () => {
    const name = getCookie("register_name");
    const data = await getAccountService(name ?? "User");
    setCookie("hola", "register_name", {
      domain: process.env.DEVELOMENT === "true" ? "localhost" : ".mart.lat",
    });
    setAccount(data);
  };

  const editAccount = async (data: editAccount) => {
    toast.promise(editAccountService(data), {
      loading: "Making the changes",
      success(data) {
        if (data.status === 200) {
          getAccount();
          return data.message;
        }
        if (data.status === 409) {
          return data.message;
        }
      },
      error: "Error editing account",
    });
  };

  const uploadImage = async () => {
    toast.promise(uploadImageAccountService(file.photo), {
      loading: "Loading image",
      success(res) {
        setFile({ photo: null });
        getAccount();
        return res?.message;
      },
      error: (err) => {
        return err.message;
      },
    });
  };

  const selectImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files && event.target.files;
    setFile({ photo: selectedFile });
  };

  const uploadImageAccount = () => {
    if (inputFileRef.current) {
      inputFileRef.current.click();
    }
  };

  useEffect(() => {
    if (path !== `/${lang}/login` && path !== `/${lang}/signup`) {
      getAccount();
      getCredentials();
    }
  }, [path]);

  useEffect(() => {
    if (file.photo !== null) {
      uploadImage();
    }
  }, [file]);

  return (
    <AccountContext.Provider
      value={{ account, editAccount, uploadImageAccount }}
    >
      <input
        accept="image/*"
        type="file"
        hidden
        style={{ display: "none" }}
        ref={inputFileRef}
        onChange={selectImage}
      />
      {children}
    </AccountContext.Provider>
  );
};

export const useAccount = () => {
  const context = useContext(AccountContext) as values;
  return context;
};
