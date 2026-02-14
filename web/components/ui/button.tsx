import React from "react";

const Button = ({
  className,
  type,
  disabled,
  children,
}: {
  className?: string;
  type?: "submit" | "reset" | "button" | undefined;
  disabled?: boolean;
  children: React.ReactNode;
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`bg-indigo-600 text-white gap-2 py-3 px-5 flex items-center text-center justify-center cursor-pointer rounded-lg font-semibold hover:bg-indigo-700 transition ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
