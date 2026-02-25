import Otp from "@/pages/otp.tsx";
import { localStorageHelper } from "@/lib/localstorage-helper";
import Player from "@/pages/player.tsx";

const App = () => {
  const token = localStorageHelper.get("token");

  if (token) {
    return <Player />;
  }

  return <Otp />;
};

export default App;
