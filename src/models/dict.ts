export interface Dictionary {
  products: Products;
  layout_page: Layoutpage;
  page: Page;
}

interface Page {
  account: Account;
}

interface Account {
  title: string;
  description: string;
  cards: Cards;
}

interface Cards {
  image: Image;
  basic_info: Basicinfo;
  contact: Contact;
  gender: Gender;
  username: Username;
  country: Country;
  privacy: Privacy;
}

interface Privacy {
  title: string;
  description: string;
  select: Select3;
}

interface Select3 {
  label: string;
  status: Status;
}

interface Status {
  private: string;
  public: string;
}

interface Country {
  title: string;
  description: string;
  select: Select2;
}

interface Select2 {
  label: string;
  regions: Regions;
}

interface Regions {
  south_america: string;
  central_america: string;
  north_america: string;
  caribbean: string;
}

interface Username {
  title: string;
  description: string;
  input: Name;
  save: string;
}

interface Gender {
  title: string;
  description: string;
  select: Select;
}

interface Select {
  label: string;
  genders: Genders;
}

interface Genders {
  female: Female;
  male: Female;
  none: Female;
}

interface Female {
  label: string;
  value: string;
}

interface Contact {
  title: string;
  description: string;
  fields: Fields2;
  save: string;
}

interface Fields2 {
  email: Name;
}

interface Basicinfo {
  title: string;
  description: string;
  fields: Fields;
  save: string;
}

interface Fields {
  name: Name;
  last_name: Name;
}

interface Name {
  label: string;
  placeholder: string;
}

interface Image {
  upload_photo: string;
  description: string;
  choose_avatar: string;
}

interface Layoutpage {
  check_in: string;
  dashboard: string;
  cash_registers: string;
  inventories: string;
  customers: string;
  employees: string;
  business: string;
  settings: string;
}

interface Products {
  cart: string;
}
