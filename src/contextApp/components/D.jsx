import { useContext } from "react";
import { MyContext, UseMyContext } from "../MyContext";

const D = () => {
  //   const data = useContext(MyContext);
  // const data = UseMyContext();
  const { setCount } = UseMyContext();

  function increment() {
    setCount(prev => prev + 1);
  }

  return (
    <div className="bg-green-300 p-5">
      <h1>D</h1>
      {/* <h1>{data}</h1> */}
      <button onClick={increment}>Increase Count</button>
    </div>
  );
};

export default D;
