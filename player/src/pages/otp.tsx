import { useRef } from "react";

const Otp = () => {
    const inputsRef = useRef([]);

    const handleChange = (e, index) => {
        const value = e.target.value;

        if (!/^\d?$/.test(value)) return;

        if (value && index < 9) {
            inputsRef.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !e.target.value && index > 0) {
            inputsRef.current[index - 1].focus();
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
                            ref={(el) => (inputsRef.current[index] = el)}
                            onChange={(e) => handleChange(e, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            className="w-12 h-14 text-center text-xl font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                    ))}
                </div>

                <button className="mt-8 w-full bg-purple-600 hover:bg-purple-700 cursor-pointer text-white font-medium py-3 rounded-lg transition">
                    Connect Device
                </button>
            </div>
        </section>
    );
};

export default Otp;