import { createContext } from "react";

const DeviceContext = createContext();

export const DeviceContextProvider = ({ children }) => {
  const [device, setDevice] = useState(null);

  return (
    <DeviceContext.Provider value={{ device, setDevice }}>
      {children}
    </DeviceContext.Provider>
  );
};
