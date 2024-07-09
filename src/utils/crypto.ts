import { AES, enc } from "crypto-ts";

type Data = string | object | object[];

export function encryptJSON(data: Data, key: string) {
  const dataToText =
    typeof data === "object" && data !== null ? JSON.stringify(data) : data;

  const encryptedData = AES.encrypt(dataToText, key).toString();
  const urlEncodedData = encodeURIComponent(encryptedData);
  return urlEncodedData;
}

export function decryptJSON(encryptedData: string, key: string) {
  const urlDecodedData = decodeURIComponent(encryptedData);
  const Word = AES.decrypt(urlDecodedData, key);
  let decryptedData = Word.toString(enc.Utf8);
  try {
    decryptedData = JSON.parse(decryptedData);
  } catch (error) {}
  return decryptedData;
}
