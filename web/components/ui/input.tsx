const Input = ({
  id,
  name,
  type,
  placeholder,
  error,
}: {
  id?: string;
  name?: string;
  type?: React.HTMLInputTypeAttribute;
  placeholder?: string;
  error?: string;
}) => {
  return (
    <div className="flex flex-col gap-2">
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        className={`border border-gray-300 w-full px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none transition ${error && "border-red-500"}`}
      />
      <p className="pl-1 text-red-500 text-xs">{error}</p>
    </div>
  );
};

export default Input;
