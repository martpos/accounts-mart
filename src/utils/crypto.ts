import { AES, enc } from "crypto-ts";

type Data = string | object | object[];

export function encryptJSON(data: Data, key: string) {
  const dataToText =
    typeof data === "object" && data !== null ? JSON.stringify(data) : data;
  const encryptedData = AES.encrypt(dataToText, key).toString();
  return encryptedData;
}

export function decryptJSON(encryptedData: string, key: string) {
  const Word = AES.decrypt(encryptedData, key);
  const decryptedData = Word.toString(enc.Utf8);
  return JSON.parse(JSON.stringify(decryptedData));
}
