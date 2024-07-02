import { HTMLInputTypeAttribute } from 'react';
import { FieldValues, Message, UseFormSetValue, ValidationRule } from 'react-hook-form';

export interface PropsForm {
  fnWatch?: (watch: FieldValues, setValue: UseFormSetValue<FieldValues>) => void;
  inputs?: {
    label?: string;
    type?: HTMLInputTypeAttribute | undefined;
    register?: string;
    placeholder?: string;
    required?: boolean;
    value?: string | number;
    default_message?: string;
    disabled?: boolean;
    options?: {
      required?: Message | ValidationRule<boolean>;
      min?: ValidationRule<number | string>;
      max?: ValidationRule<number | string>;
      maxLength?: ValidationRule<number | string>;
      minLength?: ValidationRule<number | string>;
      pattern?: ValidationRule;
    };
  }[];
  fnSubmit?: (data: any) => Promise<void> | void;
  button_submit?: {
    text?: string;
    variant?: 'link' | 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | null | undefined;
    cn?: string;
  };
  config?: {
    reset_form_on_submission?: boolean;
  };
}
