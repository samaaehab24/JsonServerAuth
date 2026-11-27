import React, { InputHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

type InputSize = "sm" | "md" | "lg";
type InputVariant = "primary" | "secondary" | "error" | "success";

interface CustomInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  type?: string;
  placeholder?: string;
  inputSize?: InputSize;
  variant?: InputVariant;
  label?: string;
  leftIcon?: ReactNode;   
  rightIcon?: ReactNode; 
}

const sizeClasses: Record<InputSize, string> = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-5 py-3 text-lg",
};

const variantClasses: Record<InputVariant, string> = {
  primary:
    "border text-bg border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
  secondary:
    "border text-bg border-gray-300 rounded-md focus:ring-2 focus:ring-gray-400 focus:border-gray-400",
  error:
    "border text-bg border-red-500 rounded-md text-red-600 placeholder-red-300 focus:ring-2 focus:ring-red-500",
  success:
    "border text-bg border-green-500 text-green-700 rounded-md placeholder-green-300 focus:ring-2 focus:ring-green-500",
};

const Input: React.FC<CustomInputProps> = ({
  type = "text",
  placeholder,
  inputSize = "md",
  variant = "primary",
  className,
  label,
  leftIcon,
  rightIcon,
  ...rest
}) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-alt font-medium text-base">
          {label}
        </label>
      )}

      <div className="relative flex items-center w-full">
       
        {leftIcon && (
          <span className="absolute left-3.5 text-gray-400 flex items-center pointer-events-none">
            {leftIcon}
          </span>
        )}

        <input
          type={type}
          placeholder={placeholder}
          className={clsx(
            "w-full transition-all duration-200 outline-none",
            sizeClasses[inputSize],
            variantClasses[variant],
            leftIcon && "pl-11", 
            rightIcon && "pr-11",
            className
          )}
          {...rest}
        />

        {rightIcon && (
          <span className="absolute right-3.5 text-gray-400 flex items-center cursor-pointer">
            {rightIcon}
          </span>
        )}

      </div>
    </div>
  );
};

export default Input;