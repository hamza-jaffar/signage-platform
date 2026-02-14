import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

type InputProps = {
  id?: string;
  name?: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  error?: string;
  defaultValue?: string;
};

const Input = ({
  id,
  name,
  type = "text",
  placeholder,
  error,
  defaultValue,
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex relative items-center">
        <input
          id={id}
          name={name}
          type={inputType}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={`border w-full px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none transition ${
            error ? "border-red-500" : "border-gray-300"
          } ${isPassword ? "pr-10" : ""}`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute cursor-pointer right-3 text-gray-300"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {error && <p className="pl-1 text-red-500 text-xs">{error}</p>}
    </div>
  );
};

export default Input;
