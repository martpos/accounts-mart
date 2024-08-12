/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { Button, Render } from "@/components";
import { PropsForm } from "./types";
import { Loader2 } from "lucide-react";
import { clsx } from "clsx";
import { InputForm } from "./input-form";

export function Form({
  fnSubmit,
  fnWatch,
  inputs,
  button_submit = {
    text: "Submit",
  },
  config = {
    reset_form_on_submission: false,
  },
}: PropsForm) {
  const {
    handleSubmit,
    reset,
    watch,
    setValue,
    register,

    formState: { errors },
  } = useForm();
  const [isSubmit, setIsSubmit] = useState(false);
  const { taxes, base_price } = watch();

  useEffect(() => {
    fnWatch && fnWatch(watch(), setValue);
  }, [taxes, base_price]);

  return (
    <form
      onSubmit={handleSubmit(async (data) => {
        setIsSubmit(true);
        if (fnSubmit) {
          await fnSubmit(data);
        }
        if (config.reset_form_on_submission) {
          reset();
        }
        setIsSubmit(false);
      })}
      className="flex w-full flex-col gap-5"
    >
      <Render condition={inputs !== undefined}>
        <div className="flex flex-col gap-3">
          {inputs &&
            inputs.map((input) => {
              const {
                label,
                options,
                placeholder,
                register: key,
                required,
                default_message,
                type,
                value,
                disabled,
              } = input;

              return (
                <InputForm
                  key={label}
                  label={label}
                  default_message={default_message}
                  options={options}
                  placeholder={placeholder}
                  required={required}
                  type={type}
                  value={value}
                  name={key}
                  register={register}
                  errors={errors}
                  disabled={disabled}
                  step="any"
                />
              );
            })}
        </div>
      </Render>
      <div className="flex gap-3 w-full justify-between">
        <Button
          disabled={isSubmit}
          variant={button_submit.variant}
          className={clsx("flex items-center gap-1", button_submit.cn)}
          type="submit"
          size="sm"
        >
          <Render condition={isSubmit}>
            <Loader2 className="icon animate-spin" />
          </Render>
          {button_submit.text}
        </Button>
      </div>
    </form>
  );
}
