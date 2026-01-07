import { useContext } from "react";
import A from "./components/A";
import B from "./components/B";
import { MyContext, UseMyContext } from "./MyContext";

const ContextApi = () => {
  // const d = useContext(MyContext);

  // const d = UseMyContext();
  // console.log(d);
  const { count } = UseMyContext();

  return (
    <div className="bg-amber-600 w-xl p-11">
      <h1>Parent</h1>
      {/* <h1>{d}</h1> */}
      <h1>{count}</h1>
      <A />
      <B />
    </div>
  );
};

export default ContextApi;
