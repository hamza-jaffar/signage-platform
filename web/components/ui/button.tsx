import React from "react";

const Button = ({
  className,
  type,
  children,
}: {
  className?: string;
  type?: "submit" | "reset" | "button" | undefined;
  children: React.ReactNode;
}) => {
  return (
    <button
      type={type}
      className={`bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
