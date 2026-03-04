import axios from "axios";
import { useRef, type ChangeEvent, type KeyboardEvent } from "react";
import { localStorageHelper } from "@/lib/localstorage-helper";

const Otp = () => {
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;

    if (!/^\d?$/.test(value)) return;

    if (value && index < 9) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !e.currentTarget.value && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    const code = inputsRef.current.map((input) => input?.value || "").join("");
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/device/verify-paring-code`,
        { code },
      );

      if (response.data && response.data.length > 0) {
        const { token } = response.data[0];
        localStorageHelper.set("token", token);
        console.log("Device connected successfully. Token stored.");
        window.location.reload();
      }
    } catch (error) {
      console.error("Verification failed:", error);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-lg text-center">
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Connect Your Device
        </h1>
        <p className="text-gray-500 mb-8">
          Enter the 10-digit code displayed on your signage screen
        </p>

        <div className="flex justify-center gap-3 flex-wrap">
          {[...Array(10)].map((_, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              inputMode="numeric"
              ref={(el) => {
                inputsRef.current[index] = el;
              }}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-14 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="mt-8 w-full bg-purple-600 hover:bg-purple-700 cursor-pointer text-white font-medium py-3 rounded-lg transition"
        >
          Connect Device
        </button>
      </div>
    </section>
  );
};

export default Otp;
