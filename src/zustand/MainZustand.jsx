import Home from "./components/Home";
import Contact from "./components/Contact";

const MainZustand = () => {
  return (
    <div className="bg-zinc-400 p-4">
      <h1 className="text-2xl">Zustand</h1>

      <div className="bg-red-400 p-4">
        <Home />
        <Contact />
      </div>
    </div>
  );
};

export default MainZustand;
