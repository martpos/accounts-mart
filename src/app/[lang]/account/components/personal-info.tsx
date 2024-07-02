"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Form,
  H3,
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAccount, useDict } from "@/contexts";
import { JwtPayload } from "@/models";
import { Upload } from "lucide-react";
import { useState } from "react";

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
    <article className="pb-5 flex flex-col gap-5 w-full">
      <div className="flex max-md:flex-col-reverse gap-10">
        <section className="flex max-w-[500px] flex-col gap-5 w-full">
          <H3 className="w-full border-b">{basic_info.title}</H3>
          <Form
            fnSubmit={async (data) => {
              await editAccount(data);
            }}
            button_submit={{
              text: "Save Changes",
              variant: "secondary",
              cn: "border",
            }}
            inputs={[
              {
                label: basic_info.fields.name.label,
                placeholder: basic_info.fields.name.placeholder,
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
                placeholder: basic_info.fields.last_name.placeholder,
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
        <div className="flex flex-col max-md:items-center gap-1 max-md:w-full md:max-w-[300px] md:min-w-[300px]">
          <Label className="max-md:w-full max-md:text-center">
            Profile picture
          </Label>
          <Dialog>
            <DialogTrigger>
              <Avatar className={`h-48 w-48 rounded-md`}>
                <AvatarImage src={account?.image?.url ?? ""} alt="@martpos" />
                <AvatarFallback></AvatarFallback>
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
          <p className="text-sm text-muted-foreground max-w-[300px] max-sm:text-center">
            {image.description}{" "}
            <span className="text-blue-500 hover:underline underline-offset-4 cursor-pointer">
              {image.choose_avatar}
            </span>
          </p>
          <Button
            onClick={uploadImageAccount}
            variant="outline"
            className="flex w-fit gap-1 items-center"
          >
            <Upload className="w-4 h-4 stroke-[1.5px]" />
            {image.upload_photo}
          </Button>
        </div>
      </div>
      <section className="flex max-w-[500px] flex-col gap-5 w-full">
        <H3 className="w-full border-b">{contact.title}</H3>
        <Form
          fnSubmit={async (data) => {
            await editAccount(data);
          }}
          button_submit={{
            text: "Save Changes",
            variant: "secondary",
            cn: "border",
          }}
          inputs={[
            {
              label: contact.fields.email.label,
              placeholder: contact.fields.email.placeholder,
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
      <section className="flex max-w-[500px] flex-col gap-5 w-full">
        <H3 className="w-full border-b">{username.title}</H3>
        <Form
          fnSubmit={async (data) => {
            await editAccount(data);
          }}
          button_submit={{
            text: "Save Changes",
            variant: "secondary",
            cn: "border",
          }}
          inputs={[
            {
              label: "Alias",
              placeholder: username.input.placeholder,
              register: "alias",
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

      <section className="flex max-w-[500px] flex-col gap-5 w-full">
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

      <section className="flex max-w-[500px] flex-col gap-5 w-full">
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
      <section className="flex max-w-[500px] flex-col gap-5 w-full">
        <H3 className="w-full border-b">{privacy.title}</H3>
        <div className="items-top flex space-x-2">
          <Checkbox disabled checked id="inventory" />
          <div className="grid gap-1.5 leading-none">
            <label
              htmlFor="inventory"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Account Private
            </label>
            <p className="text-sm text-muted-foreground">
              As long as your account is private, no one will be able to see
              your account data.
            </p>
          </div>
        </div>
      </section>
      <section className="flex flex-col gap-5 w-full">
        <H3 className="w-full border-b">Export Data</H3>
        <div>
          <p className="text-sm text-muted-foreground">
            Export all the information of this inventory in json or excel tables
          </p>
          <Button className="w-fit border" variant="secondary">
            Export
          </Button>
        </div>
      </section>
      <section className="flex flex-col gap-5 w-full">
        <H3 className="w-full border-b text-red-500">Delete Account</H3>
        <div>
          <p className="text-sm text-muted-foreground">
            Continue with caution, any action taken here is totally permanent,
            if you delete your account you will not be able to recover it again
          </p>
          <Button className="w-fit" variant="destructive">
            Start deleting my account
          </Button>
        </div>
      </section>
    </article>
  );
}
