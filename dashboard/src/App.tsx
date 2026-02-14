import { useEffect, useState } from "react";
import { localStorageHelper } from "@/utils/localstorage-helper.ts";
import { decodeToken } from "@/utils/jwt.ts";

const App = () => {
  const [token] = useState<string | null>(() =>
    localStorageHelper.get("token"),
  );

  useEffect(() => {
    if (token) {
      const decoded = decodeToken(token);
      console.log(decoded);
    }
  }, [token]);

  return (
    <div className="h-screen w-screen p-2">
      <h1 className="text-red-500 underline text-xs">{token}</h1>
    </div>
  );
};

export default App;
