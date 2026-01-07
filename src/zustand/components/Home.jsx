import { useEffect } from "react";
import useMyStores from "../GlobalState";
import Product from "./Products";

const Home = () => {
  // const state = useMyStores();
  // const { increments, toCapitalize, count } = useMyStores();

  const count = useMyStores((state) => state.count);
  const increments = useMyStores((state) => state.increments);
  const toCapitalize = useMyStores((state) => state.toCapitalize);

  // function increment() {
  //   // state.increments();
  //   increments();
  // }

  // function upperCase() {
  //   // state.toCapitalize();
  //   toCapitalize();
  // }

  useEffect(() => {
    console.log("Render Hu Hai.", count);
  });

  return (
    <div className="bg-green-300 p-4">
      <h1>Home</h1>

      {/* <button onClick={increment}>Increment</button>
      <button onClick={upperCase}>Capitalize</button> */}

      <button onClick={increments}>Increment</button>
      <button onClick={toCapitalize}>Capitalize</button>

      <Product />
    </div>
  );
};

export default Home;
