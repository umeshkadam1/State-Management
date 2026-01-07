import useMyStores from "../GlobalState";

const Items = () => {
  // const state = useMyStores();
  // const { count, name } = useMyStores();
  const count = useMyStores(state => state.count);
  const name = useMyStores(state => state.name);

  return (
    <div className="bg-fuchsia-700 p-4">
      <h1>Items</h1>
      {/* <h2 className="mt-2.5">Count: {state.count}</h2>
      <h2 className="mt-2.5">Name: {state.name}</h2> */}
      <h2 className="mt-2.5">Count: {count}</h2>
      <h2 className="mt-2.5">Name: {name}</h2>
    </div>
  );
};

export default Items;
