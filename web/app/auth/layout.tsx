import React from "react";

const AuthLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <section className="w-screen h-screen flex justify-center items-center">
      <div className="border dark:border-gray-700 shadow-2xl p-3 rounded-md max-w-xl w-full">
        {children}
      </div>
    </section>
  );
};

export default AuthLayout;
