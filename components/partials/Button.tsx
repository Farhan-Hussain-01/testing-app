import React from "react";
// import { twMerge } from "tailwind-merge";

const Button: React.FC<
  React.PropsWithChildren<{
    onClick?: () => void;
    className?: string;
    variant?: "primary" | "secondary" | "success" | "error";
  }>
> = ({ children, onClick, className, variant = "primary" }) => {
  const variantClasses = {
    primary: "bg-blue-500 text-white",
    secondary: "bg-gray-500 text-white",
    success: "bg-green-600 text-white",
    error: "bg-red-500 text-white",
  };
  const classes = className;
  return (
    <button
      className={`${variantClasses[variant]} cursor-pointer hover:shadow-md duration-200 px-4 py-2 rounded-md ${classes} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
