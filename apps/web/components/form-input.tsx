import * as React from "react";
import { Field, FieldError, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Eye, EyeOff } from "lucide-react";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  password?: boolean;
}

export default function FormInput({
  label,
  error,
  password,
  ...props
}: FormInputProps) {
  const [showPassword, setShowPassword] = React.useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const inputType = password
    ? showPassword
      ? "text"
      : "password"
    : props.type;

  return (
    <Field>
      <FieldLabel>{label}</FieldLabel>
      <div className="relative">
        <Input type={inputType} {...props} />
        {password && (
          <button
            type="button"
            className="absolute right-2 top-1/2 transform -translate-y-1/2"
            onClick={togglePasswordVisibility}
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </button>
        )}
      </div>
      <FieldError>{error && <span>{error}</span>}</FieldError>
    </Field>
  );
}
