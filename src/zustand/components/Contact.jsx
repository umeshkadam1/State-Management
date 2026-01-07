import useMyStores from "../GlobalState";

const Contact = () => {

  // const state = useMyStores();
  // console.log(state);

  const count = useMyStores(state => state.count);

  return (
    <div className="bg-purple-400 p-4 mt-3.5">
      <h1>Contact</h1>
      {/* <h2 className="mt-2.5">Count: {state.count}</h2> */}
      <h2 className="mt-2.5">Count: {count}</h2>
    </div>
  );
};

export default Contact;
