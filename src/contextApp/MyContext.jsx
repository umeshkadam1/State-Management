import { createContext, useContext, useState } from "react";

const MyContext = createContext();

const MyContextProvider = ({ children }) => {
  const [count, setCount] = useState(0);

  const val = {
    count,
    setCount,
  };

  return <MyContext.Provider value={val}>{children}</MyContext.Provider>;
};

const UseMyContext = () => {
  return useContext(MyContext);
};

export { MyContext, UseMyContext, MyContextProvider };
// export { UseMyContext, MyContextProvider };
