import { Input, Label } from "@/components";
import { clsx } from "clsx";
import { TextColor } from "mart-next";
import { HTMLInputTypeAttribute, HTMLProps } from "react";
import {
  FieldErrors,
  FieldValues,
  Message,
  UseFormRegister,
  ValidationRule,
} from "react-hook-form";

export interface InputPropsForm extends HTMLProps<HTMLInputElement> {
  label?: string;
  type?: HTMLInputTypeAttribute | undefined;
  name?: string;
  placeholder?: string;
  required?: boolean;
  value?: string | undefined | number;
  default_message?: string;
  register?: UseFormRegister<FieldValues>;
  errors?: FieldErrors<FieldValues>;
  classNameInput?: string;
  options?: {
    required?: Message | ValidationRule<boolean>;
    min?: ValidationRule<number | string>;
    max?: ValidationRule<number | string>;
    maxLength?: ValidationRule<number | string>;
    minLength?: ValidationRule<number | string>;
    pattern?: ValidationRule;
  };
}

export function InputForm({
  label,
  default_message,
  options,
  placeholder,
  name,
  required,
  type,
  value,
  register,
  errors,
  classNameInput,
  ...props
}: InputPropsForm) {
  return (
    <div key={label} className="flex flex-col gap-1 w-full">
      <Label>
        {label} {required && TextColor("*", "red")}
      </Label>
      <Input
        {...props}
        {...register!(name!, {
          required: options?.required,
          max: options?.max,
          min: options?.min,
          maxLength: options?.maxLength as any,
          minLength: options?.minLength as any,
          pattern: options?.pattern as any,
        })}
        defaultValue={value!}
        type={type}
        placeholder={placeholder}
        className={clsx(classNameInput, {
          "border-red-500 focus-visible:ring-0": errors?.[name!],
        })}
      />

      <span
        className={clsx("text-xs h-[10px] w-full", {
          "text-red-500": errors?.[name!],
          "text-neutral-500": !errors?.[name!],
        })}
      >
        {errors?.[name!] ? (errors[name!]!.message as string) : default_message}
      </span>
    </div>
  );
}
