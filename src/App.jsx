import "./App.css";
import { MyContext } from "./contextApp/MyContext.jsx";
import ContextApi from "./contextApp/ContextApi.jsx";
import { MyContextProvider } from "./contextApp/MyContext.jsx";
import MainZustand from "./zustand/MainZustand.jsx";

function App() {
  return (
    <>
      {/* <MyContext.Provider value={"Context Data"}> */}
      {/* <MyContextProvider>
        <div className="flex items-center justify-center">
          <ContextApi />
        </div>
      </MyContextProvider> */}
      {/* </MyContext.Provider> */}

      <MainZustand />
    </>
  );
}

export default App;
