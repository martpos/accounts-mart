export interface GetAccountService {
  name: string;
  auth: {
    id: string;
    account: string;
  };
}

export interface account {
  image: Image;
  auth: Auth;
  _id: string;
  id: string;
  name: string;
  last_name: string;
  username: string;
  person: string;
  email: string;
  country: string;
  status: boolean;
  suscription: string;
  suscription_code: number;
  private: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Auth {
  id: string;
  account: string;
}

export interface Image {
  url: string;
  id: string;
}

export interface EditAccountService extends editAccount {}

export interface editAccount {
  name?: string;
  last_name?: string;
  username?: string;
  person?: string;
  country?: string;
  email?: string;
}

export interface Auth {
  auth?: {
    id?: string;
    account?: string;
  };
}
