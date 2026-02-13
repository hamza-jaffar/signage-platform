import React from "react";

const Label = ({
  htmlFor,
  className,
  children,
}: {
  htmlFor?: string;
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <label htmlFor={htmlFor} className="text-gray-800 dark:text-gray-100">
      {children}
    </label>
  );
};

export default Label;
