"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  H3,
  Label,
  Render,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components";
import { Form } from "@/components/form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAccount, useDict } from "@/contexts";
import { Loader2, Upload } from "lucide-react";

export function PersonalInfo() {
  const { account, uploadImageAccount, editAccount } = useAccount();
  const { dict } = useDict();
  const { basic_info, contact, country, gender, image, privacy, username } =
    dict.page.account.cards;

  const countriesData = [
    {
      region: country.select.regions.south_america,
      countries: [
        { value: "ar", label: "Argentina" },
        { value: "bo", label: "Bolivia" },
        { value: "br", label: "Brazil" },
        { value: "cl", label: "Chile" },
        { value: "co", label: "Colombia" },
        { value: "ec", label: "Ecuador" },
        { value: "fk", label: "Falkland Islands" },
        { value: "gy", label: "Guyana" },
        { value: "py", label: "Paraguay" },
        { value: "pe", label: "Peru" },
        { value: "sr", label: "Suriname" },
        { value: "uy", label: "Uruguay" },
        { value: "ve", label: "Venezuela" },
      ],
    },
    {
      region: country.select.regions.central_america,
      countries: [
        { value: "bz", label: "Belize" },
        { value: "cr", label: "Costa Rica" },
        { value: "sv", label: "El Salvador" },
        { value: "gt", label: "Guatemala" },
        { value: "hn", label: "Honduras" },
        { value: "ni", label: "Nicaragua" },
        { value: "pa", label: "Panama" },
      ],
    },
    {
      region: country.select.regions.north_america,
      countries: [
        { value: "ca", label: "Canada" },
        { value: "mx", label: "Mexico" },
        { value: "us", label: "United States" },
      ],
    },
    {
      region: country.select.regions.caribbean,
      countries: [
        { value: "cu", label: "Cuba" },
        { value: "do", label: "Dominican Republic" },
        { value: "ht", label: "Haiti" },
        { value: "jm", label: "Jamaica" },
        { value: "pr", label: "Puerto Rico" },
      ],
    },
  ];

  const GenreData = [
    {
      label: gender.select.label,
      genres: [
        { value: "male", label: gender.select.genders.male.label },
        { value: "female", label: gender.select.genders.female.label },
        { value: "none", label: gender.select.genders.none.label },
      ],
    },
  ];

  return (
    <Render
      condition={account !== undefined}
      failed={
        <div className="w-full text-muted-foreground gap-1 flex-col h-[400px] flex justify-center items-center">
          <Loader2 className="animate-spin w-4 h-4" />
        </div>
      }
    >
      <div className="flex gap-10 max-md:flex-col-reverse">
        <div className="flex order-2 flex-col max-md:items-center gap-4 max-md:w-full md:max-w-48 md:min-w-48">
          <Label className="max-md:w-full max-md:text-center">
            Profile picture
          </Label>
          <Dialog>
            <DialogTrigger>
              <Avatar className={`h-48 w-48 rounded-lg`}>
                <AvatarImage src={account?.image?.url ?? ""} alt="@martpos" />
                <AvatarFallback className="rounded-lg"></AvatarFallback>
              </Avatar>
            </DialogTrigger>
            <DialogContent className="rounded-lg w-11/12">
              <DialogHeader>
                <DialogTitle className="text-center">
                  {account?.name + " " + account?.last_name}
                </DialogTitle>
              </DialogHeader>
              <Avatar className={`h-full w-full rounded-lg`}>
                <AvatarImage
                  onDoubleClick={uploadImageAccount}
                  src={account?.image?.url ?? ""}
                  alt="@martpos"
                />
                <AvatarFallback></AvatarFallback>
              </Avatar>
            </DialogContent>
          </Dialog>
          <Button
            onClick={uploadImageAccount}
            size="sm"
            className="fle w-48 gap-1 items-center"
          >
            <Upload className="w-4 h-4 stroke-[1.5px]" />
            {image.upload_photo}
          </Button>
        </div>
        <article className="pb-5 order-1 flex flex-col gap-5 w-full max-w-[700px]">
          <section className="flex flex-col gap-5 w-full">
            <H3 className="w-full border-b">{basic_info.title}</H3>
            <Form
              fnSubmit={async (data) => {
                await editAccount(data);
              }}
              button_submit={{
                text: "Save Changes",
                variant: "secondary",
              }}
              inputs={[
                {
                  label: basic_info.fields.name.label,
                  default_message:
                    "Enter a name with which you feel comfortable.",
                  value: account?.name,
                  register: "name",
                  required: true,
                  options: {
                    required: {
                      value: true,
                      message: "Your name is required",
                    },
                    maxLength: {
                      value: 53,
                      message: "The maximum number of characters is 53",
                    },
                  },
                },
                {
                  label: basic_info.fields.last_name.label,
                  register: "last_name",
                  default_message:
                    "Although it is not required, what are your last names?",
                  value: account?.last_name,
                  required: false,
                  options: {
                    maxLength: {
                      value: 53,
                      message: "The maximum number of characters is 53",
                    },
                  },
                },
              ]}
            />
          </section>
          <section className="flex flex-col gap-5 w-full">
            <H3 className="w-full border-b">{contact.title}</H3>
            <Form
              fnSubmit={async (data) => {
                await editAccount(data);
              }}
              button_submit={{
                text: "Save Changes",
                variant: "secondary",
              }}
              inputs={[
                {
                  label: contact.fields.email.label,
                  register: "email",
                  default_message: "Enter your email address here",
                  value: account?.email,
                  required: false,
                  type: "email",
                  options: {
                    maxLength: {
                      value: 256,
                      message: "The maximum number of characters is 256",
                    },
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address",
                    },
                  },
                },
              ]}
            />
          </section>
          <section className="flex flex-col gap-5 w-full">
            <H3 className="w-full border-b">{username.title}</H3>
            <Form
              fnSubmit={async (data) => {
                await editAccount(data);
              }}
              button_submit={{
                text: "Save Changes",
                variant: "secondary",
              }}
              inputs={[
                {
                  label: "Alias",
                  placeholder: username.input.placeholder,
                  register: "username",
                  default_message: "Enter your alias here",
                  value: account?.username,
                  required: false,
                  options: {
                    required: {
                      value: true,
                      message: "Alias is required",
                    },
                    minLength: {
                      value: 4,
                      message: "The minimum number of characters is 4",
                    },
                    maxLength: {
                      value: 64,
                      message: "The maximum number of characters is 64",
                    },
                  },
                },
              ]}
            />
          </section>
          <section className="flex flex-col gap-5 w-full">
            <H3 className="w-full border-b">{gender.title}</H3>
            <div className="flex flex-col w-full gap-1">
              <Label>Genders</Label>
              <div className="flex gap-3 max-sm:flex-col sm:items-center">
                <Select
                  onValueChange={(e) => {
                    editAccount({ person: e });
                  }}
                  value={account?.person}
                >
                  <SelectTrigger className="w-full focus:outline-none">
                    <SelectValue placeholder="Select an country" />
                  </SelectTrigger>
                  <SelectContent>
                    {GenreData.map(({ genres, label }) => (
                      <SelectGroup key={label}>
                        <SelectLabel>{label}</SelectLabel>
                        {genres.map(({ value, label }) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <span className="text-xs text-neutral-500">
                Select your gender here
              </span>
            </div>
          </section>
          <section className="flex flex-col gap-5 w-full">
            <H3 className="w-full border-b">{country.title}</H3>
            <div className="flex flex-col w-full gap-1">
              <Label>{country.select.label}</Label>
              <div className="flex gap-3 max-sm:flex-col sm:items-center">
                <Select
                  onValueChange={(e) => {
                    editAccount({ country: e });
                  }}
                  value={account?.country}
                >
                  <SelectTrigger className="w-full focus:outline-none">
                    <SelectValue placeholder="Select an country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countriesData.map(({ region, countries }) => (
                      <SelectGroup key={region}>
                        <SelectLabel>{region}</SelectLabel>
                        {countries.map(({ value, label }) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <span className="text-xs text-neutral-500">
                Select your country here
              </span>
            </div>
          </section>
        </article>
      </div>
    </Render>
  );
}
