import { GenericInput } from "./components/common/genericInput";
import { PasswordIcon, ProfileIcon } from "./data/iconSvg";

function App() {
  return (
    <>
      <GenericInput
        icon={<ProfileIcon />}
        label="username"
        type="text"
        placeholder="Enter Username..."
      />
      <GenericInput
        icon={<PasswordIcon />}
        label="Password"
        type="password"
        placeholder="Enter password"
      />
    </>
  );
}

export default App;
