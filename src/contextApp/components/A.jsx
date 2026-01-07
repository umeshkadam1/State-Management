import { useContext } from "react";
import C from "./C";
import { MyContext, UseMyContext } from "../MyContext";

const A = () => {
  //   const data = useContext(MyContext);
  // const data = UseMyContext();
  const { count } = UseMyContext();

  return (
    <div className="bg-blue-400 p-5">
      <h1>A</h1>
      {/* <h1>{data}</h1> */}
      <h1>{count}</h1>
      <C />
    </div>
  );
};

export default A;
